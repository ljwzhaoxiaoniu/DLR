#!/usr/bin/env bash
# DLR 统一配置加载器 —— 一个 DLR_SCENARIO，一次导出三宿主原生变量（package: tsm-host-core）
#
# 用法（bash / git-bash；source 进当前 shell）:
#   source "TSM Host Core/dlr-env.sh" <scenario>     # birdminidev | dataagentbench | cloudopsbench
#   DLR_SCENARIO=<scenario> source "TSM Host Core/dlr-env.sh"
#   bash "TSM Host Core/dlr-env.sh" <scenario> --print    # 只打印导出（不落 shell）
#
# 读取顺序（已存在的系统环境变量永不覆盖）:
#   1) $DLR_ROOT/TSM Core Service/.env        机器路径（TSM_DATASET_DIR / TSM_PORT / NEO4J_*；仓库内才有）
#   2) $DLR_ROOT/DSH-based Agent Service/dsh_dlr/.env  凭据（DEEPSEEK_API_KEY；仓库内才有）
#   3) <core>/config/.env                     （可选）安装态本地凭据
#   4) <core>/config/dlr.local.env            （可选，gitignored）本机覆盖
#   5) <core>/config/dlr.env                  公共层（模型 / 解释器）
#   6) <core>/config/scenarios/$DLR_SCENARIO.env  场景层（端口 / store / 工具面 / 数据面 / 宿主 patch）
#
# 位置解析（仓库内 / npm 安装态同一脚本）:
#   DLR_ROOT       env 指定 > 仓库根（core 的上一级，含 TSM Core Service/scenarios）> 当前目录
#   DLR_SCENARIO_DIR  仓库内相对路径；安装态按场景包名（DLR_SCENARIO_PKG=tsm-scenario-*，node 解析）
#   DLR_AGENTS_MD  env 显式 > 场景包 AGENTS.md（tsm-scenario.json 的 agents 字段，缺省 AGENTS.md）
#                  > 场景 env 的 DLR_AGENTS_MD_FALLBACK（宿主包 / 仓库自带副本）
#
# 导出（三宿主原生名）:
#   dsh          DEEPSEEK_API_KEY / DEEPSEEK_BASE_URL（= DLR_DSH_BASE_URL；0.4.0-rc.x 起 Messages 协议 → /anthropic 根）
#   AgentScope   AGENTSCOPE_API_KEY / AGENTSCOPE_BASE_URL / AGENTSCOPE_MODEL
#   JiuwenSwarm  API_KEY / API_BASE / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE
#   共用         DLR_SCENARIO / TSM_MCP_URL / TSM_SCENARIO / TSM_STORE_DIR / TSM_PORT
#                DLR_AGENTS_MD / DLR_SKILLS_DIR / DLR_TOOLS / DLR_PROFILE / DLR_DATA_TOOLS
#   函数         dlr_precheck <url> [precheck 参数...]   语义后端预检（仓库内走 tsm.mjs，安装态走 tsm CLI）

_dlr_here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -W 2>/dev/null)" || _dlr_here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# 同一 shell 里重新 source（切场景）时：先把本脚本上一次「拥有」的变量恢复成用户原值（或清除），
# 再按新场景重新加载——否则「系统环境优先」会让旧场景的端口/store/工具面残留。
if [ "${_DLR_ENV_LOADED:-0}" = "1" ] && [ -n "${_DLR_OWNED+x}" ]; then
  for _v in "${_DLR_OWNED[@]}"; do
    if [ -n "${_DLR_ORIG[$_v]+x}" ]; then export "$_v=${_DLR_ORIG[$_v]}"; else unset "$_v"; fi
  done
fi
_DLR_OWNED=(
  DLR_ROOT DLR_CONFIG_DIR DLR_SCENARIO DLR_SCENARIO_DIR DLR_SCENARIO_PKG DLR_PROFILE DLR_TOOLS
  DLR_AGENTS_MD DLR_AGENTS_MD_FALLBACK DLR_SKILLS_DIR DLR_DATA_TOOLS
  DLR_MODEL DLR_API_BASE DLR_DSH_BASE_URL DLR_MODEL_PROVIDER DLR_ENDPOINT_PROFILE DLR_CONTEXT_WINDOW DLR_TIMEOUT
  DLR_LLM_MAX_RETRIES DLR_LLM_RETRY_DELAY
  DLR_QUESTIONS_FILE DLR_DSH_PATCH DLR_DSH_WEB_PATCH
  TSM_SCENARIO_DIR TSM_SCENARIO TSM_ROOT TSM_STORE_DIR TSM_STORE_DIR_BASE TSM_STORE_DIR_TUNED
  TSM_PORT TSM_MCP_URL TSM_SOP_TIER TSM_GRAPH_BACKEND TSM_DATASET_DIR TSM_MODEL_DIR TSM_DATA_DIR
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

# ── 位置：core 目录（= 本脚本目录）/ 配置目录 / 仓库根 ──────────────
DLR_CONFIG_DIR="${DLR_CONFIG_DIR:-$_dlr_here/config}"
if [ -z "${DLR_ROOT:-}" ]; then
  _p="$(cd "$_dlr_here/.." && pwd -W 2>/dev/null)" || _p="$(cd "$_dlr_here/.." && pwd)"
  if [ -d "$_p/TSM Core Service" ] || [ -d "$_p/scenarios" ] || [ -d "$_p/DSH-based Agent Service" ]; then
    DLR_ROOT="$_p"
  else
    DLR_ROOT="$(pwd -W 2>/dev/null)" || DLR_ROOT="$(pwd)"
  fi
fi
export DLR_ROOT DLR_CONFIG_DIR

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

# node 包解析：$1 = 包名 → 包目录（安装态解析 node_modules；解析不到输出空）
_dlr_pkg_dir() {
  node -e '
    try {
      const { createRequire } = require("module");
      const path = require("path");
      const req = createRequire(path.join(process.cwd(), "package.json"));
      console.log(path.dirname(req.resolve(process.argv[1] + "/package.json")));
    } catch (e) {}
  ' "$1" 2>/dev/null
}

# 场景选择：参数 > 已有 DLR_SCENARIO > birdminidev
_dlr_scen="${1:-${DLR_SCENARIO:-birdminidev}}"
if [ ! -f "$DLR_CONFIG_DIR/scenarios/${_dlr_scen}.env" ]; then
  echo "[dlr-env] 未知场景: ${_dlr_scen}（可选: $(ls "$DLR_CONFIG_DIR/scenarios" 2>/dev/null | sed 's/\.env$//' | tr '\n' ' '))" >&2
  return 1 2>/dev/null || exit 1
fi
export DLR_SCENARIO="$_dlr_scen"

_dlr_load "$DLR_ROOT/TSM Core Service/.env"
_dlr_load "$DLR_ROOT/DSH-based Agent Service/dsh_dlr/.env"
_dlr_load "$DLR_CONFIG_DIR/.env"
_dlr_load "$DLR_CONFIG_DIR/dlr.local.env"
_dlr_load "$DLR_CONFIG_DIR/dlr.env"
_dlr_load "$DLR_CONFIG_DIR/scenarios/${_dlr_scen}.env"

# ── 派生：场景目录（仓库内相对路径 → 安装态场景包名）────────────────
_dlr_sc_dir="$(_dlr_abs "${DLR_SCENARIO_DIR:-scenarios/${_dlr_scen}}")"
if [ ! -d "$_dlr_sc_dir" ] && [ -n "${DLR_SCENARIO_PKG:-}" ]; then
  _dlr_sc_dir="$(_dlr_pkg_dir "$DLR_SCENARIO_PKG")"
fi
[ -d "$_dlr_sc_dir" ] || {
  echo "[dlr-env] 找不到场景目录/场景包: $DLR_SCENARIO（期望目录 ${DLR_SCENARIO_DIR:-scenarios/${_dlr_scen}} 或已安装包 ${DLR_SCENARIO_PKG:-<未配 DLR_SCENARIO_PKG>}）" >&2
  return 1 2>/dev/null || exit 1
}
export TSM_SCENARIO_DIR="$_dlr_sc_dir"
# 仓库内给 TSM Core Service 传目录路径；安装态传场景包名（TSM 支持按包名解析）
if [ -d "$DLR_ROOT/TSM Core Service" ]; then export TSM_SCENARIO="$TSM_SCENARIO_DIR"; else export TSM_SCENARIO="${DLR_SCENARIO_PKG:-$TSM_SCENARIO_DIR}"; fi
export TSM_ROOT="$DLR_ROOT"

# ── 派生：操作层 AGENTS.md（场景包优先；宿主包副本兜底）─────────────
_dlr_resolve_agents() {
  local p a m f
  # 1) 显式 DLR_AGENTS_MD（用户 env 或 config）
  if [ -n "${DLR_AGENTS_MD:-}" ]; then
    p="$(_dlr_abs "$DLR_AGENTS_MD")"
    [ -f "$p" ] && { printf '%s' "$p"; return; }
  fi
  # 2) 场景包：tsm-scenario.json 声明 agents 字段（缺省 AGENTS.md）
  a="AGENTS.md"
  if [ -f "$TSM_SCENARIO_DIR/tsm-scenario.json" ]; then
    m="$(node -e 'try{const m=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));if(m&&m.agents)process.stdout.write(String(m.agents))}catch{}' "$TSM_SCENARIO_DIR/tsm-scenario.json" 2>/dev/null)"
    [ -n "$m" ] && a="$m"
  fi
  [ -f "$TSM_SCENARIO_DIR/$a" ] && { printf '%s' "$TSM_SCENARIO_DIR/$a"; return; }
  # 3) 回落：场景 env 的 DLR_AGENTS_MD_FALLBACK（宿主/仓库自带副本）
  if [ -n "${DLR_AGENTS_MD_FALLBACK:-}" ]; then
    f="$(_dlr_abs "$DLR_AGENTS_MD_FALLBACK")"
    [ -f "$f" ] && { printf '%s' "$f"; return; }
  fi
  printf ''
}
export DLR_AGENTS_MD="$(_dlr_resolve_agents)"
if [ -z "$DLR_AGENTS_MD" ]; then
  echo "[dlr-env] 警告: 场景 $DLR_SCENARIO 找不到 AGENTS.md（场景包无 AGENTS.md 且无 DLR_AGENTS_MD_FALLBACK）" >&2
fi

# 技能目录（如 paradigm）：仓库路径 → 不存在时按 dsh-tsm-agent 包解析
_dlr_sk="$(_dlr_abs "${DLR_SKILLS_DIR:-}")"
if [ -n "$_dlr_sk" ] && [ ! -d "$_dlr_sk" ]; then
  _dlr_pkg="$(_dlr_pkg_dir dsh-tsm-agent)"
  [ -n "$_dlr_pkg" ] && [ -d "$_dlr_pkg/skills" ] && _dlr_sk="$_dlr_pkg/skills"
fi
[ -n "$_dlr_sk" ] && [ -d "$_dlr_sk" ] || _dlr_sk=""
export DLR_SKILLS_DIR="$_dlr_sk"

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

# ── 派生：宿主 work home 按场景隔离（仓库内落仓库；安装态落 TSM_DATA_DIR/~/.tsm）──
if [ -d "$DLR_ROOT/DSH-based Agent Service" ] && [ -d "$DLR_ROOT/JiuwenSwarm-based Agent Service" ]; then
  _dlr_data_root="$DLR_ROOT"
  _dlr_dsh_default="$DLR_ROOT/DSH-based Agent Service/.dsh-homes/$DLR_SCENARIO"
  _dlr_jiuwen_default="$DLR_ROOT/JiuwenSwarm-based Agent Service/.jiuwen-home/$DLR_SCENARIO"
else
  _dlr_data_root="${TSM_DATA_DIR:-$HOME/.tsm}/hosts"
  _dlr_dsh_default="$_dlr_data_root/dsh-home/$DLR_SCENARIO"
  _dlr_jiuwen_default="$_dlr_data_root/jiuwen-home/$DLR_SCENARIO"
fi
export JIUWEN_DATA_DIR="${JIUWEN_DATA_DIR:-$_dlr_jiuwen_default}"
export DSH_HOME="${DSH_HOME:-$_dlr_dsh_default}"
export DLR_DSH_PATCH="$(_dlr_abs "${DLR_DSH_PATCH:-}")"
export DLR_DSH_WEB_PATCH="$(_dlr_abs "${DLR_DSH_WEB_PATCH:-}")"

# ── 派生：模型（三宿主原生名同源）──────────────────────────────────
export DEEPSEEK_API_KEY="${DEEPSEEK_API_KEY:-}"
# dsh ≥0.4.0-rc 的 deepseek 路由是 Messages（Anthropic 兼容）协议：DEEPSEEK_BASE_URL 必须是 /anthropic 根
# （设为 OpenAI 根 https://api.deepseek.com → 打到 /v1/messages → HTTP 404；实测 0.4.0-rc.2 踩过）
export DLR_DSH_BASE_URL="${DLR_DSH_BASE_URL:-${DLR_API_BASE:-https://api.deepseek.com}/anthropic}"
export DEEPSEEK_BASE_URL="${DEEPSEEK_BASE_URL:-$DLR_DSH_BASE_URL}"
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

# 语义后端预检（仓库内走 TSM Core Service/bin/tsm.mjs；安装态走 tsm CLI）
dlr_precheck() {
  local url="$1"; shift
  if [ -f "$DLR_ROOT/TSM Core Service/bin/tsm.mjs" ]; then
    ( cd "$DLR_ROOT/TSM Core Service" && node bin/tsm.mjs verify precheck "$url" "$@" )
  elif command -v tsm >/dev/null 2>&1; then
    tsm verify precheck "$url" "$@"
  else
    ( cd "$DLR_ROOT" && npx --no-install tsm verify precheck "$url" "$@" )
  fi
}

_dlr_dump() {
  echo "DLR_SCENARIO=$DLR_SCENARIO"
  echo "DLR_ROOT=$DLR_ROOT"
  echo "DLR_CONFIG_DIR=$DLR_CONFIG_DIR"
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
  echo "DLR_DSH_BASE_URL=$DLR_DSH_BASE_URL"
  echo "DSH_HOME=$DSH_HOME"
  echo "JIUWEN_DATA_DIR=$JIUWEN_DATA_DIR"
  echo "DEEPSEEK_API_KEY=$([ -n "$DEEPSEEK_API_KEY" ] && echo '<set>' || echo '<unset>')"
  echo "AGENTSCOPE_API_KEY=$([ -n "$AGENTSCOPE_API_KEY" ] && echo '<set>' || echo '<unset>')"
  echo "API_KEY=$([ -n "$API_KEY" ] && echo '<set>' || echo '<unset>')"
  [ -n "${DAB_DIR:-}" ] && echo "DAB_DIR=$DAB_DIR"
  [ -n "${COB_DIR:-}" ] && echo "COB_DIR=$COB_DIR"
}

# 直接执行（非 source）时：`bash "TSM Host Core/dlr-env.sh" <场景> --print`
if [ "${BASH_SOURCE[0]}" = "$0" ]; then
  if [ "${2:-}" = "--print" ] || [ -z "${2:-}" ]; then _dlr_dump; fi
  exit 0
fi
