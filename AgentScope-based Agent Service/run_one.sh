#!/usr/bin/env bash
# AgentScope 单题运行器入口（三场景统一）
#
# 用法:
#   bash "AgentScope-based Agent Service/run_one.sh" birdminidev --qid 11 [--out <round_dir>]
#   bash "AgentScope-based Agent Service/run_one.sh" dataagentbench --dataset bookreview --qid 1 [--out <root>]
#   bash "AgentScope-based Agent Service/run_one.sh" cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]
#
# 环境：TSM Host Core/dlr-env.sh <场景>（模型/端口/store/AGENTS.md/工具面一次导出；凭据 env 或 .env）
# 产物：与 dsh 同布局（见 run_one.py 文件头）→ 用同一条 tsm grade / score.py / grade.sh 判定
set -uo pipefail
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

HERE="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null)" || HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd -W 2>/dev/null)" || ROOT="$(cd "$HERE/.." && pwd)"

SCEN="${1:-${DLR_SCENARIO:-}}"
[ -n "$SCEN" ] || { echo "用法: run_one.sh <birdminidev|dataagentbench|cloudopsbench> ...args" >&2; exit 2; }
shift
DLR_CORE=""
for c in "${DLR_CORE_DIR:-}" "$ROOT/TSM Host Core" "$ROOT/tsm-host-core" "$HERE/node_modules/tsm-host-core"; do
  [ -n "$c" ] && [ -f "$c/dlr-env.sh" ] && { DLR_CORE="$c"; break; }
done
[ -n "$DLR_CORE" ] || { echo "[ERR] 找不到 tsm-host-core（dlr-env.sh）；设 DLR_CORE_DIR 或 npm i tsm-host-core" >&2; exit 2; }
export DLR_CORE_DIR="$DLR_CORE"
# shellcheck disable=SC1091
source "$DLR_CORE/dlr-env.sh" "$SCEN" || exit 1

PY="${AGENTSCOPE_PY:-}"
[ -n "$PY" ] || { echo "[ERR] 未配置 AGENTSCOPE_PY（在 TSM Host Core/config/dlr.env 或 dlr.local.env 设 AGENTSCOPE_PY=<AgentScope 环境解释器绝对路径>）" >&2; exit 2; }
[ -f "$PY" ] || { echo "[ERR] 找不到 AgentScope 解释器: $PY（见 TSM Host Core/config/dlr.env 的 AGENTSCOPE_PY）" >&2; exit 2; }

if [ "${SKIP_PRECHECK:-0}" != "1" ]; then
  dlr_precheck "$TSM_MCP_URL" --expect-tools "$DLR_TOOLS" --exact-tools --expect-scenario "$SCEN" || {
    echo "[ERR] 语义后端不可达或工具面不符（场景=$SCEN 期望=$DLR_TOOLS）: $TSM_MCP_URL" >&2
    echo "      先起后端（见 docs/run.zh.md 或各场景 start_backend.sh）" >&2
    exit 3
  }
fi

TIMEOUT="${TIMEOUT:-${DLR_TIMEOUT:-600}}"
timeout "$TIMEOUT" "$PY" "$HERE/run_one.py" --scenario "$SCEN" "$@"
RC=$?
[ "$RC" -eq 124 ] && echo "[ERR] 超时（${TIMEOUT}s）" >&2
exit "$RC"
