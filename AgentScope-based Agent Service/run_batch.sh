#!/usr/bin/env bash
# AgentScope 跑批器（三场景统一；产物 = 同 dsh 判定入口可吃的 run 目录）
#
# 用法:
#   run_batch.sh birdminidev    --qids 11,12 [--jobs 4] [--out <round_dir>]
#   run_batch.sh birdminidev    --all | --db <db_id>
#   run_batch.sh dataagentbench --datasets bookreview,yelp [--qids 1,2] [--jobs 4] [--out <root>]
#   run_batch.sh cloudopsbench  --cases "boutique/runtime/1,boutique/service/2" [--out <round_dir>]   # 串行
#
# 环境: JOBS（默认 4；COB 强制 1）、MIN_FREE_MB（默认 700）、SKIP_PRECHECK=1（批跑只预检一次）
# 判定:
#   birdminidev    TSM_SCENARIO=scenarios/birdminidev    node "TSM Core Service/bin/tsm.mjs" grade --run <round_dir>
#   cloudopsbench  TSM_SCENARIO=scenarios/cloudopsbench  node "TSM Core Service/bin/tsm.mjs" grade --run <round_dir>
#   dataagentbench score.json 已逐题落盘 → node scenarios/dataagentbench/eval/summarize.mjs ...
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

JOBS="${JOBS:-4}"
MIN_FREE_MB="${MIN_FREE_MB:-700}"
QIDS=""
ALL=0
DB=""
DATASETS=""
CASES=""
OUT=""
while [ $# -gt 0 ]; do
  case "$1" in
    --qids) QIDS="$2"; shift ;;
    --all) ALL=1 ;;
    --db) DB="$2"; shift ;;
    --datasets) DATASETS="$2"; shift ;;
    --cases) CASES="$2"; shift ;;
    --jobs) JOBS="$2"; shift ;;
    --out) OUT="$2"; shift ;;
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
    OUT="${OUT:-$ROOT/tmp_scripts/agentscope_runs/birdminidev/${STAMP}_${QIDS:-all}}"
    node - "$QJSON" "$QIDS" "$ALL" "$DB" > "$TASKS_FILE" <<'EOF'
const fs = require("fs");
const [qpath, ids, all, db] = process.argv.slice(2);
let sel = JSON.parse(fs.readFileSync(qpath, "utf8"));
if (ids) {
  const set = new Set(ids.split(",").map((s) => Number(s.trim())));
  sel = sel.filter((q) => set.has(Number(q.question_id)));
} else if (db) {
  sel = sel.filter((q) => q.db_id === db);
} else if (all !== "1") {
  console.error("[ERR] birdminidev 需要 --qids a,b | --db <db> | --all");
  process.exit(2);
}
for (const q of sel) console.log(`${q.question_id}\t${q.db_id}`);
EOF
    ;;
  dataagentbench)
    [ -n "$DATASETS" ] || { echo "[ERR] dataagentbench 需要 --datasets a,b" >&2; exit 2; }
    OUT="${OUT:-$ROOT/tmp_scripts/agentscope_runs/dataagentbench/${STAMP}_${DATASETS//,/_}}"
    for ds in ${DATASETS//,/ }; do
      qdir=""
      for d in "$DAB_DIR"/query_*/; do
        b="$(basename "${d%/}")"
        [ "${b,,}" = "query_${ds,,}" ] && { qdir="${d%/}"; break; }
      done
      [ -n "$qdir" ] || { echo "[ERR] 找不到 query_$ds（DAB_DIR=$DAB_DIR）" >&2; exit 2; }
      for qd in "$qdir"/query*; do
        [ -d "$qd" ] && [ -f "$qd/query.json" ] || continue
        qid="${qd##*query}"
        if [ -n "$QIDS" ]; then
          case ",$QIDS," in *",$qid,"*) ;; *) continue ;; esac
        fi
        printf '%s\t%s\n' "$ds" "$qid" >> "$TASKS_FILE"
      done
    done
    ;;
  cloudopsbench)
    [ -n "$CASES" ] || { echo "[ERR] cloudopsbench 需要 --cases \"sys/cat/case,...\"" >&2; exit 2; }
    OUT="${OUT:-$ROOT/tmp_scripts/agentscope_runs/cloudopsbench/${STAMP}_round}"
    JOBS=1   # 基准诊断 MCP 单端口（:COB_MCP_PORT），串行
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
echo "[batch] host=agentscope scenario=$SCEN 共 $TOTAL 题 → $OUT（并发 $JOBS）"

if [ "${SKIP_PRECHECK:-0}" != "1" ]; then
  dlr_precheck "$TSM_MCP_URL" --expect-tools "$DLR_TOOLS" --exact-tools --expect-scenario "$SCEN" || {
    echo "[ERR] 语义后端预检失败: $TSM_MCP_URL" >&2; exit 3; }
fi

dispatch() {  # 参数 = 传给 run_one.sh 的完整参数数组
  ( SKIP_PRECHECK=1 bash "$RUN_ONE" "$@" >/dev/null 2>&1 || echo "[warn] 退出码非 0: $*" ) &
  RUNNING=$((RUNNING + 1)); DONE=$((DONE + 1))
  if [ "$RUNNING" -ge "$JOBS" ]; then wait -n; RUNNING=$((RUNNING - 1)); fi
  [ $((DONE % 10)) -eq 0 ] && echo "[batch] 已派发 $DONE/$TOTAL"
}

RUNNING=0; DONE=0
while IFS=$'\t' read -r a b c; do
  [ -n "${a:-}" ] || continue
  while [ "$(free_mb)" -lt "$MIN_FREE_MB" ]; do echo "[batch] 空闲内存不足 ${MIN_FREE_MB}MB，等待 15s…"; sleep 15; done
  case "$SCEN" in
    birdminidev)    dispatch "$SCEN" --qid "$a" --out "$OUT" ;;
    dataagentbench) dispatch "$SCEN" --dataset "$a" --qid "$b" --out "$OUT" ;;
    cloudopsbench)  dispatch "$SCEN" --system "$a" --category "$b" --case "$c" --out "$OUT" ;;
  esac
done < "$TASKS_FILE"
wait
echo "[batch] 完成 → $OUT"
echo "[batch] 判定：bird / COB → tsm grade --run \"$OUT\"；DAB → score.json 已落盘（summarize.mjs 汇总）"
