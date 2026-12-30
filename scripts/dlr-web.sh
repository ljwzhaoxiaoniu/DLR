#!/usr/bin/env bash
# 起某场景专属的 dsh Web（场景 DSH_HOME + 场景 patch + 场景 AGENTS.md）——一次 web 只服务一个场景
#
# 为什么：dsh 的人设（patch 的 system-prompt）/ 指令（AGENTS.md）/ 会话日志都挂在一个 DSH_HOME 上；
# 换场景 = 换人设与操作层 → 必须是另一个 home / 另一条 web（不能在一个 dsh web 里跨场景问）。
#
# 用法: bash scripts/dlr-web.sh <birdminidev|dataagentbench|cloudopsbench> [dsh web 参数...]
#   例: bash scripts/dlr-web.sh birdminidev --port 3080
#       bash scripts/dlr-web.sh dataagentbench --no-open --port 3081
# 说明:
#   - home 预置到 DSH-based Agent Service/.dsh-homes/<场景>/（scripts/dlr-dsh-home.sh，幂等）
#   - patch：有 DLR_DSH_WEB_PATCH 用 web 版（bird）；否则用场景 headless patch（DAB/COB，含 persona 覆盖）
#   - UI 里选工作区请选该场景的 AGENTS.md 所在目录（见下方打印）
#   - COB web 另需按题起基准诊断 MCP（:8000）；DAB web 需给 dab-tools 指定 DAB_RUN_CONFIG（按题）
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null)" || HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd -W 2>/dev/null)" || ROOT="$(cd "$HERE/.." && pwd)"

SCEN="${1:-${DLR_SCENARIO:-}}"; [ $# -gt 0 ] && shift
[ -n "$SCEN" ] || { echo "用法: dlr-web.sh <birdminidev|dataagentbench|cloudopsbench> [dsh web 参数...]" >&2; exit 2; }
# shellcheck disable=SC1091
source "$HERE/dlr-env.sh" "$SCEN" || exit 1

bash "$HERE/dlr-dsh-home.sh" "$SCEN" >/dev/null || exit 1

PATCH="${DLR_DSH_WEB_PATCH:-$DLR_DSH_PATCH}"
[ -f "$PATCH" ] || { echo "[ERR] 找不到场景 patch: $PATCH" >&2; exit 2; }
WS_DIR="$(dirname "$DLR_AGENTS_MD")"
echo "[dlr-web] scenario=$SCEN"
echo "[dlr-web] DSH_HOME=$DSH_HOME"
echo "[dlr-web] patch=$PATCH"
echo "[dlr-web] AGENTS.md=$DLR_AGENTS_MD"
echo "[dlr-web] UI 工作区请选: $WS_DIR"
echo "[dlr-web] tsm_mcp=$TSM_MCP_URL"
cd "$WS_DIR" || exit 1
exec dsh web --patch "$PATCH" "$@"
