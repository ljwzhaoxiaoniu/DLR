# 统一模板实施计划：一套映射，覆盖几类完全不同的 benchmark

> 用户 2026-12-24："我觉得可以写一个计划，慢慢实现，这也是核心贡献，就是一套映射，干了完全不同的几类 benchmark。"

## 目标（论文核心贡献）

**一套映射（统一模板 `dlr-v2`：LE/PE + ARCS/PAS + 两类 PE —— table PE / state PE）覆盖四类完全不同的 benchmark**：
`birdminidev`（库表问数）· `dataagentbench`（多库多表）· `cloudopsbench`（状态/观测面 RCA）· `bizagentbench`（数据 + API + 知识 + 改状态）。

- **一个 schema**：`mapping_type: dlr-v2`；PE 的类由字段推断（`physical_table_id` → table PE，`resource` → state PE）；`databases` 只在 table 场景出现；state 观测面的读法模板写在 PE `S` / attributes 说明里。
- **场景差异降级为 profile**：PE 类组合（table / state / mixed）+ `capabilities` + 数据面 → 决定工具面与运行配置；不再是另一套模板。
- **现状**：schema 上已经同构——`typesV2.ts` 开头明写"统一建模模板：同一套 schema / ARCS / 图模型 / 工具信封容纳两种 PE"（`peKind()`、`buildV2Batch`、`toDlrV2VectorRows`、`peAnchor`、`fullDataInfo` 都有 state 分支）；COB / Biz 的 state YAML 与 v2 schema 同构（`logical_entities` / `physical_entities(resource·A·R·S·attributes)` / `pas_relations`）。**分叉只在运行时**：按 `mapping_type` 名分 3 套（`scenarioKind()` → dlr / dlr-state / dlr-v2），构建、图、工具面各走各的。本计划把分叉慢慢收掉。

## 现状盘点（分叉点）

| # | 位置 | 现状 | 性质 |
|---|---|---|---|
| 1 | `model/scenarioKind.ts:16` | 按 `mapping_type` 名分三种形态：任一 `dlr-v2` → v2；任一 `dlr-state` → state；否则 `dlr` | 分派 |
| 2 | `build/buildLance.ts:52` | `dlr-state` → `toStateVectorRows`（`model/loadState.ts`）；其余 → `toVectorRows`（v1 / v2） | 构建 |
| 3 | `model/loadState.ts:31` | state 专用向量行：LE `logical_entity` / 面 `entity` / PAS `relation`；文本公式与 v2 不同（见下） | 口径合并 |
| 4 | `graph/loadNeo4j.ts:131` + `model/graphData.ts:598 buildStateBatch` | state 走 `StateBatch`（`StateRelation` 节点 / `StateSymptomSlice`）；table/v2 走 `Batch`（LE/LA/PE/PA/PAS） | 图路径（真正的差异） |
| 5 | `graph/memory.ts:67` | 内存图对 state 有单独分支（同 Map 归并）；v2 走 `buildBatch` | 图路径 |
| 6 | `queries/stateModelQuery.ts:138` | `loadIndex()` 只认 `mapping_type === dlr-state`；L1 检索 `entities` 表（type: `logical_entity` / `entity` / `relation`）+ `readHint()` 锚定读法 | state 专用 L1 工具 |
| 7 | `mcp/server.ts:163` | `kind === "dlr-state"` → `registerStateTools`（3 工具）并 return；否则 7 工具（v2 多 `get_pas_relation`） | 工具面 |
| 8 | `mcp/status.ts:128` · `verify/state_tools_check.ts:47` · `viz/buildViz.ts:79` · `dev/grade.ts:82` | 按 kind 字符串分派 | 跟随 |
| 9 | `model/loadV2.ts:59` | v2 索引只读 `mapping_type === dlr-v2` 的文件（`get_pe_mapping` / `get_full_data_info` / `get_pas_relation` 的 v2 分支靠它） | 运行时 |
| 10 | `DSH-based Agent Service/dsh_cob/run_one.sh:133` · `dsh_cob/scripts/start_backend.sh` | 预检文案"期望 dlr-state 3 工具"；图必须走内存 | 接入 |
| 11 | `scenarios/birdminidev` 的 `dlr` v1（11 库） | 与 v2 高度同构（`databases` / `physical_table_id` / `attributes`）；差 `mapping_type: dlr`、`version: '2.0'` | 可最后吸收 |

**合并不只是改名，有三处口径要对齐**（Phase 2 要做）：
1. **向量行的 `type` 词表**：v2 用 `logical_entity` / `entity` / `attribute` / `pas_relation`；state 用 `logical_entity` / `entity` / `relation`（无 `attribute` 行）；
2. **`public` 默认语义**：state 是"显式 `public: true` 才算"；v2 是"`public !== false` 即算"——影响 LE 向量文本与 LA / PA 生成；
3. **PE 展示名与文本公式**：state 的 PE `name = "<LE 名> <kind>"`、text 拼法不同；v2 用 `peDisplayName`（`resource` 等）与统一公式——需定统一口径（建议以 v2 为准，state 侧的 `name` 口径若影响召回则保留兼容）。

## 路线（小步 · 每步可回退 · 每阶段单独 commit）

### Phase 0 — 规范冻结（文档 + 类型）
- 明确 canonical schema 与「scenario profile」定义：profile 由 **PE 类 + capabilities + 数据面** 推出（state profile → 3 工具；table/mixed → DB 型工具面 + `get_pas_relation`；`EXCLUDE_TOOLS` 仍按场景配置）。
- `typesV2.ts` 头注 / 文档写明：`dlr-v2` 统一模板承载 table PE 与 state PE；`dlr-state` / `dlr` 为兼容别名（过渡期可读）。
- 验收：口径评审通过（用户确认）。

### Phase 1 — 兼容读取（零行为变化）
- 先做 runtime 别名，不动场景文件：`scenarioKind()` 同时识别 `dlr-state`；内部换成 **profile**（`table` / `state` / `mixed`）而不是映射类型名——现有场景不改文件、行为不变。
- 另备转换器（`mapping_type: dlr-state` → `dlr-v2`，字段原样）供 Phase 4 用；**alias 与迁文件分两步**，任一可单独回退。
- 验收：`tsm verify`（parity 类）+ `state_tools_check` + `state_smoke` 原样通过。

### Phase 2 — 统一构建路径（Lance 向量 + 图）
- `buildLance.ts`：把 state 向量行的口径并入 `toDlrV2VectorRows` 的 state 分支（对齐上面三处口径：type 词表、public 默认、name/text 公式），`entities` 表不变。
- 图：`graphData.ts` / `loadNeo4j.ts` / `memory.ts` 对 v2 state PE 走同一 `buildV2Batch` 路径——**待拍板**：state PE 是否生成 LA/PA 节点（现状 state 不引入 LA/PA，v2 build 会从 public attributes 生成）；`StateRelation` / `StateSymptomSlice`（v1 过渡）是否直接弃用。
- 验收：COB / Biz store 重建后 rows 对比 + `state_tools_check` + `state_smoke` + 1 题冒烟一致；DAB 纯 table PE 不受影响。

### Phase 3 — 工具面 profile 化
- `mcp/server.ts`：取消 `kind === "dlr-state"` 早退；按 profile 注册（state profile = `state_model_query` + `dlr_search_consensus` + `dlr_search_sop`；table/mixed = dlr 7 工具 + `get_pas_relation`，按 `EXCLUDE_TOOLS` 裁）。
- `stateModelQuery`：`loadIndex()` 改读 v2 索引（或同时接受 `dlr-v2` 的 state PE）；`readHint` 可由 `resource` 字段映射（不再依赖 PE id 尾段 `lastSeg`）。
- `mcp/status.ts` 工具列表、预检（`state_tools_check.ts`）与 profile 同源。
- DSH 侧：`dsh_cob` 预检文案随 profile 更新（对外工具面保持 3 工具不变）。

### Phase 4 — 场景 YAML 迁移（逐个来，保留备份）
- 顺序：COB（`boutique` / `trainticket`）→ BizAgentBench（`operations_desk` / `psp` / `typed_services`）→ birdminidev（11 库 v1 → v2，table PE；确认 v1 字段全覆盖）→ DAB 已是 v2 不动。
- 每迁一个：重建 + 预检 + smoke；结果口径不变才继续下一个。
- 文档同步：`docs/03-design.zh.md` §1.7 / §5.3、`docs/04-application.zh.md`、各场景 README 的形态说法 →「统一模板 + 两类 PE」。

### Phase 5 — 清理与收口
- 删除/归档 state 过渡代码（`loadState.ts` v1 分支、`StateBatch` 等）；`scenarioKind` 三值收敛为 profile。
- 全量回归：各场景预检 + parity + smoke（正式轮结果不重跑）；论文表 1 / 贡献 2 的「统一模板」表述对齐（笔记已改）。

## 待拍板的设计决策

1. **state PE 是否引入 LA/PA**：现状 state 不引入属性节点；`buildV2Batch` 会从 public attributes 生成——统一后取哪边（建议：graph 统一用 LA/PA，`state_model_query` 返回仍按观测面；或加 flag 保留不生成）。
2. **`StateRelation` / `StateSymptomSlice`**（v1 过渡节点）是否直接弃用（COB 已切 v2 文件）。
3. **`state_model_query` 去留**：建议保留为 state profile 的 L1 工具（数据面是 K8s 观测面，工具面随 profile 裁）；或并进 `dlr_semantic_query`。
4. **bird v1 是否吸收**：吸收则「四场景一个模板」字面成立；若成本高可列 Phase 4 末尾可选。
5. **`readHint` 来源**：PE id 尾段（`lastSeg`）→ `resource` 字段映射（更稳、不依赖命名约定）。
6. **别名期**：`mapping_type: dlr-state` 过渡期兼容读多久，之后只认 `dlr-v2`。

## 验收标准

- 同一 `mapping_type: dlr-v2` 的 YAML 能表达四场景（table PE / state PE / mixed），构建、图、MCP 工具面、预检、`tsm grade` 全通；
- 现有四场景结果口径不变（重建后 smoke / parity 一致；不重跑正式轮）；
- 论文一句核心主张成立：**one unified mapping template covers four fundamentally different benchmark classes**。
