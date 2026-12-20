#!/usr/bin/env bash
# DAB base 臂：按轮并发跑（默认 3 并发、题间打散）
#
# 用法:
#   bash run_base_round.sh [--round 0] [--jobs 3] [--limit N] [--datasets a,b] [--out-root dir]
# 默认输出: scenarios/dataagentbench/results/base/r<round>/<dataset>/query<qid>/<stamp>.../
# 可断点续跑：已有 score.json 的 (dataset,query) 会跳过；同一轮内不会重复派发同一题。
# 环境: TIMEOUT（单题秒数，默认 3600）、DAB_MAX_ATTEMPTS、TSM_SOP_TIER 强制 base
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
DAB_DIR="${DAB_DIR:-${TSM_DATASET_DIR:-D:/Code_Proj/Dataset}/DataAgentBench}"
DAB_TSM_PORT="${DAB_TSM_PORT:-28798}"
MCP_URL="${DAB_TSM_MCP_URL:-http://127.0.0.1:${DAB_TSM_PORT}/mcp}"

ROUND=0
JOBS=3
LIMIT=0
DATASETS_FILTER=""
OUT_ROOT=""
while [ $# -gt 0 ]; do
  case "$1" in
    --round) ROUND="$2"; shift ;;
    --jobs) JOBS="$2"; shift ;;
    --limit) LIMIT="$2"; shift ;;
    --datasets) DATASETS_FILTER="$2"; shift ;;
    --out-root) OUT_ROOT="$2"; shift ;;
    *) echo "unknown arg: $1" >&2; exit 2 ;;
  esac
  shift
done
TIER="${DAB_TIER:-base}"
OUT_ROOT="${OUT_ROOT:-$SCEN_DIR/results/$TIER/r$ROUND}"
mkdir -p "$OUT_ROOT/logs" "$OUT_ROOT/ledger" "$OUT_ROOT/.locks"

declare -A FOLDER=(
  [bookreview]=query_bookreview [crmarenapro]=query_crmarenapro [deps_dev_v1]=query_DEPS_DEV_V1
  [github_repos]=query_GITHUB_REPOS [googlelocal]=query_googlelocal [pancancer_atlas]=query_PANCANCER_ATLAS
  [patents]=query_PATENTS [stockindex]=query_stockindex [stockmarket]=query_stockmarket
  [yelp]=query_yelp [agnews]=query_agnews [music_brainz_20k]=query_music_brainz_20k
)
ORDER=(bookreview crmarenapro deps_dev_v1 github_repos googlelocal pancancer_atlas patents stockindex stockmarket yelp agnews music_brainz_20k)
declare -A WANT=()
if [ -n "$DATASETS_FILTER" ]; then IFS=',' read -ra _dslist <<< "${DATASETS_FILTER// /}"; for d in "${_dslist[@]}"; do WANT[$d]=1; done; fi

# 一轮 TSM 预检（失败则整体不派发）
(cd "$TSM_DIR" && npx tsx src/verify/precheck.ts "$MCP_URL") || { echo "[ERR] TSM 后端不可达: $MCP_URL" >&2; exit 3; }

# 打散：按 query 序号外层、dataset 内层轮转（相邻 3 题来自不同 dataset / 不同 DBMS）
declare -A COUNTS=()
MAXQ=0
for ds in "${ORDER[@]}"; do
  n=$(ls -d "$DAB_DIR/${FOLDER[$ds]}"/query* 2>/dev/null | grep -v query_dataset | wc -l | tr -d ' ')
  COUNTS[$ds]=$n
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
echo "[base-round] round=$ROUND jobs=$JOBS tasks=$TOTAL out_root=$OUT_ROOT tier=$TIER"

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
    DAB_ROUND="$ROUND" TSM_SOP_TIER="$TIER" SKIP_PRECHECK=1 TIMEOUT="${TIMEOUT:-3600}" \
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
