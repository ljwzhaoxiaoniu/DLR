#!/usr/bin/env bash
# JiuwenSwarm 跑批器（三场景统一；一题一 run home 一端口槽位）
#
# 用法:
#   run_batch.sh birdminidev    --qids 11,12 [--jobs 4] [--out <round_dir>]
#   run_batch.sh birdminidev    --all | --db <db_id>
#   run_batch.sh dataagentbench --datasets bookreview,yelp [--qids 1,2] [--jobs 4] [--out <root>]
#   run_batch.sh cloudopsbench  --cases "boutique/runtime/1,boutique/service/2" [--out <round_dir>]   # 串行
#
# 并发：按波次派发（每波 ≤JOBS 题，第 j 个任务用 --slot j：端口组 + j*1000、独立 run home）；
#       收尾用显式 `wait <pid>`（不用 bash wait -n —— MSYS/Git-Bash 的 SIGCHLD 不可靠）。
# 断点续跑：每题结束落一份按题状态文件（raw/<qid>.state.json 等，done=true）；同 --out 再跑自动跳过已完成题，
#           --force 强制全部重跑。失败/中断（done=false 或无状态）的题照常重试。
# 环境: JOBS（默认 4；COB 强制 1）、MIN_FREE_MB（默认 700）
# 判定：同 AgentScope 宿主（bird / COB → tsm grade --run；DAB → score.json + summarize.mjs）
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null)" || HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd -W 2>/dev/null)" || ROOT="$(cd "$HERE/.." && pwd)"

SCEN="${1:-${DLR_SCENARIO:-}}"; [ $# -gt 0 ] && shift
[ -n "$SCEN" ] || { echo "用法: run_batch.sh <birdminidev|dataagentbench|cloudopsbench> ..." >&2; exit 2; }
DLR_CORE=""
for c in "${DLR_CORE_DIR:-}" "$ROOT/TSM Host Core" "$ROOT/tsm-host-core" "$HERE/node_modules/tsm-host-core"; do
  [ -n "$c" ] && [ -f "$c/dlr-env.sh" ] && { DLR_CORE="$c"; break; }
done
[ -n "$DLR_CORE" ] || { echo "[ERR] 找不到 tsm-host-core（dlr-env.sh）；设 DLR_CORE_DIR 或 npm i tsm-host-core" >&2; exit 2; }
export DLR_CORE_DIR="$DLR_CORE"
# shellcheck disable=SC1091
source "$DLR_CORE/dlr-env.sh" "$SCEN" || exit 1

PY="${JIUWEN_PY:-}"
[ -n "$PY" ] || { echo "[ERR] 未配置 JIUWEN_PY（在 TSM Host Core/config/dlr.env 或 dlr.local.env 设 JIUWEN_PY=<JiuwenSwarm 环境解释器绝对路径>）" >&2; exit 2; }
[ -f "$PY" ] || { echo "[ERR] 找不到 JiuwenSwarm 解释器: $PY（见 TSM Host Core/config/dlr.env 的 JIUWEN_PY）" >&2; exit 2; }

JOBS="${JOBS:-4}"
MIN_FREE_MB="${MIN_FREE_MB:-700}"
QIDS=""; ALL=0; DB=""; DATASETS=""; CASES=""; OUT=""; FORCE=0
while [ $# -gt 0 ]; do
  case "$1" in
    --qids) QIDS="$2"; shift ;;
    --all) ALL=1 ;;
    --db) DB="$2"; shift ;;
    --datasets) DATASETS="$2"; shift ;;
    --cases) CASES="$2"; shift ;;
    --jobs) JOBS="$2"; shift ;;
    --out) OUT="$2"; shift ;;
    --force) FORCE=1 ;;
    *) echo "[ERR] 未知参数: $1" >&2; exit 2 ;;
  esac
  shift
done

STAMP="$(date +%m%d_%H%M)"
RUN_ONE="$HERE/run_one.sh"
free_mb() { node -e "process.stdout.write(String(Math.round(require('os').freemem()/1048576)))"; }

TASKS_FILE="$(mktemp)"; trap 'rm -f "$TASKS_FILE"' EXIT
case "$SCEN" in
  birdminidev)
    QJSON="${TSM_DATASET_DIR:-$ROOT}/${DLR_QUESTIONS_FILE:-MINIDEV_sqlite/mini_dev_sqlite.json}"
    [ -f "$QJSON" ] || { echo "[ERR] 找不到题目文件: $QJSON" >&2; exit 2; }
    OUT="${OUT:-$ROOT/tmp_scripts/jiuwen_runs/birdminidev/${STAMP}_${QIDS:-all}}"
    node - "$QJSON" "$QIDS" "$ALL" "$DB" > "$TASKS_FILE" <<'EOF'
const fs = require("fs");
const [qpath, ids, all, db] = process.argv.slice(2);
let sel = JSON.parse(fs.readFileSync(qpath, "utf8"));
if (ids) { const set = new Set(ids.split(",").map((s) => Number(s.trim()))); sel = sel.filter((q) => set.has(Number(q.question_id))); }
else if (db) sel = sel.filter((q) => q.db_id === db);
else if (all !== "1") { console.error("[ERR] birdminidev 需要 --qids a,b | --db <db> | --all"); process.exit(2); }
for (const q of sel) console.log(`${q.question_id}\t${q.db_id}`);
EOF
    ;;
  dataagentbench)
    [ -n "$DATASETS" ] || { echo "[ERR] dataagentbench 需要 --datasets a,b" >&2; exit 2; }
    OUT="${OUT:-$ROOT/tmp_scripts/jiuwen_runs/dataagentbench/${STAMP}_${DATASETS//,/_}}"
    for ds in ${DATASETS//,/ }; do
      qdir=""
      for d in "$DAB_DIR"/query_*/; do b="$(basename "${d%/}")"; [ "${b,,}" = "query_${ds,,}" ] && { qdir="${d%/}"; break; }; done
      [ -n "$qdir" ] || { echo "[ERR] 找不到 query_$ds（DAB_DIR=$DAB_DIR）" >&2; exit 2; }
      for qd in "$qdir"/query*; do
        [ -d "$qd" ] && [ -f "$qd/query.json" ] || continue
        qid="${qd##*query}"
        if [ -n "$QIDS" ]; then case ",$QIDS," in *",$qid,"*) ;; *) continue ;; esac; fi
        printf '%s\t%s\n' "$ds" "$qid" >> "$TASKS_FILE"
      done
    done
    ;;
  cloudopsbench)
    [ -n "$CASES" ] || { echo "[ERR] cloudopsbench 需要 --cases \"sys/cat/case,...\"" >&2; exit 2; }
    OUT="${OUT:-$ROOT/tmp_scripts/jiuwen_runs/cloudopsbench/${STAMP}_round}"
    JOBS=1
    for c in ${CASES//,/ }; do
      IFS=/ read -r sys cat cs <<< "$c"
      [ -n "${sys:-}" ] && [ -n "${cat:-}" ] && [ -n "${cs:-}" ] || { echo "[ERR] case 格式应为 system/category/case: $c" >&2; exit 2; }
      printf '%s\t%s\t%s\n' "$sys" "$cat" "$cs" >> "$TASKS_FILE"
    done
    ;;
  *) echo "[ERR] 不支持的场景: $SCEN" >&2; exit 2 ;;
esac

TOTAL=$(wc -l < "$TASKS_FILE" | tr -d ' ')
[ "$TOTAL" -gt 0 ] || { echo "[ERR] 0 题可派发" >&2; exit 2; }
echo "[batch] host=jiuwen scenario=$SCEN 共 $TOTAL 题 → $OUT（并发 $JOBS；波次槽位；断点续跑：已完成题自动跳过，--force 强制重跑）"

state_done() {  # 参数 = state.py 的题目标识（--qid / --dataset --qid / --system --category --case）
  "$PY" "$DLR_CORE_DIR/dlr_py/state.py" check --scenario "$SCEN" --out "$OUT" "$@" >/dev/null 2>&1
}

# 断点续跑：先滤掉已完成（state.done=true）的题；失败/中断的题照常重跑
mapfile -t LINES < "$TASKS_FILE"
TODO=()
SKIPPED=0
for line in "${LINES[@]}"; do
  IFS=$'\t' read -r a b c <<< "$line"
  [ -n "${a:-}" ] || continue
  case "$SCEN" in
    birdminidev)    QARGS=(--qid "$a") ;;
    dataagentbench) QARGS=(--dataset "$a" --qid "$b") ;;
    cloudopsbench)  QARGS=(--system "$a" --category "$b" --case "$c") ;;
  esac
  if [ "$FORCE" != "1" ] && state_done "${QARGS[@]}"; then
    SKIPPED=$((SKIPPED + 1))
    echo "[batch] 跳过已完成: $a ${b:-} ${c:-}"
    continue
  fi
  TODO+=("$line")
done
if [ "${#TODO[@]}" -eq 0 ]; then
  echo "[batch] 全部 $TOTAL 题已完成（跳过 $SKIPPED）→ $OUT；要重跑加 --force"
  exit 0
fi
echo "[batch] 待跑 ${#TODO[@]}/$TOTAL 题（跳过已完成 $SKIPPED）"

if [ "${SKIP_PRECHECK:-0}" != "1" ]; then
  dlr_precheck "$TSM_MCP_URL" --expect-tools "$DLR_TOOLS" --exact-tools --expect-scenario "$SCEN" || { echo "[ERR] 语义后端预检失败: $TSM_MCP_URL" >&2; exit 3; }
fi

IDX=0; DONE=0; FAILED=0
while [ "$IDX" -lt "${#TODO[@]}" ]; do
  PIDS=()
  LABELS=()
  for ((slot=0; slot<JOBS && IDX<${#TODO[@]}; slot++)); do
    IFS=$'\t' read -r a b c <<< "${TODO[$IDX]}"
    IDX=$((IDX + 1)); DONE=$((DONE + 1))
    [ -n "${a:-}" ] || continue
    while [ "$(free_mb)" -lt "$MIN_FREE_MB" ]; do echo "[batch] 空闲内存不足 ${MIN_FREE_MB}MB，等待 15s…"; sleep 15; done
    (
      case "$SCEN" in
        birdminidev)    SKIP_PRECHECK=1 bash "$RUN_ONE" "$SCEN" --qid "$a" --out "$OUT" --slot "$slot" >/dev/null 2>&1 ;;
        dataagentbench) SKIP_PRECHECK=1 bash "$RUN_ONE" "$SCEN" --dataset "$a" --qid "$b" --out "$OUT" --slot "$slot" >/dev/null 2>&1 ;;
        cloudopsbench)  SKIP_PRECHECK=1 bash "$RUN_ONE" "$SCEN" --system "$a" --category "$b" --case "$c" --out "$OUT" --slot "$slot" >/dev/null 2>&1 ;;
      esac
    ) &
    PIDS+=("$!")
    LABELS+=("$a ${b:-} ${c:-}")
    echo "[batch] 已派发 $DONE/${#TODO[@]}（slot=$slot）: $a ${b:-} ${c:-}"
  done
  for i in "${!PIDS[@]}"; do
    if ! wait "${PIDS[$i]}"; then
      FAILED=$((FAILED + 1))
      echo "[warn] 退出码非 0: ${LABELS[$i]}"
    fi
  done
done
echo "[batch] 完成 → $OUT（共 $TOTAL：跳过已完成 $SKIPPED，本轮跑 $DONE，失败 $FAILED）"
