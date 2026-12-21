#!/usr/bin/env bash
# DAB 语义后端（TSM Core Service，dlr-v2，:28798）——幂等
#
# arm/tier 单一真相源：TSM_SOP_TIER 决定 tier（默认 base），未显式给 DAB_STORE_DIR 时
# 按 tier 选默认 store——base → dataagentbench-base-v1（无 sop 表）；tuned → dataagentbench-v1（含 sop 表）。
# 启动前后都校验 store 内容与 tier 一致、且运行中的后端 /status 与本脚本要求一致（不一致即失败）。
# 图强制 memory（不碰共享 Neo4j）；embedding 用英文 bge-base-en-v1.5（HF cache snapshot）。
# 用法: bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W)"
SVC_DIR="$(cd "$HERE/../.." && pwd -W)"
ROOT="$(cd "$SVC_DIR/.." && pwd -W)"
TSM="$ROOT/TSM Core Service"
SCENARIO="$ROOT/scenarios/dataagentbench"
PORT="${DAB_TSM_PORT:-28798}"
URL="http://127.0.0.1:$PORT/mcp"

TIER="$(printf '%s' "${TSM_SOP_TIER:-base}" | tr '[:upper:]' '[:lower:]')"
case "$TIER" in
  base|tuned) ;;
  *) echo "[ERR] TSM_SOP_TIER 只支持 base | tuned（收到: $TIER）" >&2; exit 2 ;;
esac
export TSM_SOP_TIER="$TIER"

if [ -n "${DAB_STORE_DIR:-}" ]; then
  STORE="$DAB_STORE_DIR"
elif [ "$TIER" = "tuned" ]; then
  STORE="$TSM/.store/lance/dataagentbench-v1"
else
  STORE="$TSM/.store/lance/dataagentbench-base-v1"
fi
# 归一为绝对路径（相对路径按调用者 cwd 解析；服务端 cwd = TSM 目录，不能让它自己解析）
STORE="$(node -e 'const p=require("path");process.stdout.write(p.resolve(process.argv[1]).replace(/\\/g,"/"))' "$STORE")"

# 模型目录：优先 env；否则 HF cache 里的 bge-base-en-v1.5 ONNX snapshot
MODEL="${TSM_MODEL_DIR:-}"
if [ -z "$MODEL" ]; then
  for d in "$HOME"/.cache/huggingface/hub/models--BAAI--bge-base-en-v1.5/snapshots/*; do
    [ -f "$d/onnx/model.onnx" ] && { MODEL="$(cd "$d" && pwd -W)"; break; }
  done
fi

mkdir -p "$ROOT/tmp_scripts"

# ── store 预检：缺失则按 tier 给出对应的 build 命令（base 臂不含 sop 表）──
if [ ! -d "$STORE/entities.lance" ]; then
  echo "[ERR]  store 未建: $STORE（tier=$TIER）" >&2
  echo "       先构建（TSM Core Service 下）：" >&2
  echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildLance.ts --all" >&2
  echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildConsensus.ts" >&2
  if [ "$TIER" = "base" ]; then
    echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildSop.ts --base-only" >&2
  else
    echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildSop.ts" >&2
  fi
  exit 1
fi

# ── 臂/store 一致性校验（启动前）：base 臂 store 不得有 sop 表；tuned 臂必须有 ──
if [ "$TIER" = "base" ]; then
  if [ -e "$STORE/sop.lance" ]; then
    echo "[ERR] base 臂 store 不应包含 sop 表：$STORE/sop.lance 存在" >&2
    echo "      base 与 tuned 的 store 必须分开：base 用 dataagentbench-base-v1，tuned 用 dataagentbench-v1（或换 DAB_STORE_DIR / TSM_SOP_TIER）" >&2
    exit 2
  fi
  [ -d "$STORE/sop_base.lance" ] || { echo "[ERR] base store 缺 sop_base 表：$STORE —— 先跑 buildSop.ts --base-only" >&2; exit 2; }
else
  [ -d "$STORE/sop.lance" ] || { echo "[ERR] tuned 臂 store 缺 sop 表：$STORE —— 先跑 buildSop.ts" >&2; exit 2; }
  [ -d "$STORE/sop_base.lance" ] || { echo "[ERR] tuned 臂 store 缺 sop_base 表：$STORE —— 先跑 buildSop.ts" >&2; exit 2; }
fi

EXPECT_TOOLS="dlr_semantic_query,dlr_search_consensus,dlr_search_sop,get_pe_mapping,get_pas_relation,get_le_attrs,get_full_data_info"
if [ "$TIER" = "base" ]; then
  EXPECT_TABLES="entities,consensus,sop_base"
  PRECHECK_CMD=(npx tsx src/verify/precheck.ts "$URL" --expect-tools "$EXPECT_TOOLS" --exact-tools --expect-scenario dataagentbench --expect-tier "$TIER" --expect-tables "$EXPECT_TABLES" --forbid-tables sop --expect-store "$STORE")
else
  EXPECT_TABLES="entities,consensus,sop_base,sop"
  PRECHECK_CMD=(npx tsx src/verify/precheck.ts "$URL" --expect-tools "$EXPECT_TOOLS" --exact-tools --expect-scenario dataagentbench --expect-tier "$TIER" --expect-tables "$EXPECT_TABLES" --expect-store "$STORE")
fi
precheck_ok() { (cd "$TSM" && "${PRECHECK_CMD[@]}" >/dev/null 2>&1); }

if (cd "$TSM" && npx tsx src/verify/precheck.ts "$URL" >/dev/null 2>&1); then
  echo "[ok]    DAB 语义后端已在跑 ($URL)"
  if ! precheck_ok; then
    echo "[ERR] 已在跑的后端与本次要求不一致（tier=$TIER store=$STORE）——先结束旧进程（pid 见 $URL 同端口 /status）再重跑本脚本" >&2
    cd "$TSM" && "${PRECHECK_CMD[@]}"
    exit 4
  fi
else
  echo "[start] DAB TSM MCP server…（scenario=dataagentbench, store=$STORE, port=$PORT, tier=$TSM_SOP_TIER）"
  (
    cd "$TSM" && \
    TSM_SCENARIO="$SCENARIO" \
    TSM_STORE_DIR="$STORE" \
    TSM_MODEL_DIR="$MODEL" \
    TSM_GRAPH_BACKEND=memory \
    TSM_SOP_TIER="$TSM_SOP_TIER" \
    nohup npx tsx src/mcp/server.ts --http "$PORT" > "$ROOT/tmp_scripts/dab_tsm_mcp.log" 2>&1 &
  )
  for i in $(seq 1 30); do
    sleep 2
    precheck_ok && break
  done
fi

# 验收（全量断言：工具面 / scenario / tier / store / 向量表）——失败即非零退出
cd "$TSM" && "${PRECHECK_CMD[@]}"
