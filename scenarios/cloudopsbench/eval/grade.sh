#!/usr/bin/env bash
# Cloud-OpsBench 评分：dsh run 目录 → 上游 evaluation.py → 成绩单（summary.md + questions.csv）
#
# 用法:
#   bash grade.sh <run_dir> [<run_dir>...] [--out <dir>]
#   bash grade.sh --runs-root <dir> [--match "<glob>"]   # 批跑后一次评分
#   bash grade.sh --run <round_dir>                      # tsm grade 委托入口（含 raw/*/meta.yml 的轮次目录，或单例 run 目录）
#
# 产物（<out>/，默认 = 第一个 run 的同级 score_<stamp>/）:
#   traces/                convert.mjs 的 reference 轨迹（含 manifest.json）
#   <sys>_<cat>_questions.csv · _summary.json · _details.json · _group.md · _eval.log（每组）
#   questions.csv          各组拼合
#   summary.md             总成绩单
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W)"
ROOT="$(cd "$HERE/../../.." && pwd -W)"
# 机器配置单一来源（COB_DIR 等）；系统环境变量优先
if [ -f "$ROOT/TSM Core Service/.env" ]; then set -a; . "$ROOT/TSM Core Service/.env"; set +a; fi
# 基准检出：env 优先；未设时自动探测（TSM_DATASET_DIR / 同级 Dataset·Benchmark）；找不到即失败
if [ -z "${COB_DIR:-}" ]; then
  _cands=()
  [ -n "${TSM_DATASET_DIR:-}" ] && _cands+=("$TSM_DATASET_DIR/Cloud-OpsBench")
  _cands+=("$ROOT/../Dataset/Cloud-OpsBench" "$ROOT/../Benchmark/Cloud-OpsBench" "$ROOT/../Cloud-OpsBench")
  for cand in "${_cands[@]}"; do
    [ -d "$cand" ] && { COB_DIR="$cand"; break; }
  done
fi
[ -n "${COB_DIR:-}" ] && [ -d "$COB_DIR" ] || { echo "[ERR] 找不到 Cloud-OpsBench 检出（设 COB_DIR 指定）" >&2; exit 2; }
COB_DIR="$(cd "$COB_DIR" && pwd -W)"
# Python 解释器：env 优先；未设时探测常见绝对路径；找不到即失败（不用裸 python）
if [ -z "${PY:-}" ]; then
  for cand in "${TSM_PYTHON:-}" "${CONDA_PREFIX:+$CONDA_PREFIX/python}" \
      "/d/ProgramData/anaconda3/envs/lepe_som/python" "$HOME/anaconda3/envs/lepe_som/python" "$HOME/miniconda3/envs/lepe_som/python"; do
    [ -n "$cand" ] && [ -x "$cand" ] && { PY="$cand"; break; }
  done
fi
[ -n "${PY:-}" ] && [ -x "$PY" ] || { echo "[ERR] 找不到 Python 解释器（设 PY=/abs/path/python）" >&2; exit 2; }
MODEL="${COB_MODEL:-dsh-tsm}"

RUN_DIRS=()
OUT=""
OUT_EXPLICIT=0
RUNS_ROOT=""
MATCH=""
while [ $# -gt 0 ]; do
  case "$1" in
    --out) OUT="$2"; OUT_EXPLICIT=1; shift ;;
    --runs-root) RUNS_ROOT="$2"; shift ;;
    --match) MATCH="$2"; shift ;;
    --model) MODEL="$2"; shift ;;
    --run)
      RD="$2"; shift
      if [ -d "$RD/raw" ]; then
        for d in "$RD"/raw/*/; do
          [ -d "$d" ] && [ -f "$d/meta.yml" ] && RUN_DIRS+=("${d%/}")
        done
        [ "$OUT_EXPLICIT" -eq 0 ] && OUT="$RD"
      elif [ -f "$RD/meta.yml" ]; then
        RUN_DIRS+=("$RD")
        [ "$OUT_EXPLICIT" -eq 0 ] && OUT="$RD"
      else
        echo "[ERR] --run 需要轮次目录（含 raw/*/meta.yml）或单例 run 目录（meta.yml）: $RD" >&2
        exit 2
      fi ;;
    *) RUN_DIRS+=("$1") ;;
  esac
  shift
done

if [ -n "$RUNS_ROOT" ]; then
  for d in "$RUNS_ROOT"/${MATCH:-*}/; do
    [ -d "$d" ] && [ -f "$d/meta.yml" ] && RUN_DIRS+=("${d%/}")
  done
fi
[ "${#RUN_DIRS[@]}" -gt 0 ] || { echo "[ERR] 用法: grade.sh <run_dir>... [--out dir] | --runs-root <dir> [--match <glob>]" >&2; exit 2; }

STAMP="$(date +%m%d_%H%M)"
[ -n "$OUT" ] || OUT="$(dirname "${RUN_DIRS[0]}")/score_${STAMP}"
mkdir -p "$OUT"
SCORE_ROOT="$OUT/traces"

echo "[grade] runs=${#RUN_DIRS[@]} → out=$OUT"
# 自包含 sessionlog 副本漂移检查（>= upstream 存在时；缺失只告警）
node "$HERE/check-sessionlog-sync.mjs" --quiet || echo "[warn] sessionlog.mjs 与上游不一致（跑 node scenarios/cloudopsbench/eval/check-sessionlog-sync.mjs 查看）" >&2
# 分块转换：整轮 754 个 run_dir 一次传参会超过 Windows 命令行长度上限 → 按块调 convert.mjs（manifest 累加）
CONVERT_CHUNK="${COB_CONVERT_CHUNK:-64}"
TOTAL_RUNS="${#RUN_DIRS[@]}"
for ((i = 0; i < TOTAL_RUNS; i += CONVERT_CHUNK)); do
  CHUNK_DIRS=("${RUN_DIRS[@]:i:CONVERT_CHUNK}")
  if [ "$TOTAL_RUNS" -gt "$CONVERT_CHUNK" ]; then
    echo "[grade] convert chunk $((i + 1))..$((i + ${#CHUNK_DIRS[@]})) / $TOTAL_RUNS"
  fi
  node "$HERE/convert.mjs" "${CHUNK_DIRS[@]}" --score-root "$SCORE_ROOT" --model "$MODEL" || exit 3
done

# ── 分组（system|category，按首见序）──
# 注：不要用 GROUPS 作变量名——它是 bash 的特殊变量（用户组 ID 数组，indexed），
# `declare -A GROUPS` 会直接报 "cannot convert indexed to associative array"（踩过）。
GROUP_ORDER=()
SEEN_KEYS="|"
for d in "${RUN_DIRS[@]}"; do
  SYS=$(grep -m1 '^system:' "$d/meta.yml" | sed 's/^system:[[:space:]]*//')
  CAT=$(grep -m1 '^category:' "$d/meta.yml" | sed 's/^category:[[:space:]]*//')
  [ -n "$SYS" ] && [ -n "$CAT" ] || { echo "[ERR] meta.yml 缺 system/category: $d" >&2; exit 2; }
  KEY="$SYS|$CAT"
  case "$SEEN_KEYS" in
    *"|$KEY|"*) ;;
    *) SEEN_KEYS="$SEEN_KEYS$KEY|"; GROUP_ORDER+=("$KEY") ;;
  esac
done

echo "# Cloud-OpsBench 评测 · $STAMP" > "$OUT/summary.md"
{
  echo ""
  echo "- runs: ${#RUN_DIRS[@]} 个（$(for d in "${RUN_DIRS[@]}"; do basename "$d"; done | tr '\n' ' ')）"
  echo "- model: $MODEL · checkout: $COB_DIR（快照 ea05daf）"
  echo "- 指标：CA/FA/JRA=结果对上错；MC/EOC/ECR/EE=流程分（证据链）；steps/RAR/inv=过程统计"
  echo ""
} >> "$OUT/summary.md"

FIRST_CSV=""
for KEY in "${GROUP_ORDER[@]}"; do
  SYS="${KEY%%|*}"; CAT="${KEY##*|}"
  SD="$(echo "$SYS" | tr -d '-')"   # 目录名：train-ticket → trainticket
  STEM="${SD}_${CAT}"
  echo "[grade] 评分组: $SYS/$CAT"
  "$PY" "$HERE/run_eval.py" --checkout "$COB_DIR" --score-root "$SCORE_ROOT" \
      --system "$SYS" --category "$CAT" --out "$OUT" --model "$MODEL" \
      | tee "$OUT/${STEM}_eval.log" || { echo "[ERR] 评分失败: $SYS/$CAT（见 ${STEM}_eval.log）" >&2; exit 4; }
  cat "$OUT/${STEM}_group.md" >> "$OUT/summary.md"
  if [ -z "$FIRST_CSV" ]; then
    FIRST_CSV="$OUT/${STEM}_questions.csv"
    cp "$FIRST_CSV" "$OUT/questions.csv"
  else
    tail -n +2 "$OUT/${STEM}_questions.csv" >> "$OUT/questions.csv"
  fi
done

echo ""
echo "[grade] 完成"
echo "  summary.md   : $OUT/summary.md"
echo "  questions.csv: $OUT/questions.csv"
echo "  traces/      : $SCORE_ROOT"
