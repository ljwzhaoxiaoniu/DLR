#!/usr/bin/env bash
# 预置某场景专属的 dsh work home（幂等）
#
# 为什么按场景隔离：dsh 的 persona（patch）/ AGENTS.md（$DSH_HOME/AGENTS.md 用户级副本）/
# 会话日志都挂在一个 DSH_HOME 上——同一个 dsh web / 同一个 home 不能跨场景（人设会变）。
#   birdminidev    → 语义业务助手（dsh_dlr/dsh.patch.yml）
#   dataagentbench → 数据分析助手（dsh_dab/dsh.patch.yml）
#   cloudopsbench  → Kubernetes 故障诊断助手（dsh_cob/dsh.patch.yml）
#
# 用法: bash scripts/dlr-dsh-home.sh <scenario> [--force]
# 产物: DSH-based Agent Service/.dsh-homes/<scenario>/
#         profiles/       从 DSH-based Agent Service/.dsh-home/profiles 拷贝（bundle 已装）
#         AGENTS.md       本场景的操作层（= DLR_AGENTS_MD 的内容，用户级副本）
#         sessions/       空（本场景自有会话日志）
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null)" || HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd -W 2>/dev/null)" || ROOT="$(cd "$HERE/.." && pwd)"

SCEN="${1:?用法: dlr-dsh-home.sh <scenario> [--force]}"
FORCE="${2:-}"
source "$HERE/dlr-env.sh" "$SCEN" || exit 1
ROOT="${DLR_ROOT:-$ROOT}"

SRC="$(cd "$ROOT/DSH-based Agent Service/.dsh-home" 2>/dev/null && pwd -W)" || { echo "[ERR] 缺少基线 dsh home: DSH-based Agent Service/.dsh-home" >&2; exit 1; }
DST="$DSH_HOME"
mkdir -p "$DST/sessions"

if [ "$FORCE" = "--force" ] || [ ! -f "$DST/profiles/headless/package.json" ]; then
  echo "[dsh-home] 拷贝 profiles → $DST/profiles"
  rm -rf "$DST/profiles"
  cp -a "$SRC/profiles" "$DST/profiles" || { echo "[ERR] profiles 拷贝失败" >&2; exit 1; }
  # bundle 用 junction 指回仓库目录（改包即时生效；与基线 .dsh-home 的 link 语义一致）
  for nm in "$DST"/profiles/*/node_modules; do
    [ -d "$nm" ] || continue
    if [ -d "$nm/dsh-tsm-agent" ] && [ ! -L "$nm/dsh-tsm-agent" ]; then
      rm -rf "$nm/dsh-tsm-agent"
      node -e 'const fs=require("fs");fs.symlinkSync(process.argv[1],process.argv[2],"junction")' \
        "$ROOT/DSH-based Agent Service/dsh-tsm-agent" "$nm/dsh-tsm-agent" 2>/dev/null \
        || cp -a "$ROOT/DSH-based Agent Service/dsh-tsm-agent" "$nm/dsh-tsm-agent"
    fi
  done
else
  echo "[dsh-home] profiles 已存在（跳过）"
fi

if [ -n "${DLR_AGENTS_MD:-}" ] && [ -f "$DLR_AGENTS_MD" ]; then
  cp "$DLR_AGENTS_MD" "$DST/AGENTS.md"
  echo "[dsh-home] AGENTS.md ← $DLR_AGENTS_MD"
fi

echo "[dsh-home] 就绪：$DST"
echo "  scenario=$DLR_SCENARIO"
echo "  patch=$DLR_DSH_PATCH"
echo "  tsm_mcp=$TSM_MCP_URL"
