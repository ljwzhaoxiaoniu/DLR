# TSM Core Service（TS/Node）

[English](README.md) | 中文

2.0 线的 TSM 服务：**Neo4j（图）+ LanceDB（向量/共识）+ ONNX（编码器）** 的 TypeScript 实现，
契约 = MCP 工具面（**`dlr` 7 个 / `dlr-v2` 8 个（含 `get_pas_relation`）/ state profile 3 个（`dlr-state` 为读别名）**，见下；L2/L3 工具名与 Python 线不同）。用于插件化（无 Python、无 sidecar）。

> 三级语义建模（TSM）：**L1 = `dlr`**（语义图谱）｜**L2 = `consensus`**（Domain Consensus = 场景所需的、
> 基于 L1 schema 的一类**非 workflow** 知识：术语/口径/背景，非明细）｜**L3 = `sop`**（题级流程/打法）。
> 准入判据：非 workflow → consensus；题级流程/打法 → sop。注意："evidence" 是 BIRD 数据集字段名，**不是**范式术语。

## 目录

```
src/
├── config.ts                    # 路径唯一来源（场景可选择：TSM_SCENARIO）
├── model/{types,loadDlr}.ts     # L1：DLR YAML → 向量行（逐字对齐 Python 线构建器）
├── embed/encoder.ts             # TextEncoder：ONNX 本地推理，复刻 sentence-transformers 行为
├── store/lance.ts               # LanceDB 访问层（entities=L1 语义 / consensus=L2 领域共识）
├── graph/{physicalSchema,queries,types,loadNeo4j}.ts  # SQLite 类型扫描 / Neo4j 查询 / YAML→Neo4j
├── queries/{semanticQuery,searchConsensus,searchSop,peMapping,fullDataInfo,executeSql}.ts
│     + {unwind,sqlWorker,pasRelation,stateModelQuery}.ts  # 工具实现（dlr 7 / dlr-v2 8 / dlr-state 3）；unwind=行级 PE 展开（ARCS.R），sqlWorker=execute_sql 子进程执行器
├── build/{buildLance,buildConsensus}.ts         # 构建向量表 / 领域共识表
├── mcp/server.ts                # MCP server（stdio + streamable-http，stateful）
└── verify/                      # 回归套件（对 fixtures 自证 + MCP 预检）
scripts/fetch-model.sh           # 从 hf-mirror 拉 ONNX 模型（新机器可复现）
```

**场景（scenario）** = 一套完整 TSM 的内容，在仓库 `scenarios/<name>/`（现有 `birdminidev`、`cloudopsbench`、`bizagentbench` 与 `dataagentbench`）：
`sources/configs/DLR/*.yaml`（L1 建模源）+ `sources/consensus/*.jsonl`（L2 源）+ `sources/sop.md`（L3 源）
+ `fixtures/*.json`（对照真值）。切换场景：`TSM_SCENARIO=<路径> npx tsx …`。场景包还可以在清单里声明操作层文件（`"agents": "AGENTS.md"`），多宿主层会读取它。`TSM_SCENARIO` 未设时，仓库检出回退到 `scenarios/birdminidev`；安装态不内置任何场景，必须设置 `TSM_SCENARIO`。
（profile：`dlr-v2`——统一模板，容纳 **table PE**（physical_table_id）与 **state PE**（resource），覆盖 birdminidev、DataAgentBench、Cloud-OpsBench、BizAgentBench；v1 `dlr` 为历史模板；`dlr-state` 是 state profile 的读别名。state profile = 一系统一份文件，同样四类向量行（`logical_entity`/`entity`/`attribute`/`pas_relation`）与同一套图模型（LE/LA/PE/PA/PAS）；工具面为 3 个 state 工具。）

## 一次性准备

```bash
npm install
bash scripts/fetch-model.sh        # ONNX 模型 → tmp_scripts/bge-onnx（~95MB，走 hf-mirror）
cp .env.example .env               # 填 NEO4J_PASSWORD
# Neo4j —— 任意本地 Bolt 端点均可；开发机参考做法：免安装 zip + 便携 JDK
# （非 Windows 服务），路径自定，例如：
#   JAVA_HOME=<neo4j目录>\jdk-21.0.12.1+1  <neo4j目录>\neo4j-community-5.26.30\bin\neo4j.bat console
# 或一键：bash "../DSH-based Agent Service/scripts/start_backend.sh"
```

## 构建与运行

```bash
npx tsx src/build/buildLance.ts --all        # L1 向量表（11 库 946 行）
npx tsx src/build/buildConsensus.ts          # L2 领域共识表（11 namespace 91 条，已加工）
npx tsx src/graph/loadNeo4j.ts --all --wipe  # 图（LE 50 / PE 74 / LA 277 / PA 784 · PAS 37；共 1185 节点）
npx tsx src/mcp/server.ts --http 28795       # MCP server（dsh 直连；stdio 模式去掉 --http）
```

## 作为 MCP server 接入（任意 MCP 客户端）

npm 安装态可由任意 MCP 客户端直接拉起，走 **stdio**（或本地 **Streamable HTTP**）：

```json
{
  "mcpServers": {
    "tsm": { "command": "tsm", "args": ["serve", "--stdio"] }
  }
}
```

首次启动前的一次性准备（npm 安装态数据落 `~/.tsm`）：`npm i -g tsm-core-dlr tsm-scenario-birdmini`，在 `~/.tsm/.env` 写 `TSM_SCENARIO=tsm-scenario-birdmini`（数据集在别处时再加 `TSM_DATASET_DIR`），再跑 `tsm fetch-model` 与 `tsm build all` —— 完整走查见 [docs/run.zh.md](../docs/run.zh.md)。要本地 Streamable HTTP 而非 stdio：`tsm serve --http 28795` → `http://127.0.0.1:28795/mcp`（健康检查：`/status`）。

已发布到 Official MCP Registry：`io.github.ljwzhaoxiaoniu/tsm-core-dlr`（仓库根 `server.json`）；并收录于 [Glama](https://glama.ai/mcp/servers/ljwzhaoxiaoniu/DLR) —— 可在该页浏览工具与质量分，或用 MCP Inspector 在线试。

## MCP 工具（`dlr` 形态 7 个）

`dlr_semantic_query`（L1 召回）· `dlr_search_consensus`（L2 领域共识）· **`dlr_search_sop`**（L3，按题检索交付）·
`get_pe_mapping`（第二跳）· `get_le_attrs` · `get_full_data_info`（下探视图外物理列）· `execute_sql`（**子进程 + 20s 硬超时**，`TSM_SQL_TIMEOUT_MS` 可调）

> state profile（如 Cloud-OpsBench / BizAgentBench）= **3 个**：`state_model_query`（症状 → 模型切片）· `dlr_search_consensus` · `dlr_search_sop`。

> ⚠ L2 工具名沿革：本服务为 `dlr_search_consensus`（历史 Python 实现用 `dlr_search_evidence`——"evidence" 是 BIRD 数据集字段名，非范式术语）。
> 其余 4 个工具同名同构；L2 的**返回形状与分数口径与历史实现一致**，仅 qid 编号口径不同。

## 验证（`src/verify/`，全部对 `scenarios/*/fixtures/` 自证，零 Python）

| 脚本 | 对照 | 结果 |
|---|---|---|
| `parity_dlr.ts` | YAML→向量行 vs Python 线产物（fixtures manifest） | id/name/PAS 文本逐字一致 |
| `embed_parity.ts` | Node(ONNX) 编码（与 Python 线比对见 fixtures 历史） | cosine 1.000000（已验） |
| `tool_parity.ts` | 全链路（LanceDB+Neo4j）vs `dlr_semantic_query` 真值 | **按 id 配对**逐字段对账（位置比对会被新增 LE 误报）；现存 1 处描述漂移 = `LOGICAL.Loan`（真值 fixture 系 09-29 定盘前快照） |
| `consensus_parity.ts` | L2 检索 vs Python 线真值 | 内容与分数逐位一致 |
| `pe_mapping_parity.ts` | 第二跳 vs `get_pe_mapping` 真值 | JSON 逐字节一致（含 database_url） |
| `execute_sql_check.ts` | SQL 执行 vs 真值 | 结果一致 + 拒绝口径一致 |
| `precheck.ts` | — | 连 MCP server 列工具，并按需断言工具面 / 场景 / tier / store / 向量表（`--expect-*`、`--exact-tools`、`--forbid-tables`；供 launcher 预检） |

**⚠ 编码坑（已固化在 `TextEncoder`）**：sentence-transformers 用 `do_lower_case=true` 老式分词，
而 fast tokenizer **不**自动小写 → 大写英文变 `[UNK]`，向量静默偏掉。编码前必须 `toLowerCase()`。

**⚠ MCP HTTP 模式**：必须 **stateful**（每会话新建 transport + McpServer 实例）；stateless 与
dsh/fastmcp 客户端握手不兼容。
