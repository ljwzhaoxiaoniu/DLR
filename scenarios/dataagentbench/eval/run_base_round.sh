#!/usr/bin/env bash
# DAB 轮跑器：按轮并发跑（默认 3 并发、题间打散）
#
# 用法:
#   bash run_base_round.sh [--round 0] [--jobs 3] [--limit N] [--datasets a,b] [--out-root dir] [--dry-run]
# 默认输出: scenarios/dataagentbench/results/<tier>/r<round>/<dataset>/query<qid>/<stamp>.../
# 可断点续跑：已有 score.json 的 (dataset,query) 会跳过；同一轮内不会重复派发同一题。
# env: TIMEOUT（单题秒数，默认 3600）、DAB_MAX_ATTEMPTS、DAB_TIER / TSM_SOP_TIER（base|tuned；必须与后端 /status 一致）
#      DAB_BARE=1（裸模型臂：只 dab-tools + 官方 db_description，不挂语义后端；跳过 TSM 预检；
#                  默认输出改 results/bare/r<round>）、DAB_HINTS=1（bare 臂同时注入 db_description_withhint.txt）
#      DAB_DIR（DAB 检出；未设时与 run_one.sh 同序自动探测：TSM_DATASET_DIR / 同级 Dataset·Benchmark）
# 失败即停：DAB_DIR 找不到、过滤后 0 题、后端预检不通过都会非零退出（不再静默空跑）。
set -uo pipefail
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

HERE="$(cd "$(dirname "$0")" && pwd -W)"
SCEN_DIR="$(cd "$HERE/.." && pwd -W)"
ROOT="$(cd "$SCEN_DIR/../.." && pwd -W)"
SVC_DIR="$ROOT/DSH-based Agent Service"
TSM_DIR="$ROOT/TSM Core Service"
RUN_ONE="$SVC_DIR/dsh_dab/run_one.sh"

for envf in "$TSM_DIR/.env" "$SVC_DIR/dsh_dab/.env" "$SVC_DIR/dsh_dab/.env.local"; do
  [ -f "$envf" ] && { set -a; . "$envf"; set +a; }
done

# ── DAB 检出自动定位（env 优先；候选与 run_one.sh 相同）──
if [ -z "${DAB_DIR:-}" ]; then
  _cands=()
  [ -n "${TSM_DATASET_DIR:-}" ] && _cands+=("$TSM_DATASET_DIR/DataAgentBench" "$TSM_DATASET_DIR/DataAgentBench-main")
  _cands+=("$ROOT/../Benchmark/DataAgentBench-main" "$ROOT/../Dataset/DataAgentBench-main" "$ROOT/../Dataset/DataAgentBench")
  for cand in "${_cands[@]}"; do
    [ -d "$cand" ] && { DAB_DIR="$cand"; break; }
  done
fi
[ -n "${DAB_DIR:-}" ] && [ -d "$DAB_DIR" ] || { echo "[ERR] 找不到 DAB 检出（设 DAB_DIR 指定）" >&2; exit 2; }

DAB_TSM_PORT="${DAB_TSM_PORT:-28798}"
MCP_URL="${DAB_TSM_MCP_URL:-http://127.0.0.1:${DAB_TSM_PORT}/mcp}"
DLR_V2_TOOLS="dlr_semantic_query,dlr_search_consensus,dlr_search_sop,get_pe_mapping,get_pas_relation,get_le_attrs,get_full_data_info"

ROUND=0
JOBS=3
LIMIT=0
DATASETS_FILTER=""
OUT_ROOT=""
DRY_RUN=0
while [ $# -gt 0 ]; do
  case "$1" in
    --round) ROUND="$2"; shift ;;
    --jobs) JOBS="$2"; shift ;;
    --limit) LIMIT="$2"; shift ;;
    --datasets) DATASETS_FILTER="$2"; shift ;;
    --out-root) OUT_ROOT="$2"; shift ;;
    --dry-run) DRY_RUN=1 ;;
    *) echo "unknown arg: $1" >&2; exit 2 ;;
  esac
  shift
done
TIER="$(printf '%s' "${DAB_TIER:-${TSM_SOP_TIER:-base}}" | tr '[:upper:]' '[:lower:]')"
case "$TIER" in base|tuned) ;; *) echo "[ERR] DAB_TIER / TSM_SOP_TIER 只支持 base | tuned（收到: $TIER）" >&2; exit 2 ;; esac
BARE="${DAB_BARE:-0}"
DAB_HINTS="${DAB_HINTS:-0}"
case "$BARE" in 0|1) ;; *) echo "[ERR] DAB_BARE 只支持 0 | 1（收到: $BARE）" >&2; exit 2 ;; esac
ARM_DIR="$( [ "$BARE" = "1" ] && echo bare || echo "$TIER" )"
OUT_ROOT="${OUT_ROOT:-$SCEN_DIR/results/$ARM_DIR/r$ROUND}"

declare -A FOLDER=(
  [bookreview]=query_bookreview [crmarenapro]=query_crmarenapro [deps_dev_v1]=query_DEPS_DEV_V1
  [github_repos]=query_GITHUB_REPOS [googlelocal]=query_googlelocal [pancancer_atlas]=query_PANCANCER_ATLAS
  [patents]=query_PATENTS [stockindex]=query_stockindex [stockmarket]=query_stockmarket
  [yelp]=query_yelp [agnews]=query_agnews [music_brainz_20k]=query_music_brainz_20k
)
ORDER=(bookreview crmarenapro deps_dev_v1 github_repos googlelocal pancancer_atlas patents stockindex stockmarket yelp agnews music_brainz_20k)
declare -A WANT=()
if [ -n "$DATASETS_FILTER" ]; then
  IFS=',' read -ra _dslist <<< "${DATASETS_FILTER// /}"
  for d in "${_dslist[@]}"; do
    [ -n "$d" ] || continue
    [ -n "${FOLDER[$d]:-}" ] || { echo "[ERR] 未知 dataset: $d（可选: ${ORDER[*]}）" >&2; exit 2; }
    WANT[$d]=1
  done
fi

# 打散：按 query 序号外层、dataset 内层轮转（相邻 3 题来自不同 dataset / 不同 DBMS）
declare -A COUNTS=()
MAXQ=0
for ds in "${ORDER[@]}"; do
  n=$(ls -d "$DAB_DIR/${FOLDER[$ds]}"/query* 2>/dev/null | grep -v query_dataset | wc -l | tr -d ' ')
  COUNTS[$ds]=$n
  if [ -n "$DATASETS_FILTER" ] && [ -n "${WANT[$ds]:-}" ] && [ "$n" -eq 0 ]; then
    echo "[ERR] DAB_DIR=$DAB_DIR 下找不到 ${FOLDER[$ds]}/query* （dataset=$ds）" >&2
    exit 2
  fi
  [ "$n" -gt "$MAXQ" ] && MAXQ=$n
done
declare -a TASKS=()
for qi in $(seq 1 "$MAXQ"); do
  for ds in "${ORDER[@]}"; do
    [ -n "$DATASETS_FILTER" ] && [ -z "${WANT[$ds]:-}" ] && continue
    [ "$qi" -le "${COUNTS[$ds]}" ] && TASKS+=("$ds:$qi")
  done
done
TOTAL=${#TASKS[@]}
echo "[base-round] round=$ROUND jobs=$JOBS tasks=$TOTAL out_root=$OUT_ROOT arm=$ARM_DIR tier=$TIER bare=$BARE hints=$DAB_HINTS dab_dir=$DAB_DIR"

if [ "$TOTAL" -eq 0 ]; then
  echo "[ERR] 0 题可派发（DAB_DIR 或 --datasets 过滤不对）：DAB_DIR=$DAB_DIR" >&2
  exit 3
fi
if [ "$DRY_RUN" = "1" ]; then
  printf '%s\n' "${TASKS[@]}"
  echo "[dry-run] $TOTAL tasks（未做预检、未派发）"
  exit 0
fi

if [ "$BARE" = "1" ]; then
  echo "[bare] DAB_BARE=1：跳过 TSM 后端预检与 bundle 检查（裸模型臂只挂 dab-tools + 官方 db_description）"
else
# 一轮 TSM 预检（失败则整体不派发）：断言 dlr-v2 工具面 / 场景 / tier——后端跑错或 tier 不符直接失败
(cd "$TSM_DIR" && npx tsx src/verify/precheck.ts "$MCP_URL" \
  --expect-tools "$DLR_V2_TOOLS" --exact-tools --expect-scenario dataagentbench --expect-tier "$TIER") \
  || { echo "[ERR] TSM 后端预检失败: $MCP_URL（期望 dlr-v2 7 工具、scenario=dataagentbench、tier=$TIER）" >&2; exit 3; }

# headless profile 必须装有 dsh-tsm-agent bundle（否则 mcp-semantic-core 缺席，整轮白跑）
if ! node -e 'const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));process.exit((j.dsh?.profile?.bundles||[]).includes("dsh-tsm-agent")?0:1)' \
  "$SVC_DIR/.dsh-home/profiles/headless/package.json" 2>/dev/null; then
  echo "[ERR] headless profile 未安装 dsh-tsm-agent bundle" >&2
  echo "      安装：dsh plugin --profile headless add \"$SVC_DIR/dsh-tsm-agent\"" >&2
  exit 3
fi
fi

mkdir -p "$OUT_ROOT/logs" "$OUT_ROOT/ledger" "$OUT_ROOT/.locks"

launched=0; skipped=0; running=0
for task in "${TASKS[@]}"; do
  ds="${task%%:*}"; qi="${task##*:}"
  if find "$OUT_ROOT/$ds/query$qi" -mindepth 2 -maxdepth 2 -name score.json 2>/dev/null | grep -q .; then
    skipped=$((skipped + 1)); continue
  fi
  lock="$OUT_ROOT/.locks/${ds}_q${qi}.lock"
  if ! mkdir "$lock" 2>/dev/null; then skipped=$((skipped + 1)); continue; fi
  if [ "$LIMIT" -gt 0 ] && [ "$launched" -ge "$LIMIT" ]; then rmdir "$lock" 2>/dev/null || true; break; fi

  while [ "$running" -ge "$JOBS" ]; do wait -n 2>/dev/null || true; running=$((running - 1)); done
  (
    t0=$(date +%s)
    DAB_ROUND="$ROUND" TSM_SOP_TIER="$TIER" DAB_BARE="$BARE" DAB_HINTS="$DAB_HINTS" SKIP_PRECHECK=1 TIMEOUT="${TIMEOUT:-3600}" \
      bash "$RUN_ONE" "$ds" "$qi" "$OUT_ROOT" > "$OUT_ROOT/logs/${ds}_q${qi}.log" 2>&1
    rc=$?
    t1=$(date +%s)
    score_path=$(find "$OUT_ROOT/$ds/query$qi" -mindepth 2 -maxdepth 2 -name score.json 2>/dev/null | head -1)
    DAB_TASK="$task" DAB_RC="$rc" DAB_SCORE_PATH="$score_path" DAB_ELAPSED="$((t1 - t0))" DAB_ROUND="$ROUND" \
      node -e 'const fs=require("fs");let s=null;try{s=JSON.parse(fs.readFileSync(process.env.DAB_SCORE_PATH,"utf8"))}catch(e){}fs.writeFileSync(process.argv[1], JSON.stringify({task:process.env.DAB_TASK,round:Number(process.env.DAB_ROUND),rc:Number(process.env.DAB_RC),elapsed_sec:Number(process.env.DAB_ELAPSED),is_valid:s?s.is_valid:null,reason:s?s.reason:"no score.json"})+"\n")' \
      "$OUT_ROOT/ledger/${ds}_q${qi}.json"
    rmdir "$lock" 2>/dev/null || true
  ) &
  running=$((running + 1)); launched=$((launched + 1))
  echo "[dispatch] $task -> $OUT_ROOT/logs/${ds}_q${qi}.log (running=$running, launched=$launched/$TOTAL, skipped=$skipped)"
done
wait
echo "[base-round] done round=$ROUND launched=$launched skipped=$skipped total=$TOTAL"
