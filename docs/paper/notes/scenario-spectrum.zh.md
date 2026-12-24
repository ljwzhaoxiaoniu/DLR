# 场景光谱：同一套三层/LE-PE 覆盖四类数据形态

> 用户 2026-12-24："后面肯定要说：我们一定能解决基本的库表问数，COB 这类 JSON 的问题；biz 这种混合；dataagentbench 这种多库多表。"

## 四类形态一张表

| 形态 | 场景 | 统一模板的 PE 类（现行 mapping_type） | 资产构成 | 代表结果（须按各自口径标注） |
|---|---|---|---|---|
| **基本库表问数** | `birdminidev`（BIRD mini-dev） | table PE（`dlr` v1 历史形态） | 11 个 SQLite 库，纯关系表问数 | 500/500 覆盖；SOP 裁定：✅426 + 🔁74 翻盘 = 500 全部正确；均值 6.0 步 / 10.0 工具 / 73k tokens/题 |
| **JSON/状态类** | `cloudopsbench`（K8s RCA） | state PE（现行 `dlr-state`） | 非关系快照/观测面/日志 JSON；两系统（boutique/trainticket） | 754/754 覆盖；JRA 753/754（99.87%）· CA 753 · FA 754 · ECR 740/754；⚠ **L3 重 / L1 薄的一端：分主要靠 L3 SOP 硬堆 + AGENTS 运行态层，L1/L2 贡献有限，不作 L1/L2 价值证据**（见下） |
| **混合（数据+API+知识）** | `bizagentbench`（支付运营） | state PE + capabilities（现行 `dlr-state`，world/surface） | 改动状态的业务：404 collections / 3,121 records / 601 capabilities + 789 文档（621 可搜） | 50/50 覆盖；best-of-round strict **44/50（88%）**，G44/P48/F49，IF 4%；论文基线同模型 strict 43.3%；**旗舰证据，待干净 5 轮 trial** |
| **多库多表** | `dataagentbench`（DAB） | table PE（`dlr-v2` 统一模板） | 12 datasets / 54 queries，SQLite/DuckDB/PostgreSQL/MongoDB 混排、跨 store join | 历史 tuned 0.9792 / base 0.8052（后被 DAB 判 §2.2 泄漏关闭）；**clean sanctioned-only 1 轮 macro 0.7567 ≈ 同模型纯基线 0.753**；只作 benchmark governance 讨论（issue #186） |

## 统一性在哪

- **一个统一模板（`dlr-v2`），两类 PE**：table PE（`physical_table_id` → 物理表/集合）与 state PE（`resource` → 观测面 / 资源面）同 schema——`peKind()` 按字段推断，`typesV2.ts` 明写"统一建模模板：同一套 schema / ARCS / 图模型 / 工具信封容纳两种 PE"。**`dlr-state`（COB）与 `dlr-v2`（DAB）不是两套体系，而是同一模板的两个 `mapping_type` 名/运行形态**（COB 的 state YAML 与 v2 schema 同构：`logical_entities` / `physical_entities(resource·A·R·S·attributes)` / `pas_relations`，换 `mapping_type` 即属 v2 模板）；`dlr`（birdminidev）是 v1 历史形态。**论文表述按「一个统一模板 + 两类 PE」，不要写成"三套形态 / 两套算一套"。**
- **运行时差别（实现现状，不改变统一性）**：`dlr-state` 不装 Neo4j 图、工具面 3 个（`state_model_query` 返回 对象/观测面/关系 + 锚定读法，`dlr_search_consensus`，`dlr_search_sop`）；`dlr-v2` 走数据库型工具面 + 图（`get_pe_mapping` / `get_pas_relation` 等；DAB 去 `execute_sql`，执行走 dab-tools）。**合并成真正的一套模板的实施计划见 `unified-template-plan.zh.md`（Phase 0–5）。**
- **同一套词汇**：LE（业务对象）— PE（数据/观测面投影，ARCS：A/R/C/S + 表空间 T）— PAS（对象路由）— capabilities（能力挂载）— knowledge endpoints（知识端点）；三层 L1 `dlr` / L2 `consensus` / L3 `sop`。
- **形态切换不改语法**：
  - 关系库：PE = 表/表族投影（行/列/`unwind`）；
  - JSON/状态：PE = 观测面 + 读法模板（不引入属性节点/LA-PA）；
  - 混合业务：PE 记录面 + capabilities（world API）+ knowledge endpoints，L2/L3 共识/打法；
  - 多库多表：同一模板跨多个 DB/DBMS，跨库 join 走 L2 + PE 锚。
- **渐进式披露工具面按形态裁**：`dlr` 7 工具 / `dlr-state` 3 工具 / `dlr-v2` 7 工具（DAB 去 `execute_sql`，执行走 dab-tools）。

## 论文写法提醒

- 可以用"**shape-complete**（形态完备）"作主张：不是某一个 benchmark 的 SOTA，而是同一语义层可以覆盖从基本库表、状态/JSON、混合资产到多库多表的完整光谱；
- 但每个场景判分口径不同，不能混成一个排行榜；数字要带协议标签（覆盖/判定/最佳轮/5 轮均值/干净基线）；
- `bizagentbench` 是"最有价值说明"，DAB 放 negative/benchmark governance，bird/COB 作覆盖广度的证据。
- **COB 的分层归因（用户 2026-12-24）**："COB 我理解是靠 SOP 硬堆，跟 L1/L2 的贡献度不大。" —— COB 是三级体系"**L3 重 / L1 薄**"跷跷板的另一端（见 `scenarios/cloudopsbench/README.zh.md` 定位）：5 节走链 SOP 极重（判型双胞胎判别线、链序条款、提交落笔条款），加上 AGENTS 运行态层；L1/L2 主要负责锚/读法骨架。**论文里 COB 只能作"L3 SOP + 运行态层能承载长链 agentic RCA"的证据，不得当 L1/L2 语义建模价值的证据**（且无分层消融，勿过度归因）。

## 分层归因：L1/L2 与 SOP 的分工（用户 2026-12-24）

> 用户 2026-12-24："L1/L2 价值靠 birdminidev 和 DAB 其实很能说明问题，sop 是改错题 改证据；这样 DAB 其实应该压缩一下 在现在的 base 上面做增量比较好，稳定得分的哪些 没必要逐题 SOP。"

- **L1/L2 的价值** → 由 `birdminidev` 与 `dataagentbench`（clean sanctioned-only base）说明：稳定得分来自 L1/L2 的寻源与口径；DAB 的 11 道错题落在 gold 欠定处，不是 L1/L2 能补的。
- **SOP（L3）的角色 = 改错题、改证据**：COB 的链序 / 收口 / 判类条款是改证据与改错题；DAB 的 54 节逐题笔记是改错题（0.8052 → 0.9792）；birdminidev 的 74 道翻盘也是 SOP 裁定。
- **DAB 写法与实验收敛**：论文里 DAB 压缩（只留 clean base + 治理观察 + 简短增量）；**在 clean base 上做增量**——只给不稳定 / 做错的题补 L3 SOP，稳定得分的题不写逐题 SOP（符合三档准入 ②/③）；逐题 SOP 属 tuned，DAB 已不接受，仅作论文分析并如实标注。

## 四场景叙事分工（2026-12-24 定调）

> 用户 2026-12-24："这样 dab 和 bird 就一样了；L1 L2 是干净的原始信息的重排，L3 sop 是对错误的补充；COB 应该是什么观点我没解释好；BIZ 应该是一个更综合的问题。"

| 场景 | 形态 | 在论文里的观点 / 角色 |
|---|---|---|
| `birdminidev` | `dlr`（库表问数） | **与 DAB 同一模式**：L1/L2 = 干净的原始信息重排（稳定得分的来源）；L3 SOP = 对错误的补充（74 道翻盘） |
| `dataagentbench` | `dlr-v2`（多库多表） | **同上模式**：clean base（0.7567）≈ 同模型基线；11 道错题在 gold 欠定处 → 只给错题 / 不稳定题补 SOP；另作 benchmark governance（#186） |
| `cloudopsbench` | `dlr-state`（状态 / 观测面 JSON） | **形态完备 + 层重随 workload 跷跷板**（拟定观点，见下） |
| `bizagentbench` | `dlr-state`（world/surface：数据 + API + 知识） | **更综合的问题**：数据 + API 能力 + 知识（语义层整体替换文档 KB）+ 改状态长程任务 + 确定性 G/P/F；三层 + 运行态层协同，旗舰 |

### COB 的拟定观点（"COB 应该是什么观点我没解释好" → 提议，待确认）

1. **形态完备（shape-complete）**：`dlr-state` 把同一套词汇（LE = 具体对象；PE = 观测面 + 读法模板；ARCS 锚 = 剪枝；PAS = 调用图）用到非关系、状态 / 观测面 / 日志 JSON 的 agentic RCA——754 例 / 2 系统 / 12 家族 / 57 故障类型，换场景不改语法；
2. **层重随 workload 跷跷板**：这类长链、**证据链判分**的负载把重心推到 L3——上游关键发现"结果对 ≠ 诊断可靠"（顶级模型 JRA 0.76 但 ECR 0.38）；EOC 严格单遍级联，链序 / 收口 / 判类条款（L3，5 节按题面措辞的类级打法）＋ AGENTS 运行态层承担主要得分；L1/L2 提供对象 / 观测面 / 锚的导航骨架，**不拿这个场景当 L1/L2 价值证据**；
3. **L3 是类级、能泛化的**：5 节覆盖 754 例，未见题（未解剖新题）保持 MC/EOC/ECR 满分 = 走链节不是"答案钥匙"。
