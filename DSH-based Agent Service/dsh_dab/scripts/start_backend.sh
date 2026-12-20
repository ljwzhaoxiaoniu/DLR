#!/usr/bin/env bash
# DAB 语义后端（TSM Core Service，dlr-v2，:28798）——幂等
#
# TSM_SCENARIO=scenarios/dataagentbench；store=.store/lance/dataagentbench-base-v1（base 专用，无 sop 表）；
# 图强制 memory（不碰共享 Neo4j）；embedding 用英文 bge-base-en-v1.5（HF cache snapshot）。
# 用法: bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd -W)"
SVC_DIR="$(cd "$HERE/../.." && pwd -W)"
ROOT="$(cd "$SVC_DIR/.." && pwd -W)"
TSM="$ROOT/TSM Core Service"
SCENARIO="$ROOT/scenarios/dataagentbench"
STORE="${DAB_STORE_DIR:-$TSM/.store/lance/dataagentbench-base-v1}"  # base 专用：无 sop 表；tuned 用 dataagentbench-v1
PORT="${DAB_TSM_PORT:-28798}"
URL="http://127.0.0.1:$PORT/mcp"
export TSM_SOP_TIER="${TSM_SOP_TIER:-base}"

# 模型目录：优先 env；否则 HF cache 里的 bge-base-en-v1.5 ONNX snapshot
MODEL="${TSM_MODEL_DIR:-}"
if [ -z "$MODEL" ]; then
  for d in "$HOME"/.cache/huggingface/hub/models--BAAI--bge-base-en-v1.5/snapshots/*; do
    [ -f "$d/onnx/model.onnx" ] && { MODEL="$(cd "$d" && pwd -W)"; break; }
  done
fi

mkdir -p "$ROOT/tmp_scripts"

if [ ! -d "$STORE/entities.lance" ]; then
  echo "[ERR]  store 未建: $STORE" >&2
  echo "       先构建（TSM Core Service 下）：" >&2
  echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildLance.ts --all" >&2
  echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildConsensus.ts" >&2
  echo "         TSM_SCENARIO=\"$SCENARIO\" TSM_STORE_DIR=\"$STORE\" TSM_MODEL_DIR=\"$MODEL\" npx tsx src/build/buildSop.ts" >&2
  exit 1
fi

if (cd "$TSM" && npx tsx src/verify/precheck.ts "$URL" >/dev/null 2>&1); then
  echo "[ok]    DAB 语义后端已在跑 ($URL)"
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
    (cd "$TSM" && npx tsx src/verify/precheck.ts "$URL" >/dev/null 2>&1) && break
  done
fi

cd "$TSM" && npx tsx src/verify/precheck.ts "$URL"
