#!/usr/bin/env bash
# DAB 单题运行器（dsh 版）—— 一条命令、可并发、可追溯、单题失败不污染结果
#
# 用法: bash run_one.sh <dataset> <qid> [out_dir]
#   默认输出根: scenarios/dataagentbench/results/dsh（可用 DAB_OUT_ROOT / 第三参覆盖）
#   env: DAB_BARE=1（bare 臂：仅 dab-tools + db_description，不挂语义后端；默认 DLR 臂）
#        DAB_HINTS=1（附 db_description_withhint.txt）、TIMEOUT=3600、DAB_MAX_ATTEMPTS=5
#        SKIP_PRECHECK=1、TSM_SOP_TIER / TSM_DISABLE_SOP（若设置必须与后端 /status 的实际 sop_mode 一致，否则失败）
#
# 产物（每个 run 目录）:
#   <key>_dlr.ndjson · <key>_dlr.err · answer.txt · score.json · tool_calls.jsonl · manifest.json
set -uo pipefail

# 全局防 git-bash 路径改写（参数与环境变量都别把 /opt、/mnt 改成 D:/Program Files/Git/...）
export MSYS_NO_PATHCONV=1
export MSYS2_ARG_CONV_EXCL='*'

HERE="$(cd "$(dirname "$0")" && pwd -W)"
SVC_DIR="$(cd "$HERE/.." && pwd -W)"
ROOT="$(cd "$SVC_DIR/.." && pwd -W)"
TSM_DIR="$ROOT/TSM Core Service"
SCEN_DIR="$ROOT/scenarios/dataagentbench"

# ── 环境装配（dsh 拒绝从 .env 读 DEEPSEEK_BASE_URL/DSH_MODEL，先 source；凭据可走继承环境）──
for envf in "$TSM_DIR/.env" "$HERE/.env" "$HERE/.env.local" "$SVC_DIR/dsh_dlr/.env"; do
  [ -f "$envf" ] && { set -a; . "$envf"; set +a; }
done

# ── 上游 DAB 检出自动定位（env 优先）──
if [ -z "${DAB_DIR:-}" ]; then
  for cand in \
    "${TSM_DATASET_DIR:-}/DataAgentBench" \
    "${TSM_DATASET_DIR:-}/DataAgentBench-main" \
    "$ROOT/../Benchmark/DataAgentBench-main" \
    "$ROOT/../Dataset/DataAgentBench-main" \
    "$ROOT/../Dataset/DataAgentBench"; do
    [ -n "$cand" ] && [ -d "$cand" ] && { DAB_DIR="$cand"; break; }
  done
fi
[ -n "${DAB_DIR:-}" ] && [ -d "$DAB_DIR" ] || { echo "[ERR] 找不到 DAB 检出（设 DAB_DIR 指定）" >&2; exit 2; }

DAB_WSL_DISTRO="${DAB_WSL_DISTRO:-Ubuntu-22.04}"
DAB_PY_WSL="${DAB_PY_WSL:-${DAB_MCP_PYTHON:-/opt/miniconda3/envs/dabench/bin/python}}"
DAB_MCP_PYTHON="$DAB_PY_WSL"
DAB_TSM_PORT="${DAB_TSM_PORT:-28798}"
MCP_URL="http://127.0.0.1:${DAB_TSM_PORT}/mcp"
STATUS_URL="${MCP_URL%/mcp}/status"
DLR_V2_TOOLS="dlr_semantic_query,dlr_search_consensus,dlr_search_sop,get_pe_mapping,get_pas_relation,get_le_attrs,get_full_data_info"
DSH_HOME_DIR="${DSH_HOME:-$SVC_DIR/.dsh-home}"
DAB_BARE="${DAB_BARE:-0}"
DAB_HINTS="${DAB_HINTS:-0}"
TIMEOUT="${TIMEOUT:-3600}"
MAX_ATTEMPTS="${DAB_MAX_ATTEMPTS:-5}"

to_wsl() {
  local p="$1"
  if [[ "$p" =~ ^([A-Za-z]):[\\/](.*)$ ]]; then
    local d="${BASH_REMATCH[1],,}"
    local rest="${BASH_REMATCH[2]//\\//}"
    printf '/mnt/%s/%s' "$d" "$rest"
  else
    printf '%s' "$p"
  fi
}

DATASET="${1:?用法: run_one.sh <dataset> <qid> [out_dir]}"
QID="${2:?用法: run_one.sh <dataset> <qid> [out_dir]}"
OUT_ROOT="${3:-${DAB_OUT_ROOT:-$SCEN_DIR/results/dsh}}"
mkdir -p "$OUT_ROOT"
OUT_ROOT="$(cd "$OUT_ROOT" && pwd -W)"

DATASET_LC="${DATASET,,}"
DAB_DIR_WSL="$(to_wsl "$DAB_DIR")"
ROOT_WSL="$(to_wsl "$ROOT")"
PY_SERVER_WSL="${DAB_MCP_SERVER:-$ROOT_WSL/scenarios/dataagentbench/eval/dab_mcp_server.py}"
SCORE_WSL="$ROOT_WSL/scenarios/dataagentbench/eval/score.py"
DLR_YAML_WSL="$ROOT_WSL/scenarios/dataagentbench/sources/configs/DLR/$DATASET_LC.yaml"

# ── 定位 query_<dataset> 目录（大小写不敏感）并校验存在性 ──
QDIR="$(wsl.exe -d "$DAB_WSL_DISTRO" -e "$DAB_PY_WSL" -c \
  'import os,sys; d=sys.argv[1]; n=sys.argv[2]; print(next((x for x in os.listdir(d) if x.lower()=="query_"+n.lower()), ""))' \
  "$DAB_DIR_WSL" "$DATASET_LC" 2>/dev/null | tr -d '\r')"
[ -n "$QDIR" ] || { echo "[ERR] 找不到 query_$DATASET_LC 目录（DAB_DIR=$DAB_DIR）" >&2; exit 2; }
DS_DIR_WIN="$DAB_DIR/$QDIR"
QUERY_DIR_WIN="$DS_DIR_WIN/query$QID"
[ -f "$DS_DIR_WIN/db_config.yaml" ] || { echo "[ERR] 缺少 db_config.yaml: $DS_DIR_WIN" >&2; exit 2; }
[ -f "$QUERY_DIR_WIN/query.json" ] || { echo "[ERR] 找不到 query.json: $QUERY_DIR_WIN" >&2; exit 2; }
QUERY_DIR_WSL="$DAB_DIR_WSL/$QDIR/query$QID"

# ── 题面（WSL python 读 query.json，兼容字符串 / {"query": ...}）──
QUESTION="$(wsl.exe -d "$DAB_WSL_DISTRO" -e "$DAB_PY_WSL" -c \
  'import json,sys; x=json.load(open(sys.argv[1],encoding="utf-8")); print(x if isinstance(x,str) else (x.get("query") or ""))' \
  "$QUERY_DIR_WSL/query.json" | tr -d '\r')"
[ -n "$QUESTION" ] || { echo "[ERR] query.json 为空: $QUERY_DIR_WIN/query.json" >&2; exit 2; }

# ── 每题独立 run 目录（原子 mkdir 占位，同秒并发同一题也不覆盖）──
STAMP="$(date +%m%d_%H%M)"
KEY="${DATASET_LC}-q${QID}"
BASE_DIR="$OUT_ROOT/$DATASET_LC/query$QID"
mkdir -p "$BASE_DIR"
RUN_DIR="$BASE_DIR/${STAMP}_${KEY}"
_n=1
while ! mkdir "$RUN_DIR" 2>/dev/null; do
  RUN_DIR="$BASE_DIR/${STAMP}_${KEY}_${_n}"
  _n=$((_n + 1))
done
RUN_DIR_WSL="$(to_wsl "$RUN_DIR")"
RUN_CONFIG="$RUN_DIR/run_config.json"
RUN_CONFIG_WSL="$RUN_DIR_WSL/run_config.json"

node -e 'const fs=require("fs");fs.writeFileSync(process.argv[1], JSON.stringify({
  dataset: process.argv[2], query_id: Number(process.argv[3]),
  query_dir_wsl: process.argv[4], dab_dir_wsl: process.argv[5],
  dlr_yaml_wsl: process.argv[6], run_dir_wsl: process.argv[7],
  arm: process.argv[8]==="1" ? "bare" : "dlr", no_list_db: true,
  execute_python_timeout: 600, sql_timeout: Number(process.env.DAB_SQL_TIMEOUT || 60), docker_image: "python-data:3.12"
},null,2))' "$RUN_CONFIG" "$DATASET_LC" "$QID" "$QUERY_DIR_WSL" "$DAB_DIR_WSL" "$DLR_YAML_WSL" "$RUN_DIR_WSL" "$DAB_BARE"

# ── 指令装配（dsh 固定从 dsh_dab/ 工作区启动，保持会话 cwd = 组 path；候选只认裸文件名）──
# DLR 臂：场景 AGENTS.md 复制为 instructions.md（同一内容可共享）；bare 臂：每题唯一裸文件名（并发安全）。
INSTRUCT_NAME="instructions.md"
BARE_INSTRUCT=""
HINTS_FILE="$DS_DIR_WIN/db_description_withhint.txt"
HINTS_INJECTED=0
if [ "$DAB_BARE" = "1" ]; then
  BARE_INSTRUCT="dab_${DATASET_LC}_q${QID}_${STAMP}_$$.md"
  INSTRUCT_NAME="$BARE_INSTRUCT"
  {
    printf '# Role\nYou are a data analysis assistant (DataAgentBench). Not a coding agent. Submit only via return_answer.\n\n## Database description\n\n'
    cat "$DS_DIR_WIN/db_description.txt"
    if [ "$DAB_HINTS" = "1" ] && [ -f "$HINTS_FILE" ]; then
      printf '\n\n## Hints\n\n'
      cat "$HINTS_FILE"
      HINTS_INJECTED=1
    fi
  } > "$HERE/$INSTRUCT_NAME"
  trap '[ -n "$BARE_INSTRUCT" ] && rm -f "$HERE/$BARE_INSTRUCT"' EXIT
else
  cp "$SCEN_DIR/AGENTS.md" "$HERE/$INSTRUCT_NAME"
  if [ "$DAB_HINTS" = "1" ] && [ -f "$HINTS_FILE" ]; then
    printf '\n\n---\n\n## Dataset hints (db_description_withhint)\n\n' >> "$HERE/$INSTRUCT_NAME"
    cat "$HINTS_FILE" >> "$HERE/$INSTRUCT_NAME"
    HINTS_INJECTED=1
  fi
fi
cp "$HERE/$INSTRUCT_NAME" "$RUN_DIR/instructions.md" 2>/dev/null || true

# ── 预检：语义后端（DLR 臂）+ WSL 数据面 ──
BK_SCENARIO=""; BK_SOP_MODE=""; BK_STORE=""; BK_SOP_TABLE=""
if [ "$DAB_BARE" != "1" ]; then
  # headless profile 必须装有 dsh-tsm-agent bundle：mcp-semantic-core 行来自它；
  # 缺 bundle 时 --patch 对该 id 的覆写只被 dsh warn 掉 → 语义工具静默缺席。
  if ! node -e 'const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));process.exit((j.dsh?.profile?.bundles||[]).includes("dsh-tsm-agent")?0:1)' "$DSH_HOME_DIR/profiles/headless/package.json" 2>/dev/null; then
    echo "[ERR] headless profile 未安装 dsh-tsm-agent bundle（mcp-semantic-core 不会生效）" >&2
    echo "      安装：dsh plugin --profile headless add \"$SVC_DIR/dsh-tsm-agent\"" >&2
    exit 3
  fi
fi
if [ "${SKIP_PRECHECK:-0}" != "1" ]; then
  if [ "$DAB_BARE" != "1" ]; then
    (cd "$TSM_DIR" && npx tsx src/verify/precheck.ts "$MCP_URL" --expect-tools "$DLR_V2_TOOLS" --exact-tools --expect-scenario dataagentbench) || {
      echo "[ERR] DAB 语义后端不可达或工具面不符（期望 dlr-v2 7 工具，含 get_pas_relation）: $MCP_URL" >&2
      echo "      先起/重启后端: bash \"$SVC_DIR/dsh_dab/scripts/start_backend.sh\"" >&2
      exit 3
    }
  fi
  wsl.exe -d "$DAB_WSL_DISTRO" -e "$DAB_PY_WSL" -c \
    'import sys,os; assert os.path.exists(sys.argv[1]), "dab_mcp_server missing"; assert os.path.exists(sys.argv[2]), "dlr yaml missing"; import yaml,pymongo,psycopg2,duckdb; print("[precheck] wsl data-plane ok")' \
    "$PY_SERVER_WSL" "$DLR_YAML_WSL" 2>&1 | tr -d '\0' | tail -2
else
  echo "[precheck] skipped"
fi

# ── 语义后端真相（/status）：实际 tier/store 写进 manifest；与本次环境要求不一致即失败 ──
if [ "$DAB_BARE" != "1" ]; then
  STATUS_FILE="$RUN_DIR/backend_status.json"
  if ! node -e 'fetch(process.argv[1]).then(async r=>{if(!r.ok) throw new Error("HTTP "+r.status);const t=await r.text();JSON.parse(t);process.stdout.write(t)}).catch(e=>{console.error(String(e?.cause?.message||e?.message||e));process.exit(1)})' "$STATUS_URL" > "$STATUS_FILE"; then
    echo "[ERR] 取不到后端 /status: $STATUS_URL —— 先起后端: bash \"$SVC_DIR/dsh_dab/scripts/start_backend.sh\"" >&2
    exit 3
  fi
  bkfield() {
    node -e 'const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));const p=process.argv[2];const v=p==="sop_table"?Object.prototype.hasOwnProperty.call(j.lance?.tables||{},"sop"):p.split(".").reduce((o,k)=>o?.[k],j);process.stdout.write(v===undefined||v===null?"":String(v))' "$STATUS_FILE" "$1"
  }
  BK_SCENARIO="$(bkfield scenario.name)"
  BK_SOP_MODE="$(bkfield sop.mode)"
  BK_STORE="$(bkfield store_dir)"
  BK_SOP_TABLE="$(bkfield sop_table)"
  if [ -z "$BK_SCENARIO" ] || [ -z "$BK_SOP_MODE" ] || [ -z "$BK_STORE" ]; then
    echo "[ERR] 后端 /status 缺 scenario/sop.mode/store_dir 字段（旧进程？重启后端）" >&2
    exit 3
  fi
  if [ "$BK_SCENARIO" != "dataagentbench" ]; then
    echo "[ERR] 后端场景不符：/status scenario=$BK_SCENARIO（期望 dataagentbench）" >&2
    exit 4
  fi
  if [ "${TSM_DISABLE_SOP:-0}" = "1" ]; then
    DESIRED_MODE="disabled"
  else
    DESIRED_MODE="$(printf '%s' "${TSM_SOP_TIER:-}" | tr '[:upper:]' '[:lower:]')"
  fi
  if [ -n "$DESIRED_MODE" ] && [ "$DESIRED_MODE" != "$BK_SOP_MODE" ]; then
    echo "[ERR] 臂/tier 不一致：本次要求 sop_mode=$DESIRED_MODE，但后端实际 $BK_SOP_MODE（store=$BK_STORE）" >&2
    echo "      tier 由后端启动时决定；重启后端并保持同一设置，或去掉 TSM_SOP_TIER 跟随后端" >&2
    exit 4
  fi
  SOP_MODE="$BK_SOP_MODE"
else
  SOP_MODE="none"
fi

# ── dsh 环境 ──
export DSH_HOME="$DSH_HOME_DIR"
export DLR_SKILLS_DIR="$SVC_DIR/dsh-tsm-agent/skills"
export TSM_MCP_URL="$MCP_URL"
export DAB_TSM_MCP_URL="$MCP_URL"
export DAB_WSL_DISTRO DAB_MCP_PYTHON
export DAB_MCP_SERVER="$PY_SERVER_WSL"
export DAB_RUN_CONFIG="$RUN_CONFIG_WSL"
export DAB_DLR_YAML_WSL="$DLR_YAML_WSL"
export DLR_AGENTS_MD="$INSTRUCT_NAME"

# ── 执行（只重试模型代理瞬时错误；超时 124/137 不重试；不扫 NDJSON）──
OUT_FILE="$RUN_DIR/${KEY}_dlr.ndjson"
ERR_FILE="$RUN_DIR/${KEY}_dlr.err"
ATTEMPT=1
RC=1
while :; do
  ( cd "$HERE" && timeout -s KILL -k 15 "$TIMEOUT" dsh --profile headless --patch "$HERE/dsh.patch.yml" --json "Question: ${QUESTION}" < /dev/null > "$OUT_FILE" 2> "$ERR_FILE" )
  RC=$?
  if [ "$RC" -ne 0 ] && [ "$RC" -ne 124 ] && [ "$RC" -ne 137 ] && [ "$ATTEMPT" -lt "$MAX_ATTEMPTS" ] \
     && grep -Eq '服务太火爆|PI_AI_ERROR|TM\.00000002|429 Too Many Requests|per-user concurrency' "$ERR_FILE"; then
    echo "[retry] attempt=$ATTEMPT rc=$RC transient proxy error; sleep $((ATTEMPT * 30))s"
    mv "$OUT_FILE" "${OUT_FILE%.ndjson}_try${ATTEMPT}.ndjson" 2>/dev/null || true
    mv "$ERR_FILE" "${ERR_FILE%.err}_try${ATTEMPT}.err" 2>/dev/null || true
    sleep $((ATTEMPT * 30))
    ATTEMPT=$((ATTEMPT + 1))
    continue
  fi
  break
done

# ── 判分（上游 validate.py，WSL 内）；退出码取判分器退出码，dsh 非零只用于定位 ──
SCORE_RC=0
wsl.exe -d "$DAB_WSL_DISTRO" -e "$DAB_PY_WSL" "$SCORE_WSL" \
  --run-dir "$RUN_DIR_WSL" --dab-dir "$DAB_DIR_WSL" --dataset "$DATASET_LC" --query-id "$QID" \
  --query-dir "query$QID" --ndjson "$RUN_DIR_WSL/${KEY}_dlr.ndjson" \
  --answer-file "$RUN_DIR_WSL/answer.txt" --out "$RUN_DIR_WSL/score.json" \
  > "$RUN_DIR/score.log" 2>&1 || SCORE_RC=$?

# ── manifest（臂/后端/超时/模型自证；目录名只作标签）──
# Hints 两个口径分开记：
#   hints_declared —— DAB rubric「restating a hint」声明：DLR 臂的 L1/L2（及 tuned 的 L3）承载了
#                     db_description_withhint 同级的域事实 → 统一声明 Yes；bare 臂仅在 DAB_HINTS=1 时 Yes；
#   hints_injected —— 本次是否真的把 db_description_withhint.txt 原文注入了 instructions（文件存在且 DAB_HINTS=1）。
HINTS_DECLARED="$DAB_HINTS"
[ "$DAB_BARE" != "1" ] && HINTS_DECLARED=1
node -e 'const fs=require("fs");fs.writeFileSync(process.argv[1], JSON.stringify({
  dataset: process.argv[2], query_id: Number(process.argv[3]), key: process.argv[4],
  arm: process.argv[5]==="1" ? "bare" : "dlr",
  bare: process.argv[5]==="1",
  hints_declared: process.argv[16]==="1",
  hints_injected: process.argv[6]==="1",
  patch: process.argv[7], mcp_url: process.argv[8], sop_mode: process.argv[9],
  backend: process.argv[18] ? {
    status_url: process.argv[21], scenario: process.argv[18],
    store_dir: process.argv[19], sop_table: process.argv[20]==="1"
  } : null,
  timeout_sec: Number(process.argv[10]), model: process.argv[11] || "deepseek-flash",
  attempts: Number(process.argv[12]), dsh_rc: Number(process.argv[13]), score_rc: Number(process.argv[14]),
  started: process.argv[15], finished: new Date().toISOString(),
  round: process.argv[17] || null
},null,2))' "$RUN_DIR/manifest.json" "$DATASET_LC" "$QID" "$KEY" "$DAB_BARE" "$HINTS_INJECTED" \
  "$HERE/dsh.patch.yml" "$MCP_URL" "$SOP_MODE" "$TIMEOUT" "${DAB_MODEL:-deepseek-flash}" "$ATTEMPT" "$RC" "$SCORE_RC" "$STAMP" "$HINTS_DECLARED" "${DAB_ROUND:-}" \
  "$BK_SCENARIO" "$BK_STORE" "$BK_SOP_TABLE" "$STATUS_URL"

echo "rc=$RC score_rc=$SCORE_RC run_dir=$RUN_DIR"
[ -f "$RUN_DIR/score.json" ] && { echo "--- score.json ---"; cat "$RUN_DIR/score.json"; echo; }
[ "$RC" -ne 0 ] && { echo "--- dsh stderr 末尾（dsh rc=$RC）---"; tail -20 "$ERR_FILE"; }
exit "$SCORE_RC"
