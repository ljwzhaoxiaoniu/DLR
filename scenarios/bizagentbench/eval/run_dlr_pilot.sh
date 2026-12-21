#!/usr/bin/env bash
# BizAgentBench · run one case with the DLR tool surface
#   eval/run_dlr_pilot.sh <output-dir> <case-number>
# Env overrides: BIZAGENTBENCH_DIR · TSM_SERVICE_DIR · DEEPSEEK_ENV_FILE · BIZ_PYTHON · BIZ_DLR_PORT · BIZ_AGENTS_MD
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$HERE/../../.." && pwd)"
# 机器配置单一来源（TSM_DATASET_DIR 等）；系统环境变量优先
if [ -f "$REPO_ROOT/TSM Core Service/.env" ]; then set -a; . "$REPO_ROOT/TSM Core Service/.env"; set +a; fi
# 基准检出：env 优先；未设时自动探测（TSM_DATASET_DIR / 同级 Dataset·Benchmark）；找不到即失败
if [ -z "${BIZAGENTBENCH_DIR:-}" ]; then
  _cands=()
  [ -n "${TSM_DATASET_DIR:-}" ] && _cands+=("$TSM_DATASET_DIR/BizAgentBench-main" "$TSM_DATASET_DIR/BizAgentBench")
  _cands+=("$REPO_ROOT/../Dataset/BizAgentBench-main" "$REPO_ROOT/../Dataset/BizAgentBench" "$REPO_ROOT/../Benchmark/BizAgentBench-main")
  for cand in "${_cands[@]}"; do [ -d "$cand" ] && { BIZAGENTBENCH_DIR="$cand"; break; }; done
fi
ROOT="${BIZAGENTBENCH_DIR:-}"
[ -n "$ROOT" ] && [ -d "$ROOT" ] || { echo "[ERR] 找不到 BizAgentBench 检出（设 BIZAGENTBENCH_DIR 指定）" >&2; exit 2; }
LOCAL_TOOLS="${BIZ_LOCAL_TOOLS:-$(cd "$HERE/../../../tmp_scripts" 2>/dev/null && pwd || true)}"
ENV_FILE="${DEEPSEEK_ENV_FILE:-$HERE/../../../DSH-based Agent Service/dsh_dlr/.env}"
# Python 解释器：env 优先（BIZ_PYTHON）；未设时探测常见绝对路径；找不到即失败
if [ -z "${BIZ_PYTHON:-}" ]; then
  for cand in "${TSM_PYTHON:-}" "${CONDA_PREFIX:+$CONDA_PREFIX/python}" \
      "/d/ProgramData/anaconda3/envs/lepe_som/python" "$HOME/anaconda3/envs/lepe_som/python" "$HOME/miniconda3/envs/lepe_som/python"; do
    [ -n "$cand" ] && [ -x "$cand" ] && { BIZ_PYTHON="$cand"; break; }
  done
fi
PYTHON="${BIZ_PYTHON:-}"
[ -n "$PYTHON" ] && [ -x "$PYTHON" ] || { echo "[ERR] 找不到 Python 解释器（设 BIZ_PYTHON=/abs/path/python）" >&2; exit 2; }
PORT="${BIZ_DLR_PORT:-28797}"
export BIZ_DLR_PORT="$PORT"
OUT="${1:?output dir}"
NUM="${2:?case number}"

# Python on Windows needs ';' as PYTHONPATH separator and drive-letter paths.
if command -v cygpath >/dev/null 2>&1; then
  SEP=";"
  HERE="$(cygpath -m "$HERE")"
  ROOT="$(cygpath -m "$ROOT")"
  [ -n "$LOCAL_TOOLS" ] && LOCAL_TOOLS="$(cygpath -m "$LOCAL_TOOLS")"
else
  SEP=":"
fi
export BIZAGENTBENCH_DIR="$ROOT"

KEY=$(grep -E '^DEEPSEEK_API_KEY=' "$ENV_FILE" | head -1 | cut -d= -f2-)
: "${KEY:?DEEPSEEK_API_KEY not found in $ENV_FILE}"
export AGENT_API_KEY="$KEY" USER_API_KEY="$KEY"
export PYTHONUTF8=1
export PYTHONPATH="$HERE${SEP}$ROOT${SEP}$ROOT/third_party/tau2-bench/src"
if [ -n "$LOCAL_TOOLS" ] && [ -d "$LOCAL_TOOLS/bizdeps" ]; then
  export PYTHONPATH="$PYTHONPATH${SEP}$LOCAL_TOOLS/bizdeps${SEP}$LOCAL_TOOLS/bizstub"
fi

curl -sf --max-time 3 "http://127.0.0.1:$PORT/health" >/dev/null || {
  echo "DLR bridge not running on $PORT" >&2
  exit 2
}
cd "$ROOT"
exec "$PYTHON" "$HERE/run_dlr.py" \
  --config "${BIZ_CONFIG:-$ROOT/configs/model.json}" \
  --output "$OUT" \
  --numbers "$NUM" \
  --workers 1
