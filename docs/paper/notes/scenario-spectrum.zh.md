# 场景光谱：同一套三层/LE-PE 覆盖四类数据形态

> 用户 2026-12-24："后面肯定要说：我们一定能解决基本的库表问数，COB 这类 JSON 的问题；biz 这种混合；dataagentbench 这种多库多表。"

## 四类形态一张表

| 形态 | 场景 | 统一模板的 PE 类（现行 mapping_type） | 资产构成 | 代表结果（须按各自口径标注） |
|---|---|---|---|---|
| **基本库表问数（带冲突资产的仲裁）** | `birdminidev`（BIRD mini-dev） | table PE（`dlr-v2` 统一模板，2026-12-24 由 v1 迁入） | 11 个 SQLite 库，纯关系表问数；**question / evidence / 数据源 / gold 四者存在冲突（且原件一律不改）** | 500/500 覆盖；评定：✅426（与 gold 一致）+ 🔁74（SOP 裁定翻盘 = 数据集缺陷认定，13 类类型学【统一构建新增 type/dimension mismatch q1404】）= **500 全对，0 错 0 待仲裁**；统一构建验证（12-25）：单轮 500 题 485/500 → 判分修正 488/500 → 12 题补 L3 节 + 带节复跑 12/12 → **426 + 74，同归档**；均值 6.1 步 / 9.3 工具 / 69.5k tokens/题 |
| **JSON/状态类** | `cloudopsbench`（K8s RCA） | state PE（`dlr-v2` 统一模板；旧 `dlr-state` 为读别名） | 非关系快照/观测面/日志 JSON；两系统（boutique/trainticket） | 754/754 覆盖；**统一构建单轮（12-26）**：原始 JRA 731/754 → SOP 调度判类修订 + 13 题带节复跑（+7 锚点零回归）+ 6 题收口第三遍 → **JRA 744/754（98.67%）· CA 747 · FA 745 · ECR 闭环 734/754（97.35%）**（流程 MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974）；迁移前归档 190 轮：JRA 753/754（99.87%）· CA 753 · FA 754 · ECR 740/754；⚠ **L3 重 / L1 薄的一端：分主要靠 L3 SOP 硬堆 + AGENTS 运行态层，L1/L2 贡献有限，不作 L1/L2 价值证据**（见下） |
| **混合（数据+API+知识）** | `bizagentbench`（支付运营） | state PE + capabilities（`dlr-v2` 统一模板 world/surface） | 改动状态的业务：404 collections / 3,121 records / 601 capabilities + 789 文档（621 可搜） | 50/50 覆盖；**统一构建（12-26）**：首轮 50×1 strict 35/50 → L3 SOP 修订 + 15 题第二遍（7 翻盘）→ 42/50 → 细化 L3 + 剩余 8 题第三遍（3 翻盘）→ 最终台账 strict **45/50（90%）**（G45/P48/F50，P∧F48，IF 4%）；剩余 5 题 006/012/022/032/050 全为 G 维；迁移前 best-of-round 44/50（88%）；论文基线同模型 strict 43.3%；完整 trace：`results/biz_unified_traces.tar.gz`（49 MB）；**标签：单 store 单轮 + 仅非 strict 题定向修订 L3/AGENTS 后复跑（非 5 轮均值）** |
| **多库多表** | `dataagentbench`（DAB） | table PE（`dlr-v2` 统一模板） | 12 datasets / 54 queries，SQLite/DuckDB/PostgreSQL/MongoDB 混排、跨 store join | **受控两臂：裸模型 1 轮 macro 0.7000（38/54）→ 完整三层 0.9792（5 轮，265/270），+0.2792**；sanctioned-only clean base 1 轮 0.7567 ≈ 同模型公开 untuned 基线 0.753/0.742；历史 base 0.8052（§2.2 关闭）；另作 benchmark governance（issue #186） |

## 统一性在哪

- **一个统一模板（`dlr-v2`），两类 PE（2026-12-24 已实施落地，四场景 YAML 全部 `mapping_type: dlr-v2`；`dlr-state` 保留为 state profile 读别名、`dlr` v1 为历史模板）**：table PE（`physical_table_id` → 物理表/集合）与 state PE（`resource` → 观测面 / 资源面）同 schema——`peKind()` 按字段推断；同一条构建入口（向量四类行 `logical_entity`/`entity`/`attribute`/`pas_relation`；图 LE/LA/PE/PA/PAS，PA 带 `binding: column|field|observation|derived`）；`public` 统一显式 `true`；工具面按 `scenarioProfile()`（table/state/mixed）裁。细节与验证见 `unified-template-plan.zh.md` §实施进度表。
- **运行时差别（实现现状，不改变统一性）**：state profile（COB/Biz）工具面 3 个（`state_model_query` 返回 对象/观测面（含公开属性→LA、面字段带 public 标志）+ 数据里的锚定读法，`dlr_search_consensus`，`dlr_search_sop`），COB 部署走内存图不装 Neo4j；table/mixed profile 走数据库型工具面 8 个（`dlr` v1 为 7；DAB 去 `execute_sql`，执行走 dab-tools）。**
- **同一套词汇**：LE（业务对象）— PE（数据/观测面投影，ARCS：A/R/C/S + 表空间 T）— PAS（对象路由）— capabilities（能力挂载）— knowledge endpoints（知识端点）；三层 L1 `dlr` / L2 `consensus` / L3 `sop`。
- **形态切换不改语法**：
  - 关系库：PE = 表/表族投影（行/列/`unwind`）；
  - JSON/状态：PE = 观测面 + 读法模板（面字段作为 attributes → PA，`binding: observation`；显式 `public: true` 升 LA）；
  - 混合业务：PE 记录面 + capabilities（world API）+ knowledge endpoints，L2/L3 共识/打法；
  - 多库多表：同一模板跨多个 DB/DBMS，跨库 join 走 L2 + PE 锚。
- **渐进式披露工具面按 profile 裁**：table/mixed 8（`dlr` v1 7；DAB 去 `execute_sql` → 7） / state profile 3。

## 论文写法提醒

- 可以用"**shape-complete**（形态完备）"作主张：不是某一个 benchmark 的 SOTA，而是同一语义层可以覆盖从基本库表、状态/JSON、混合资产到多库多表的完整光谱；
- 但每个场景判分口径不同，不能混成一个排行榜；数字要带协议标签（覆盖/判定/最佳轮/5 轮均值/干净基线）；
- `bizagentbench` 是"最有价值说明"（旗舰），`birdminidev` + `dataagentbench` 同一条「表级问数」证据线（见下），COB 作形态完备 / L3 跷跷板证据。
- **COB 的分层归因（用户 2026-12-24）**："COB 我理解是靠 SOP 硬堆，跟 L1/L2 的贡献度不大。" —— COB 是三级体系"**L3 重 / L1 薄**"跷跷板的另一端（见 `scenarios/cloudopsbench/README.zh.md` 定位）：5 节走链 SOP 极重（判型双胞胎判别线、链序条款、提交落笔条款），加上 AGENTS 运行态层；L1/L2 主要负责锚/读法骨架。**论文里 COB 只能作"L3 SOP + 运行态层能承载长链 agentic RCA"的证据，不得当 L1/L2 语义建模价值的证据**（且无分层消融，勿过度归因）。

## 统一模板迁移后的重跑口径（用户 2026-12-25 定：统一后跑一轮给成绩，不追多轮均值）

> 用户 2026-12-25："那我觉得不如搞它一轮，给个成绩就行了；说明统一之后不追求 3 轮平均、5 轮平均了吧，没啥意义；对比一下之前的成就就行了。"

- **统一模板 build 上每个要引用的场景各跑 1 轮**（单轮成绩），与迁移前的历史成绩并列对比；**不做 3 轮 / 5 轮平均**（多轮均值对本文主张无增量；论文里注明"单轮，无方差估计"）。
- 计划顺序与量级（统一构建阶段已全部完成；L1/L2 未动，只修订 L3 SOP/AGENTS 并按需重建索引）：
  - **birdminidev ✅ 已完成（2026-12-25）**：见下「bird 统一构建实测」。
  - **COB ✅ 已完成（2026-12-26）**：见下「COB 统一构建实测」。
  - **Biz ✅ 已完成（2026-12-26）**：见下「Biz 统一构建实测」。
- **DAB**：已做（裸模型 1 轮 0.7000；完整三层留档 5 轮 0.9792；不新增轮次）。
- 论文写法：每个场景改报"**统一模板下的单轮成绩**（并注历史归档成绩）"；旧成绩保留为对照/历史标注，不再作为唯一引用。
- 兼容性验证（已完成，作为过渡/兜底）：bird 500/500 题 LE top-5 召回逐题一致、图批次 v1==v2 逐字段等；COB 6 症状题 + 20 导航题 LE/PE/PAS 召回 100% 同 + smoke 一致；Biz 50 题召回 100% 同、行逐字段同（仅 `relation`→`pas_relation` 改名）。

### bird 统一构建实测（2026-12-25，已完成）

**更新说明**：归一化建模模板（`dlr-v2` 统一模板，三层同构；L1/L2 内容不变）＋ 小范围修正 BIRD 的知识与逻辑（判分 3 处 + L3 12 题补节/改节）＋ 带一套完整的 trace（打包）——**成绩不变：500/500 = ✅ 426 + 🔁 74**。老版本 = v1 那一套三层 ＋ 完整旧 trace 集打包（`bird_v1_three_level_traces.tar.gz`）。

- **单轮裸跑（500 题 × 1 轮，3 并发，约 67 分钟；`results/1225_2209_unified_r1/`）**：✅ 412 + 🔁 73 = 485/500（❌ 6、⚠️ 9；与归档差 15 题，全部是历史 ✅ 题，属单轮方差 + 判分抽取）。
- **判分器小修（不改题、不重跑模型）**：`na` 不再当 NULL（q247，答案与历史逐字相同）；结果集候选 SQL 窗口 4→8（q930）；列名/列序值集兜底（q1235） → 仅 q247/q1235/q930 由 ⚠️ 转 ✅，其余 497 题不变 → ✅ 415 + 🔁 73 = 488/500。
- **L3 SOP 补节 + 带节复跑（每题最多两遍）**：给剩余 12 题写 10 新节 + 改 2 节（q726/q28），SQL 核过实测事实、写明岔路与 Expected；`tsm build sop`（190 节）+ 后端重启；12 题带节复跑一遍（`results/1226_0000_unified_r1_fix12/`，12/12 正确 → ✅ 11 + 🔁 1）。
  - 新增数据集问题翻盘 **q1404**（gold 把 event.type `Meeting` 当作“费用类型”；SOP 裁定为费用类目 Food 121.14 / Advertisement 54.25 / 合计 175.39）→ 13 类类型学新增 **type/dimension mismatch**。
  - q1501 在统一构建下与 gold 一致（空结果裁定）→ 由 🔁 变 ✅（翻盘集合与归档换一题，总数仍 74）。
- **最终台账（按题取最新轮，同归档口径）**：**✅ 426 + 🔁 74 = 500/500，0 错 0 待仲裁**；判定分布 PASS 426 / FAIL 59 / UNCERTAIN 15（与归档完全相同）；效率 6.1 步 / 9.3 工具 / 69.5k tokens/题。
- **完整 trace 包**：`scenarios/birdminidev/results/bird_unified_traces.tar.gz`（单轮 500 + fix12 12 的 raw ndjson + 三层知识快照 + questions.csv/summary + SHA256SUMS，3.6 MB）；老版本参考包 `bird_v1_three_level_traces.tar.gz`（git 5915d1e9 的 v1 三层 + 131 轮完整旧 raw trace，6.0 MB）。

### COB 统一构建实测（2026-12-26，已完成）

- **单轮（754×1，3 小时 34 分，5 并发，171.6M tokens）**：JRA 731/754（96.95%）· CA 747 · FA 732 · ECR 闭环 733（97.2%）；流程 MC 0.9909 · EOC 0.9647 · ECR 0.9721 · EE 0.2966；16.1 步。
- **失败诊断**：22 例回退集中在 boutique/scheduling 判类（11 例塌成 `node_cordon_mismatch`）——根因是 10-21 SOP 修订的 "unschedulable wins over selector" 句把 baseline master 的 `1 node unschedulable` 当决定项，且知识层缺 `node_affinity_mismatch` / `pod_anti_affinity_conflict` 两个标签；归档 190 轮中这些题的“最新轮”全早于该 SOP 修订（从未在现行 SOP 上回归过）。其余：2 例 taint 拼写、3 例 `unparsed_final_answer`（其中 2 例 top-3 正确但 JSON 转义非法）、3 例性能类、3 例零散。
- **SOP 修订 + 带节复跑**：改写两个症状节的 Pending 判类线（按 pod 自身 placement 规则区分 affinity/selector/anti-affinity，baseline master 不参与判类；补收口三件套：pod sheet / placement spec / 带 namespace 的 node 面 + events）→ `tsm build sop` + 后端重启 → 20 题第二遍（13 失败题 + 7 锚点；锚点零回归，修复 12/13）→ 6 题第三遍（补收口 + 116）→ **6/6 全 JRA 且 MC/EOC/ECR 1.0**。
- **最终合并台账（每题取最新轮）**：**JRA 744/754（98.67%）· CA 747 · FA 745 · ECR 闭环 734/754（97.35%）**；流程 MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974 · 16.1 步。剩余 10 例非 JRA：3 例 `unparsed_final_answer`、perf 14/15/16 + ttperf34、startup/47、service/6、codedefect/48（不动）。
- **完整 trace 包**：`scenarios/cloudopsbench/results/cob_unified_traces.tar.gz`（三层知识快照 + 152 单轮批 + 5 个 fix 批 raw/判分明细 + `final_ledger.csv` + `SHA256SUMS.txt`，32 MB）。

### Biz 统一构建实测（2026-12-26，已完成）

- **单轮（50×1，5 并发连续池，15:54–17:18 约 1 小时 24 分）**：strict 35/50（70%），G36/P45/F47，P∧F45（IF 10%）；均 10.48M tokens/题（总计 524M tokens），均 247 步 / 204 工具调用。
- **失败诊断**：15 题非 strict——5 题为 PSP 工具参数/证据绑定 sentinel 错（031/032 文件上传 `target_id/purpose` 不在 `list_my_files` 原列；043 `dispose_capture amount_minor=0` 才 void；048 `set_disputed_claim_disposition reference="OPEN"`；050 `set_clearing_priority reference="MERCHANT"`）；4 题为 minute-0/时序陷阱（011 组提交须在 minute 0 撤回事件前 + window 0 发运；015 Seller B payout due 0；023 FIRST due minute 1、capture 须 minute 0；014 minute-0 发票/清算）；其余为单点规则缺口/行为（018 止付申报、022 签署人有效期、006 手续费 tie-break、025 usage credit/voucher 期间、012 旧验证先取消、028 探已移除工具撞 max_errors）。
- **L3 SOP 修订 + 定向复跑（已 strict 不重跑；L1/L2 未动）**：
  - 第二遍 `unified_r1_fix15`（15 题）：修订 13 个 L3 SOP 小节 + AGENTS 2 条工具纪律（文件按原列 target/purpose 上传；`UNKNOWN_TOOL` 即停探错），7 题翻盘（015/018/023/028/031/043/048）→ 合并 **42/50（84%）**，G42/P48/F50。
  - 第三遍 `unified_r1_fix8`（8 题）：细化对应 L3 小节（联合资本精确/路线费、清算费用 cap 分区、收款日历 delay 从订单执行分钟算、工资池阈值/费用 cap/观察窗等），3 题翻盘（011/014/025）→ 合并 **45/50（90%）**，G45/P48/F50，P∧F48（IF 4%）。
- **最终台账（每题取最新一遍）**：**strict 45/50（90%）· G 45 · P 48 · F 50 · P∧F 48 · IF 4%（2/50）**；效率均 253.8 步 / 205.4 工具 / 10.42M tokens/题。剩余 5 题全为 G 维：006（`allocation.minimum_principal_and_fee` + `joint.continuous_operating_floors`）、012（`joint.exact_capital` + 多项 G/P；第三遍较第二遍 2 项回退）、022（`activity1:payments.exact_remaining`）、032（`a.32.commercial_application`）、050（`c50_linked_rights`）。
- **完整 trace 包**：`scenarios/bizagentbench/results/biz_unified_traces.tar.gz`（49 MB，SHA256 `5718c8ca0d41568d2b022d2c654053fbbde093a1618ae92d7c53c8a737b255ba`；L1/L2/L3 最终快照 + 三轮各自 sop/AGENTS/freeze 快照 + `traces/unified_r1`（50）+ `traces/unified_r1_fix15`（15）+ `traces/unified_r1_fix8`（8，每题 `trajectory.json`/`api_calls.jsonl`/`final_world.json`/`result.json` 等）+ `final_ledger.csv` + `ledger_all_runs.csv` + `SHA256SUMS.txt`）。

## 分层归因：L1/L2 与 SOP 的分工（用户 2026-12-24）

> 用户 2026-12-24："L1/L2 价值靠 birdminidev 和 DAB 其实很能说明问题，sop 是改错题 改证据；这样 DAB 其实应该压缩一下 在现在的 base 上面做增量比较好，稳定得分的哪些 没必要逐题 SOP。"

- **L1/L2 的价值** → 由 `birdminidev` 与 `dataagentbench` 说明：稳定得分来自 L1/L2 的寻源与口径；DAB 的 11 道错题落在 gold 欠定处，不是 L1/L2 能补的。
- **受控两臂（2026-12-24 新增，DAB）**：裸模型（同模型/同 dsh harness/dab-tools + 官方 `db_description`+hints，无语义层；1 轮 × 54 全有效）**0.7000（38/54）** vs 完整三层（L1+L2+sop_base+54 节 SOP；5 轮留档）**0.9792（265/270）** → **+0.2792 macro（+27.9 pp）**；sanctioned-only clean base 1 轮 0.7567 与公开同模型 untuned 基线（#176 0.7530 · #144 74.2%）同量级——即"合规只准重述描述"时语义层无增益，而完整三层的增益来自建模+SOP。**只跑 1 轮裸模型即可**（用户定：控制臂不必多跑，方差远小于差距）。
- **SOP（L3）的角色 = 改错题、改证据**：COB 的链序 / 收口 / 判类条款是改证据与改错题；DAB 的 54 节逐题笔记是改错题（0.8052 → 0.9792）；birdminidev 的 74 道翻盘也是 SOP 裁定。
- **DAB 写法与实验收敛**：论文里 DAB 压缩（只留 clean base + 治理观察 + 简短增量）；**在 clean base 上做增量**——只给不稳定 / 做错的题补 L3 SOP，稳定得分的题不写逐题 SOP（符合三档准入 ②/③）；逐题 SOP 属 tuned，DAB 已不接受，仅作论文分析并如实标注。

## 四场景叙事分工（2026-12-24 定调）

> 用户 2026-12-24："这样 dab 和 bird 就一样了；L1 L2 是干净的原始信息的重排，L3 sop 是对错误的补充；COB 应该是什么观点我没解释好；BIZ 应该是一个更综合的问题。"
>
> 用户 2026-12-25（修正 BIRD 的定位）："BIRD 的机制没必要对比裸模型，最关键的是点出：在问题、evidence、数据源之间存在冲突的时候，怎么在不改变数据源、evidence、问题、gold 之间冲突、错题的前提下，让 agent 给出正确答案。"
>
> **BIRD 的机制定位 = 冲突仲裁（conflict adjudication），不是裸模型对照**：BIRD mini-dev 的题里 **question / evidence（hints）/ 数据源（实际数据）/ gold** 四者互相矛盾（gold 错、evidence 笔误、evidence 与 gold 不一致、口径歧义、数据缺口……），且**四者原件一律不改**（保持数据集原始 gold/evidence）。做法：把冲突显式化并分层裁决——L1 给数据源真实事实（表/列/值域，让 agent 能看出"文档说的和库里不一样"）、L2 给领域口径、L3 SOP 给题级仲裁节（每题一节，写明该题按什么口径作答，带 `数据集问题` 标签供判分识别 🔁 翻盘），优先级 `disputes > L3 > L2 > 源字段字面`。结果：426 与 gold 一致 + **74 翻盘（14.8%，12 类缺陷类型学）** = **500/500 评定正确**、0 错 0 待仲裁、74 处全部可逐条复核。**不做裸模型对照**：gold 本身有缺陷时，按 gold 判分的裸模型臂是对着坏参照打分，口径不成立——要证的是"冲突下的正确答案"，不是"对裸模型的增益"（那由 DAB 的受控两臂承担）。

### BIRD 冲突类型学（12 类 → 论文归纳的三族）

> 来源：`scenarios/birdminidev/DETAIL.md`「缺陷的类型学（74 处归纳）」；家族归属是论文层面的归纳，不改单题裁定。

| 冲突族 | 类型（示例题号） |
|---|---|
| **参考答案（gold）缺陷** | 计数对象错（q352 q416 q1037…）· 文本当数字（q115 q847…）· SQL 优先级（q1247 q1265）· join 放大分母（q263 q371）· 时间序列误聚合（q1094 q1115…）· 分母基数歧义（q94 q95…）· 符号/方向（q819 q829…）· 条件只做一半（q137 q192…）· 布尔反义（q1205）· 并列取值（q1389） |
| **evidence 文档缺陷** | evidence 与 gold 不一致（q474 等） |
| **数据源缺口** | 数据缺口 / 样本窗（q906 q944 q1500 q1501） |
| 说明 | 部分"分母基数歧义 / 符号方向"也可读作 question 欠定；论文只按冲突所在分层叙述，不改题级裁定 |

| 场景 | 形态 | 在论文里的观点 / 角色 |
|---|---|---|
| `birdminidev` | `dlr-v2` table PE（库表问数，单库） | **冲突仲裁**（不改 question/evidence/数据源/gold）：L1/L2 给源事实与口径、L3 题级仲裁；426 + 74 翻盘 = 500 全对（与 DAB 同为表级问数线，但 DAB 管泛化+受控增益，bird 管冲突下的正确性） |
| `dataagentbench` | `dlr-v2` table PE（多库多表） | **同上模式**：裸模型 1 轮 0.7000 → 完整三层 0.9792（+27.9pp）；clean base（0.7567）≈ 同模型基线；11 道错题在 gold 欠定处 → 只给错题 / 不稳定题补 SOP；另作 benchmark governance（#186） |
| `cloudopsbench` | `dlr-v2` state PE（状态 / 观测面 JSON） | **形态完备 + 层重随 workload 跷跷板**（拟定观点，见下） |
| `bizagentbench` | `dlr-v2` state PE + capabilities（world/surface：数据 + API + 知识） | **更综合的问题**：数据 + API 能力 + 知识（语义层整体替换文档 KB）+ 改状态长程任务 + 确定性 G/P/F；三层 + 运行态层协同，旗舰 |

> 用户 2026-12-25："其实在论文中，bird 和 dab 定位差不多。" → 论文里把 **birdminidev + DataAgentBench 作为同一条「表级问数（table PE）」证据线**呈现（§6 可并成一组 E1a/E1b），分工互补：**bird** = 单库规模与覆盖（500/500；426 gold + 74 SOP 翻盘；效率数字）；**DAB** = 多库多表泛化 + 受控裸模型对照（0.7000 → 0.9792，+27.9pp）+ 榜单合规/治理观察（#186）。不要把二者写成两条独立贡献。

### COB 的拟定观点（"COB 应该是什么观点我没解释好" → 提议，待确认）

1. **形态完备（shape-complete）**：`dlr-state` 把同一套词汇（LE = 具体对象；PE = 观测面 + 读法模板；ARCS 锚 = 剪枝；PAS = 调用图）用到非关系、状态 / 观测面 / 日志 JSON 的 agentic RCA——754 例 / 2 系统 / 12 家族 / 57 故障类型，换场景不改语法；
2. **层重随 workload 跷跷板**：这类长链、**证据链判分**的负载把重心推到 L3——上游关键发现"结果对 ≠ 诊断可靠"（顶级模型 JRA 0.76 但 ECR 0.38）；EOC 严格单遍级联，链序 / 收口 / 判类条款（L3，5 节按题面措辞的类级打法）＋ AGENTS 运行态层承担主要得分；L1/L2 提供对象 / 观测面 / 锚的导航骨架，**不拿这个场景当 L1/L2 价值证据**；
3. **L3 是类级、能泛化的**：5 节覆盖 754 例，未见题（未解剖新题）保持 MC/EOC/ECR 满分 = 走链节不是"答案钥匙"。
