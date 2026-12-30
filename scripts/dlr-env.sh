#!/usr/bin/env bash
# DLR 统一配置加载器 —— 一个 DLR_SCENARIO，一次导出三宿主原生变量
#
# 用法（bash / git-bash；source 进当前 shell）:
#   source scripts/dlr-env.sh <scenario>          # birdminidev | dataagentbench | cloudopsbench
#   DLR_SCENARIO=<scenario> source scripts/dlr-env.sh
#   bash scripts/dlr-env.sh <scenario> --print    # 只打印导出（不落 shell）
#
# 读取顺序（已存在的系统环境变量永不覆盖）:
#   1) TSM Core Service/.env                 机器路径（TSM_DATASET_DIR / TSM_PORT / NEO4J_*）
#   2) DSH-based Agent Service/dsh_dlr/.env  凭据（DEEPSEEK_API_KEY）
#   3) config/dlr.local.env                  （可选，gitignored）本机覆盖
#   4) config/dlr.env                        公共层（模型 / 解释器）
#   5) config/scenarios/$DLR_SCENARIO.env    场景层（端口 / store / 工具面 / AGENTS.md）
#
# 导出（三宿主原生名）:
#   dsh          DEEPSEEK_API_KEY / DEEPSEEK_BASE_URL
#   AgentScope   AGENTSCOPE_API_KEY / AGENTSCOPE_BASE_URL / AGENTSCOPE_MODEL
#   JiuwenSwarm  API_KEY / API_BASE / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE
#   共用         DLR_SCENARIO / TSM_MCP_URL / TSM_SCENARIO / TSM_STORE_DIR / TSM_PORT
#                DLR_AGENTS_MD / DLR_SKILLS_DIR / DLR_TOOLS / DLR_PROFILE / DLR_DATA_TOOLS

_dlr_here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -W 2>/dev/null)" || _dlr_here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 同一 shell 里重新 source（切场景）时：先把本脚本上一次「拥有」的变量恢复成用户原值（或清除），
# 再按新场景重新加载——否则「系统环境优先」会让旧场景的端口/store/工具面残留。
if [ "${_DLR_ENV_LOADED:-0}" = "1" ] && [ -n "${_DLR_OWNED+x}" ]; then
  for _v in "${_DLR_OWNED[@]}"; do
    if [ -n "${_DLR_ORIG[$_v]+x}" ]; then export "$_v=${_DLR_ORIG[$_v]}"; else unset "$_v"; fi
  done
fi
_DLR_OWNED=(
  DLR_ROOT DLR_SCENARIO DLR_SCENARIO_DIR DLR_PROFILE DLR_TOOLS DLR_AGENTS_MD DLR_SKILLS_DIR DLR_DATA_TOOLS
  DLR_MODEL DLR_API_BASE DLR_MODEL_PROVIDER DLR_ENDPOINT_PROFILE DLR_CONTEXT_WINDOW DLR_TIMEOUT
  DLR_QUESTIONS_FILE DLR_DSH_PATCH DLR_DSH_WEB_PATCH
  TSM_SCENARIO_DIR TSM_SCENARIO TSM_ROOT TSM_STORE_DIR TSM_STORE_DIR_BASE TSM_STORE_DIR_TUNED
  TSM_PORT TSM_MCP_URL TSM_SOP_TIER TSM_GRAPH_BACKEND TSM_DATASET_DIR TSM_MODEL_DIR
  NEO4J_URI NEO4J_USER NEO4J_PASSWORD
  DAB_DIR DAB_WSL_DISTRO DAB_PY_WSL DAB_MCP_SERVER_REL DAB_SCORE_REL DAB_SQL_TIMEOUT DAB_PYTHON_TIMEOUT DAB_DOCKER_IMAGE
  COB_DIR COB_MCP_PORT COB_MCP_URL COB_PY
  JIUWEN_DATA_DIR JIUWEN_PY JIUWEN_SCRIPTS_DIR
  JIUWENSWARM_AGENT_SERVER_PORT JIUWENSWARM_GATEWAY_PORT JIUWENSWARM_WEB_PORT JIUWENSWARM_FRONTEND_PORT JIUWENSWARM_OFFICE_TLS_PORT
  AGENTSCOPE_PY AGENTSCOPE_API_KEY AGENTSCOPE_BASE_URL AGENTSCOPE_MODEL
  API_KEY API_BASE MODEL_NAME MODEL_PROVIDER ENDPOINT_PROFILE
  DEEPSEEK_API_KEY DEEPSEEK_BASE_URL DSH_HOME
)
if [ "${_DLR_ENV_LOADED:-0}" != "1" ]; then
  declare -gA _DLR_ORIG=() 2>/dev/null || true
  for _v in "${_DLR_OWNED[@]}"; do
    [ -n "${!_v+x}" ] && _DLR_ORIG[$_v]="${!_v}"
  done
fi
_DLR_ENV_LOADED=1

DLR_ROOT="$(cd "$_dlr_here/.." && pwd -W 2>/dev/null)" || DLR_ROOT="$(cd "$_dlr_here/.." && pwd)"

_dlr_abs() { # 相对 DLR_ROOT 的路径 → 绝对（空串原样）
  case "$1" in
    '') printf '' ;;
    /*|[A-Za-z]:[\\/]*) printf '%s' "$1" ;;
    *) printf '%s/%s' "$DLR_ROOT" "$1" ;;
  esac
}

# 读 KEY=VALUE 行：只导出尚未设置的变量（系统环境优先；不 eval，不展开）
_dlr_load() {
  local file="$1" line k v
  [ -f "$file" ] || return 0
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%$'\r'}"
    case "$line" in ''|'#'*) continue ;; esac
    [[ "$line" =~ ^([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]] || continue
    k="${BASH_REMATCH[1]}"; v="${BASH_REMATCH[2]}"
    if [[ "$v" =~ ^\"(.*)\"$ ]]; then v="${BASH_REMATCH[1]}"
    elif [[ "$v" =~ ^\'(.*)\'$ ]]; then v="${BASH_REMATCH[1]}"; fi
    if [ -z "${!k+x}" ]; then export "$k=$v"; fi
  done < "$file"
}

# 场景选择：参数 > 已有 DLR_SCENARIO > birdminidev
_dlr_scen="${1:-${DLR_SCENARIO:-birdminidev}}"
if [ ! -f "$DLR_ROOT/config/scenarios/${_dlr_scen}.env" ]; then
  echo "[dlr-env] 未知场景: ${_dlr_scen}（可选: $(ls "$DLR_ROOT/config/scenarios" 2>/dev/null | sed 's/\.env$//' | tr '\n' ' '))" >&2
  return 1 2>/dev/null || exit 1
fi
export DLR_SCENARIO="$_dlr_scen"

_dlr_load "$DLR_ROOT/TSM Core Service/.env"
_dlr_load "$DLR_ROOT/DSH-based Agent Service/dsh_dlr/.env"
_dlr_load "$DLR_ROOT/config/dlr.local.env"
_dlr_load "$DLR_ROOT/config/dlr.env"
_dlr_load "$DLR_ROOT/config/scenarios/${_dlr_scen}.env"

# ── 派生：路径 ──────────────────────────────────────────────────────
export TSM_SCENARIO_DIR="$(_dlr_abs "${DLR_SCENARIO_DIR:-scenarios/${_dlr_scen}}")"
export TSM_SCENARIO="$TSM_SCENARIO_DIR"
export TSM_ROOT="$DLR_ROOT"
export DLR_AGENTS_MD="$(_dlr_abs "${DLR_AGENTS_MD:-}")"
export DLR_SKILLS_DIR="$(_dlr_abs "${DLR_SKILLS_DIR:-}")"

# store：DAB 按 arm（TSM_SOP_TIER=base|tuned）选；其余场景直接 TSM_STORE_DIR
if [ "$DLR_SCENARIO" = "dataagentbench" ]; then
  case "$(printf '%s' "${TSM_SOP_TIER:-base}" | tr '[:upper:]' '[:lower:]')" in
    tuned) _dlr_store="${TSM_STORE_DIR_TUNED:-}" ;;
    *)     _dlr_store="${TSM_STORE_DIR_BASE:-}"; export TSM_SOP_TIER=base ;;
  esac
  export TSM_STORE_DIR="$(_dlr_abs "${TSM_STORE_DIR:-$_dlr_store}")"
else
  export TSM_STORE_DIR="$(_dlr_abs "${TSM_STORE_DIR:-}")"
fi

# 数据集检出（DAB / COB）：显式 env 优先；否则按 TSM_DATASET_DIR 自动探测
if [ "$DLR_SCENARIO" = "dataagentbench" ] && [ -z "${DAB_DIR:-}" ]; then
  for _c in "${TSM_DATASET_DIR:-}/DataAgentBench" "${TSM_DATASET_DIR:-}/DataAgentBench-main" \
            "$DLR_ROOT/../Dataset/DataAgentBench" "$DLR_ROOT/../Dataset/DataAgentBench-main"; do
    [ -n "$_c" ] && [ -d "$_c" ] && { DAB_DIR="$_c"; break; }
  done
  [ -n "${DAB_DIR:-}" ] && export DAB_DIR
fi
if [ "$DLR_SCENARIO" = "cloudopsbench" ] && [ -z "${COB_DIR:-}" ]; then
  for _c in "${TSM_DATASET_DIR:-}/Cloud-OpsBench" "$DLR_ROOT/../Dataset/Cloud-OpsBench"; do
    [ -n "$_c" ] && [ -d "$_c" ] && { COB_DIR="$_c"; break; }
  done
  [ -n "${COB_DIR:-}" ] && export COB_DIR
fi

# ── 派生：语义端点 ──────────────────────────────────────────────────
export TSM_PORT="${TSM_PORT:-28795}"
export TSM_MCP_URL="${TSM_MCP_URL:-http://127.0.0.1:${TSM_PORT}/mcp}"
export COB_MCP_URL="${COB_MCP_URL:-http://127.0.0.1:${COB_MCP_PORT:-8000}/mcp}"

# ── 派生：Jiuwen work home 按场景隔离 ──────────────────────────────
# 操作层 AGENTS.md 写进 <data home>/profile/agent/workspace/AGENT.md，随场景而变 →
# 每个场景一个 data home（jiuwenswarm-init 只在自己那份里跑一次），换场景即换 home。
export JIUWEN_DATA_DIR="${JIUWEN_DATA_DIR:-$DLR_ROOT/JiuwenSwarm-based Agent Service/.jiuwen-home/$DLR_SCENARIO}"

# ── 派生：dsh work home 也按场景隔离 ──────────────────────────────
# dsh 的 persona / AGENTS.md（$DSH_HOME/AGENTS.md 用户级副本）/ 会话日志都挂在一个
# DSH_HOME 上；一次 dsh web 只能服务一个场景（人设与操作层随场景变）。
# 每个场景一个 home：DSH-based Agent Service/.dsh-homes/<场景>/（scripts/dlr-dsh-home.sh 预置）。
export DSH_HOME="${DSH_HOME:-$DLR_ROOT/DSH-based Agent Service/.dsh-homes/$DLR_SCENARIO}"
export DLR_DSH_PATCH="$(_dlr_abs "${DLR_DSH_PATCH:-}")"
export DLR_DSH_WEB_PATCH="$(_dlr_abs "${DLR_DSH_WEB_PATCH:-}")"

# ── 派生：模型（三宿主原生名同源）──────────────────────────────────
export DEEPSEEK_API_KEY="${DEEPSEEK_API_KEY:-}"
export DEEPSEEK_BASE_URL="${DEEPSEEK_BASE_URL:-$DLR_API_BASE}"
export AGENTSCOPE_API_KEY="${AGENTSCOPE_API_KEY:-$DEEPSEEK_API_KEY}"
export AGENTSCOPE_BASE_URL="${AGENTSCOPE_BASE_URL:-$DLR_API_BASE}"
export AGENTSCOPE_MODEL="${AGENTSCOPE_MODEL:-$DLR_MODEL}"
export API_KEY="${API_KEY:-$DEEPSEEK_API_KEY}"
export API_BASE="${API_BASE:-$DLR_API_BASE}"
export MODEL_NAME="${MODEL_NAME:-$DLR_MODEL}"
export MODEL_PROVIDER="${MODEL_PROVIDER:-$DLR_MODEL_PROVIDER}"
export ENDPOINT_PROFILE="${ENDPOINT_PROFILE:-$DLR_ENDPOINT_PROFILE}"
export DLR_MODEL="${DLR_MODEL:-deepseek-flash}"
export DLR_API_BASE="${DLR_API_BASE:-https://api.deepseek.com}"

_dlr_dump() {
  echo "DLR_SCENARIO=$DLR_SCENARIO"
  echo "TSM_MCP_URL=$TSM_MCP_URL"
  echo "TSM_SCENARIO=$TSM_SCENARIO"
  echo "TSM_STORE_DIR=$TSM_STORE_DIR"
  echo "TSM_PORT=$TSM_PORT"
  echo "TSM_SOP_TIER=${TSM_SOP_TIER:-}"
  echo "DLR_AGENTS_MD=$DLR_AGENTS_MD"
  echo "DLR_SKILLS_DIR=$DLR_SKILLS_DIR"
  echo "DLR_TOOLS=$DLR_TOOLS"
  echo "DLR_PROFILE=$DLR_PROFILE"
  echo "DLR_DATA_TOOLS=${DLR_DATA_TOOLS:-}"
  echo "DLR_MODEL=$DLR_MODEL"
  echo "DLR_API_BASE=$DLR_API_BASE"
  echo "DSH_HOME=$DSH_HOME"
  echo "JIUWEN_DATA_DIR=$JIUWEN_DATA_DIR"
  echo "DEEPSEEK_API_KEY=$([ -n "$DEEPSEEK_API_KEY" ] && echo '<set>' || echo '<unset>')"
  echo "AGENTSCOPE_API_KEY=$([ -n "$AGENTSCOPE_API_KEY" ] && echo '<set>' || echo '<unset>')"
  echo "API_KEY=$([ -n "$API_KEY" ] && echo '<set>' || echo '<unset>')"
  [ -n "${DAB_DIR:-}" ] && echo "DAB_DIR=$DAB_DIR"
  [ -n "${COB_DIR:-}" ] && echo "COB_DIR=$COB_DIR"
}

# 直接执行（非 source）时：`bash scripts/dlr-env.sh <场景> --print`
if [ "${BASH_SOURCE[0]}" = "$0" ]; then
  if [ "${2:-}" = "--print" ] || [ -z "${2:-}" ]; then _dlr_dump; fi
  exit 0
fi
