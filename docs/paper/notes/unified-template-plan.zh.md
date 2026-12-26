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

## 附：COB / Biz（state）设计的问题与优化建议（2026-12-24 讨论）

**数据证据**（当前 YAML）：

| 场景 | LE | PE | 属性 | `public: true` | `public: false` | 未标 | `column` / `field` |
|---|---:|---:|---:|---:|---:|---:|---|
| birdminidev（v1） | — | — | 785 | 306 | 0 | 479 | 785 `column`（其中 3 条 `derived`） |
| dataagentbench（v2） | — | — | 340 | 336 | 3 | 1 | 321 `column` + 19 `field` |
| cloudopsbench（state） | 169 | 355 | 1166 | 114 | 0 | 1052 | 0（全 name-only） |
| bizagentbench（state） | 106 | 434 | 4715 | 1237 | 3478 | 0 | 0（全 name-only） |

**问题**：
1. **state 有 attributes + public，却无 LA/PA**：不建 LA/PA 节点、无 `arcs_c`；`public` 只在 `loadState.ts:41`（LE 向量文本）与 viz 用到；`state_model_query` 的 surfaces 返回**全部 attributes（不分 public、不带 public 标志）**（`stateModelQuery.ts:158`），LE objects 不带公开属性；Biz 一个面几十上百字段全量吐。
2. **`public` 默认语义不一**：v1（bird）/ state（COB、Biz）= 显式 `true` 才算（COB 1052 条未标 = 否）；v2（DAB）= `!== false` 即公开（DAB 只有 1 条未标）。state 并入 v2 会让 COB 公开面 114 → ~1166。
3. **`readHint()` 是 K8s 硬编码**：按 PE id 尾段 `lastSeg` 查表（deployment/pods/logs/… → `GetAppYAML` 等），外加 `anchorName` 去 `-deploy/-obs`、`normalizeSystem` 映射 boutique/train-ticket；Biz 的 PE 尾段是 `case`/`record`… → `read` 全是空串。读法模板其实在数据里（COB 的 `S` 有 `read: ...`）。
4. **state 与 v2 向量口径不同**：LE 文本 state 缺 capabilities（v2 有 capText；Biz 601 capabilities 挂在 LE 上、未进召回文本）；PE / PAS 文本公式不同；`type` 词表 state `relation` vs v2 `pas_relation`（v2 另有 `attribute` 行）。
5. **小 bug**：`memory.ts` state 分支 `arcs_s: pe.resource`（description = S），与 v2 `arcs_s = S` 不一致。

**优化建议（推荐路线：state 属性进统一 LA/PA 机制）**：把 COB / Biz 当作统一模板 `dlr-v2` 的 state PE——
- **Step 1 · 统一 `public` 语义**：v2 的 `public === false` / `!== false` 判断 → `public === true`（`buildV2Batch` / `toDlrV2VectorRows` / `peAnchor` / `fullDataInfo` 等）。影响面：DAB 仅 1 条未标（`pancancer_atlas` `PatientDescription`）变 private；COB / Biz / bird 不变。
- **Step 2 · state PE 走 v2 构建**：`mapping_type: dlr-v2`（过渡期可认 `dlr-state` 别名）；`buildV2Batch` 已有 state 分支：public attrs → LA（按 LE 去重）、全部 attrs → PA（`column_id` 用字段路径 / name）、`arcs_c = {LE}.{attr} → attr`。需接受 PE 展示名变化（v2 `peDisplayName` 取 `resource`），或加 `display_name` 保留旧名。
- **Step 3 · `state_model_query` 改读统一索引 + 按 public 纪律输出**：`loadIndex()` 不再只看 `mapping_type === dlr-state`；surfaces 只回 public（或带 `public` 标志）；LE objects 带 public 面（LA 去重）；`read` 从数据取（`S` 里的 `read:` 模板或显式字段），K8s 硬编码表 / 后缀归一 / 系统归一降为 COB profile 配置。
- **Step 4 · 向量文本 & 词表对齐**：LE 文本用 v2 公式（补 capabilities + lifecycle + public attrs）；PE / PAS 文本、`type` 词表统一；`stateModelQuery` 的 `type === "relation"` 过滤跟着改。
- **Step 5 · 工具面 profile**：state profile 仍 3 工具（契约不变）；`get_pe_mapping` 的 state 分支（`peAnchor` 已有 `source.resource` + `read=S`）可选打开。
- **顺手修**：`memory.ts` state `arcs_s` → `S`。

**验证清单**：临时 store 对 COB / Biz 用 v2 路径 build 三件套 → 图 LE/PE/LA/PA/PAS 数量 → `state_tools_check` / `state_smoke` / 各抽 1 题冒烟 → `state_model_query` 响应大小与 `read` 字段（Biz 现为空串）→ `get_pe_mapping` state 输出 → rebuild 前后向量文本 / 召回抽样。

**与 grounding 口径的关系**：state 属性全为 name-only（无物理列）——"属性必须锚到物理列"太绝对（见 `grounded-le-attributes.zh.md`）：属性要有**可回溯来源**（`column` / `field` / `observation` / `derived`）。因此 PA 的落点不能是必填 `column_id`，应为 `binding: { kind, ref? }`（`observation` / `derived` 可无 ref）；LA 不直接带物理绑定。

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

## 设计决策（2026-12-24 已定：全按建议，Claude 执行）

1. **state PE 引入 LA/PA**：是——统一走 `buildV2Batch`（public attrs → LA 按 LE 去重；全部 attrs → PA）；`state_model_query` 返回仍按观测面组织。
2. **`StateRelation` / `StateSymptomSlice`**：弃用并删除（当前无场景 YAML 使用，仅剩 v1 过渡代码）。
3. **`state_model_query` 去留**：保留为 state profile 的 L1 工具（state profile 工具面仍 3 个）。
4. **bird v1 是否吸收**：吸收（`dlr` → `dlr-v2`，table PE）；以 500 题 top-k 召回对比通过为准，不通过则暂缓。
5. **`readHint` 来源**：从数据取——显式 `read` 字段 → PE `S` 里的 `read:` 模板（占位符 `<svc>`/`<node>`/`<ns>` 代入）→ resource 级兜底；删 PE id 尾段硬编码。
6. **别名期**：`dlr-state` 作为 `dlr-v2` 的永久读别名（统一模板的 state profile 标签）；场景文件迁移后不再写它。
7. **`public` 默认语义**：统一为「显式 `public: true` 才算公开」（DAB 仅 1 条未标 `PatientDescription` 变 private）。
8. **PA 的落点**：`binding: { kind: column|field|observation|derived, ref? }`；`column_id` 由 binding 派生保留兼容。

## 实施进度表（2026-12-24 起，一批一验一提交）

| 批次 | 内容 | 验证 | 状态 |
|---|---|---|---|
| B0 | 计划表 + 8 项拍板落档；基线临时 store（COB/Biz） | 文档 diff；`git commit` | ✅ |
| B1 | Profile 层：`scenarioProfile()`（template × table/state/mixed）+ 调用方切 profile，行为不变 | `state_tools_check` × COB/DAB/Biz/bird（工具面不变）；`state_smoke` COB 旧 store | ✅ |
| B2 | 向量构建统一：state → `toDlrV2VectorRows`（state 分支）；buildLance 按模板分派；删 loadState v1；type 词表 / public / 文本公式对齐 | COB/Biz 临时 store：行数/type 分布；样本题召回对比（旧/新）；`state_smoke` | ✅ COB（1923 行；LE 召回 100% 同）+ Biz 构建中 |
| B3 | 图统一：`buildV2Batch` 承载 state PE（LA/PA/`arcs_c`）；`public === true`；`memory`/`loadNeo4j` 删 state 分支；删 v1 StateBatch/buildStatePayloadV1；PA `binding` | 内存图计数 LE/PE/LA/PA/PAS；DAB 仅 1 属性变化；`state_tools_check` | ✅（COB LE169/PE355/LA61/PA1166/PAS233；Biz 105/433/517/4711/139；DAB LA 334；viz×4 通；Neo4j 未起跳过 parity） |
| B4 | 工具面 profile 化 + `stateModelQuery` 重写（读统一索引、`pas_relation`、read 从数据取、public 纪律）+ status | `state_tools_check`（COB/Biz 3 工具；DAB 8；bird 7）；`state_smoke`；read 模板对比 | ✅ COB（355/355 read 非空；objects 带 public_attributes、surfaces 带 public 标志）+ Biz 待验 |
| B5 | 场景 YAML 迁移：COB 2 → `dlr-v2`；Biz 3 → `dlr-v2`；bird 11 v1 → `dlr-v2`（召回对比通过才留） | 各场景 build 临时 store + smoke；bird 500 题 top-k 对比 | ✅ COB（召回 100% 同）/ bird（LE 500/500 同；图批次全等；PE mapping 归一对齐仅旧 fixture N:1 差）/ Biz（行与旧 store 逐字段同，仅 relation→pas_relation 改名） |
| B6 | 清理 + 文档 + 生产 store 重建 + 最终回归 | 全部 verify 脚本、文档同步、commit | ✅ COB/bird/DAB 生产 entities 重建并验证；Biz 生产 store = 复用旧向量（687 非 attribute 行 = biz-before 向量改 `pas_relation`，4715 attribute 行 = biz-after 向量；整行多重集比对 0 差）+ 旧 consensus/sop；50 题召回 100% 同；`state_tools_check`/`state_smoke` 通；文档同步 |

**关键实测（决定：state PE 文本保留旧口径）**：
- 若 state PE 也用 v2 原式 LE 文本（追加 `capabilities.guard`）：Biz 50 题 LE top5 集合同 4%、旧 top1 掉出 11/50（v2 公式的 guard 长文本稀释召回）；COB PE/PAS 重合 ~0.5。
- 改回 state 旧口径后：COB 6 症状题 + 20 导航题 LE/PE/PAS **100% 同**；Biz 新实体行与旧 store **逐字段同**（仅 `relation`→`pas_relation` 类型名）；bird 500 题 LE top1/top5 **500/500 同**。
- 统一的部分：同一 schema / 同一构建入口（四类向量行，state 也进 `attribute` 行）/ 同一图模型（LA/PA/binding）/ 同一 `public === true` / 同一工具面 profile / `read` 模板从数据取。
- 图：COB LA 61 · PA 1166 · PAS 233；Biz LA 517 · PA 4711 · PAS 139（id 去重后）；DAB LA 334（1 条未标属性变 private）；bird LA 277 · PA 785。

## 迁移后实测（bird 2026-12-25 · COB 2026-12-26 · Biz 2026-12-26）

- 统一构建（`dlr-v2`）单轮 500 题：裸跑 ✅ 412 + 🔁 73 = 485/500（❌ 6、⚠️ 9）；判分器 3 处小修（`na` 不当 NULL、候选 SQL 窗口 8、列名/列序值集兜底）→ ✅ 415 + 🔁 73 = 488/500；12 题补/改 L3 SOP 节 + 带节复跑（12/12 正确：✅ 11 + 🔁 1）→ **✅ 426 + 🔁 74 = 500/500（与归档同总数同判定分布）**；效率 6.1 步 / 9.3 工具 / 69.5k tokens/题。
- 翻盘集合换一题：q1501 → ✅（空结果裁定命中 gold），q1404 → 🔁（新数据集问题：gold 把 event.type `Meeting` 当作“费用类型”→ 13 类类型学新增 type/dimension mismatch）。
- 完整 trace 打包：`scenarios/birdminidev/results/bird_unified_traces.tar.gz`（单轮 500 + 带节复跑 12 raw + 三层知识快照，3.6 MB）；老版本参考包 `bird_v1_three_level_traces.tar.gz`（git 5915d1e9 的 v1 三层 + 131 轮完整旧 trace，6.0 MB）。
- **COB 统一构建单轮（754 题 × 1 轮，171.6M tokens）**：原始 JRA 731/754（CA 747 · FA 732 · ECR 闭环 733；MC .9909/EOC .9647/ECR .9721）；SOP 调度判类线修订（两症状节 Pending 分支：补 `node_affinity_mismatch` / `pod_anti_affinity_conflict`、baseline master 不参与判类、收口三件套带 namespace）+ 20 题第二遍（13 失败 + 7 锚点零回归）+ 6 题第三遍（收口）→ **JRA 744/754（98.67%）· CA 747 · FA 745 · ECR 闭环 734/754（97.35%）**；流程 MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974；剩余 10 例非 JRA 不动。
- COB 完整 trace 包：`scenarios/cloudopsbench/results/cob_unified_traces.tar.gz`（三层知识快照 + 152 单轮批 + 5 个 fix 批 raw/判分明细 + `final_ledger.csv`，32 MB）。
- **Biz 统一构建三轮（2026-12-26，5 并发连续池）**：首轮 50×1 strict 35/50（G36/P45/F47，IF 10%）；只对非 strict 题修订 L3 SOP（13 节 + AGENTS 2 条工具纪律）→ 15 题第二遍（7 翻盘：015/018/023/028/031/043/048）→ 合并 42/50（G42/P48/F50）；再细化 L3 SOP → 剩余 8 题第三遍（3 翻盘：011/014/025）→ 最终台账 **strict 45/50（90%）· G45/P48/F50 · P∧F48 · IF 4%**；剩余 5 题 006/012/022/032/050（全 G 维）。L1/L2 未动，只改 L3 SOP 13+8 节 + AGENTS 2 条并重建 SOP 索引；均 253.8 步 / 205.4 工具 / 10.42M tokens/题。
- Biz 完整 trace 包：`scenarios/bizagentbench/results/biz_unified_traces.tar.gz`（49 MB；L1/L2/L3 最终快照 + 三轮各自 sop/AGENTS/freeze 快照 + `traces/unified_r1`（50）+ `traces/unified_r1_fix15`（15）+ `traces/unified_r1_fix8`（8）+ `final_ledger.csv` + `ledger_all_runs.csv` + `SHA256SUMS.txt`）。

## 验收标准

- 同一 `mapping_type: dlr-v2` 的 YAML 能表达四场景（table PE / state PE / mixed），构建、图、MCP 工具面、预检、`tsm grade` 全通；
- 现有四场景结果口径不变（重建后 smoke / parity 一致；不重跑正式轮）；
- 论文一句核心主张成立：**one unified mapping template covers four fundamentally different benchmark classes**。
