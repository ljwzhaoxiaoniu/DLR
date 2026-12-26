# 应用：场景包（现有 `birdminidev` 与 `cloudopsbench`）

> **定位**：四篇叙事的 **④ 落地（解法）**——把 ①[背景与主张](01-background.zh.md)、②[概念](02-concept.zh.md)、③[设计](03-design.zh.md) 落成**一套可运行的内容包**。
> **一句话**：**一个场景 = 一套完整的 TSM 内容**，以 git 文本形态存在（Semantic Layer as Code）：可 diff、可评审、可回滚。
> 英文版：[04-application.md](04-application.md) ｜ 索引：[README.zh.md](README.zh.md)

> **每个场景自带一份「案例说明」**：`scenarios/<名>/README.md` —— 讲数据集的语义原料原来在哪、怎么被装进三层、每库的抽象决策。它与 [03-design.zh.md](03-design.zh.md) 互为呼应：**规范 ↔ 案例**。

## 一、一个场景包里有什么（实测结构）

```
scenarios/<场景>/
├── sources/
│   ├── configs/DLR/            # L1 建模源（统一模板 dlr-v2：table PE 一库/数据集一份 yaml；state PE 一系统一份 yaml）
│   ├── consensus/*.jsonl       # L2 领域共识源（按命名空间 / 槽类组织）
│   └── sop.md                  # L3 口径源（人写；`tsm build sop` 编译成按题检索索引）
├── AGENTS.md                   # agent 运行态设定（优先级/工作流/纪律/工具面/提交契约）
├── eval/                       # 考卷 / 评测适配：自建题库（questions.jsonl）或外部基准适配（convert / grade / stats）
├── fixtures/                   # 对照真值（可选；birdminidev 用作回归快照）
├── results/<轮次>/             # 跑批留档（questions.csv + raw/ 或 traces/）
└── DETAIL.md · DETAIL/         # 评测总账 + 逐题明细（stats 重建）
```

**每个场景包必须带 agent 运行态设定**：`AGENTS.md`（判定优先级 / 工作流 / 执行纪律 / 工具面 / 提交契约）+ 运行配置（人格、模型、结果剪裁、禁用项）。它不提供知识，而是让 L1–L3 的知识真正被执行；缺了它，L3 只是可选上下文。原则见 [02-concept.zh.md](02-concept.zh.md)「Agent 运行态设定——知识供给的另一半」。

**两个已落地场景（并重）**：

| | `birdminidev` | `cloudopsbench` |
|---|---|---|
| 场景形态 | `dlr-v2` · table PE（SQLite NL2SQL；原 v1 `dlr`） | `dlr-v2` · state PE（K8s 状态空间 RCA） |
| L1 规模 | 11 库 · **50 LE / 74 PE / 37 PAS**（图 1,185 节点） | 2 系统 · **169 LE / 355 PE / 233 PAS**（53 服务 + 节点 + 命名空间） |
| L2 | 11 文件 · 91 条 | 1 文件 · 15 条（按槽类聚类） |
| L3 | 180 节（**按题**分节） | 5 节（**按症状措辞**分节，覆盖 754 例；节内是决策树） |
| 工具面 | 7 个 | 3 个（不装 Neo4j 图） |
| Agent 设定 | `AGENTS.md`（161 行；SQL 工作流 + Final Answer / Evidence SQL） | `AGENTS.md`（78 行；症状先行 / 链序 / 收口三件套 / JSON 契约）+ `dsh.patch.yml` 运行配置 |
| 评测内容 | 自建考卷：`eval/questions.jsonl` 500 题 | 外部基准：754 例 + 上游 scorer 适配 |
| 结果 | **500/500**（✅ 426 + 🔁 74） | **覆盖 754/754 · JRA 744/754（98.67%）**（统一构建最终台账） |

### 1.1 Agent 运行态设定模板（三场景综合）

三个已落地场景（`birdminidev` SQL、`cloudopsbench` RCA、`bizagentbench` 业务操作）共用一套骨架：**骨架不要每个场景重设计；只适配标「可适配」的槽位。**

**不变内核（跨场景保持稳定）：**

| # | 不变项 | 为什么 |
|---|---|---|
| 1 | **角色与非 coding 身份**——说清 agent 是谁；禁止自称 coding/CLI 代理 | 宿主可能带别的默认人格；漂成“通用助手”就丢了领域框架 |
| 2 | **工具面诚实**——只用已挂载工具；不编造工具名/参数；不声称未挂载能力 | 编造工具是静默失败，且会打断证据链 |
| 3 | **知识判序**——`L3 exact` 是唯一固定优先级；每题开局检索 L3，收口前回读；定义 `match=exact`（标题复述本题）。**无 exact L3 时，L1/L2 是双路并行 ReAct，不预设 L2>L1** | 没有绑定，L3 就只是“又一段上下文”；把 L2>L1 写死会扼杀找到正确锚的探索 |
| 3b | **三层消歧策略**——写清每层决定什么、**不**决定什么（L1 结构、不管顺序；L2 schema、不管实例；L3 题级仲裁、不管通用知识）；L3 exact 裁冲突；L1/L2 之间用双路 ReAct + 案例证据，不做机械排序；冲突持续时明说、记录缺口 | 否则 agent 会用自己的常识去调和三层，越读越觉得冲突多 |
| 4 | **证据纪律**——每个结论来自实际工具结果；proposal/approval/plan 都不算结果；不猜 ID、金额、状态 | 判分看状态与回执，不看叙述 |
| 5 | **作用域与单案契约**——不越出本题的库 / namespace / 客户；逐个列全并收口**每个**子问题 | 跨案泄漏与漏子问题是长程常见失败 |
| 6 | **确定性提交**——一种固定最终形态（Final Answer + Evidence SQL / JSON 诊断 / record_case_outcome）+ 单次核验收口 | 判分抽取与收口检查依赖稳定形状 |
| 7 | **如实失败**——有界重试；没有实际结果就不升级、不声称完成；记录真实结果 | 既保分数，也保失败归因 |

**可适配槽位（按场景改）：**

| 槽位 | `birdminidev`（只读 SQL） | `cloudopsbench`（只读诊断） | `bizagentbench`（改世界业务） |
|---|---|---|---|
| 人格 / 领域 | 语义业务助手（NL2SQL） | K8s 故障诊断助手 | 业务操作 agent（payments/desk） |
| 工具面 | 7 个 MCP + `skill(paradigm)`；无 shell/fs | 3 个语义工具 + `cloudops-tools`；无 shell/fs | tau2 记录/动作工具 + `state_model_query` / `dlr_search_consensus` / `dlr_search_sop` |
| 工作流 | 三级并行召回 → 交叉验证/锚定 → 映射 → SQL → Final Answer | 并行召回 → **症状先行**走链 → 锚后回查 L1 → 断点 → 收口三件套 → JSON | 开局完整读案 → **时钟先行** → 逐请求批准 → 执行后复核 → 账单 vs 行 → 带符号调整 → 核验后单次收口 |
| 顺序 / 安全 | 两跳映射；SQL 只读；不摸 schema | 链序（EOC）；锚剪枝；namespace 作用域；收口前读 events 面 | due-0 先做；先批后执行；不重复付款；释放未用额度 |
| 提交 | Final Answer + Evidence SQL + Modeling gap | JSON 契约（`top_3_predictions`、rank-1 条款） | `record_case_outcome` + 逐子问题回执 |
| 运行配置 | bundle 内 `AGENTS.md` | `dsh.patch.yml`（人格、模型、pruner、禁用项） | `AGENTS.md` + `BIZ_AGENTS_MD` 注入（opt-in） |

**模板骨架（按场景填写）：**

```markdown
# Role                      # 不变 1——agent 是谁，不是 coding agent
## Authority and priority   # 不变 3/3b——L3 exact 固定；L1/L2 双路并行 ReAct（不预设排序）；每层管什么/不管什么；开局检索、收口前回读
## Tool surface            # 不变 2——只列已挂载工具；名字精确；禁止编造
## Workflow (numbered)     # 可适配——只读查询 / 诊断链 / 改世界事务环
## Discipline              # 不变 4/5 + 可适配的顺序与安全规则
## Submission              # 不变 6——固定最终形态与收口规则
## Scenario appendix       # 可适配——领域词汇、工具专属陷阱
```

**新场景检查单：**

1. 先写角色与非 coding 身份；删掉默认 “coding agent” 人格。
2. 列出已挂载工具，并显式禁止其他一切（shell、fs、web、子 agent）。
3. 写判序与 exact 定义；要求开局检索 L3、收口前回读。
4. 按任务形态适配工作流：只读查询 / 只读诊断 / 改世界事务。
5. 加本场景的顺序与安全规则（锚/JOIN、链序、时钟/批准/防重复付款）。
6. 定义唯一确定性提交与唯一核验收口。
7. 在“差一点”的题上 A/B：带层 vs 不带层；看 strict/得分率、重试与 token；变差即回滚。

## 二、三层各写什么

### L1 `dlr` —— `sources/configs/DLR/*.yaml`

- 建模规范、自检清单：**唯一口径在 [03-design.zh.md](03-design.zh.md)**（本文不重复）。
- 一句话纪律：**只写数据源自身的事实**；L1 **不写题面口径**，也不写实例级事实（见 [02-concept.zh.md](02-concept.zh.md) §一"体系范围"）。
- **不做语义丰富度补充**（2026-09-24 定，公平性）：描述取自**数据集原生**——CSV 的 `column_name` / `column_description` / `value_description`，加上 evidence 里属于源自身的事实；**不引入外部知识**。发现的数据集缺陷**不在 L1 修**，交 L3 承载并标注（见下）。
- **state PE（COB / Biz）写什么**：统一模板 `dlr-v2`，一个系统一份 yaml；LE = 可指认对象（服务 / 节点 / 命名空间），PE = 对象的观测面（deployment / pods / endpoints / telemetry / logs / code……，`resource` + `attributes`），每个面带**锚定读法模板**（`S` 里的 `read:` 模板）；锚 = 取数 WHERE 键（应用标签 / 节点名 / 命名空间），PAS = 调用图与载体/信号边；显式 `public: true` 的属性升入 LE 公开面。**放置与作用域不建边**（逐 case 的实例事实）。完整规范见 [03-design.zh.md](03-design.zh.md) §1.7.1。

### L2 `consensus` —— `sources/consensus/*.jsonl`

- **格式**：kid 聚合式 JSON 数组，每条 `{kid, knowledge}`（loader 也兼容 BIRD 式逐条 evidence）。
- **准入**（[02-concept.zh.md](02-concept.zh.md) §二）：**场景所需 · 基于 L1 schema · 非 workflow**；**不写实例级**。
- **写什么**：术语 → 列/值的映射、公式与口径、领域背景（如"CZK / EUR 是计费币种"）。
- **纪律**：**该下沉 L1 的就下沉**——源自身的事实（值域 / 粒度 / 样本性质）留在 L2 就是放错了层；按命名空间 / 槽类组织（bird：一库一份，namespace = 库名；COB：一类槽位一份，`kubernetes.jsonl` 10 条，按槽类聚类；通用读法标 `shared`，系统专属条目按 `boutique` / `trainticket` 标作用域）。
- **COB 的 L2**：schema 级读法、**工具/环境事实** + **L1 冲突裁决**（题面用词 ↔ 模型术语），含落位读法（pods 的 NODE 字段 → 节点面）；**不写走链顺序**（顺序归 L3），不写实例明细；通用条目 `shared`，系统专属条目按系统隔离。
- **语言**：与题面语言一致（英文）。

### L3 `sop` —— `sources/sop.md`

- **两种分节形态，同一条逐层消歧原则**：
  - **`birdminidev`（NL2SQL）：按题分节**——180 节，每节标题复述一道题（`### When asked: "..."`），正文给这道题的口径 / 打法 / 陷阱。
  - **`cloudopsbench`（RCA）：按症状措辞分节**——5 节覆盖 754 例；标题 = 题面症状措辞逐字，节内是**决策树**：链上实际观测 → 机制分支（Pending / 镜像 / 准入 / 路由……）→ 收口三件套（机制事件 + 事件面 + 配置）。**节少不等于薄：这是 SOP 的分层**（措辞层 → 分支层 → 收口层），见 [02-concept.zh.md](02-concept.zh.md) §六「逐层消歧」。系统专属分支在构建期按系统拆行（通用节标 `shared`），运行时由 `/mcp/boutique` / `/mcp/trainticket` 端点绑定作用域。
  - 共同的阅读协议：怎么匹配、没命中怎么办、本节只覆盖本题。
- **每节必须标注类型**（四类，可多选），写在标题下一行：`> **类型**：数据集问题`
  | 类型 | 指什么 |
  |---|---|
  | **数据集问题** | 题面 / gold / evidence 自身缺陷、样本窗口、错描述——**数据集的问题与麻烦在这里载** |
  | **建模冲突** | L1/L2 结构与题面的冲突、召回撞库（如"transactions"把召回带去别的库） |
  | **难题** | 题目本身难：口径陷阱、答案单位、计数单位、比值口径……需要打法 |
  | **其他** | 兜底（将来的企业口径 / 流程类内容落这里，或再细分） |
  标注**只供维护与统计，答题时一视同仁**（不改变该节的执行方式）。
  > 类型标注与 `Expected` 是 **bird 自建题库**的维护约定；COB 的 5 节按症状族维护、不写 `Expected`（判分在上游 scorer，见 §四）。
- **硬纪律**：**不写库表列原名**（2026-09-20 定）。判断标准：这句话是业务在说需求，还是数据库在自我介绍？
- **质量线**（2026-09-26 定）：③ 难题节**不能只复述题面 / 解释术语**——必须钉**实测的事实与陷阱**（计数、集合大小、并列/分布、易错读法），事实**先用 SQL 核过再写**；给出事实后要说明**该事实已确立、照此作答**（否则 agent 会把余量花在自证上）。
- **补强配方（按需，不是每节都要）**：若某题跑完发现 agent 在**反复自证**（同一节命中、口径也对，却烧掉大量 SQL 求证边界），按这三条补该节（实测实勘——q37，见 [birdmini README §四](../scenarios/birdminidev/README.zh.md)）：① 这题最容易走错的**岔路**是哪条？② 岔路有没有**可实测的具体后果**（数字 / 行数 / 另一个实体——「2,269 行里 218 行考生数为 0」「会选到 1900 Third Street, Alameda」这种粒度，而不是「有些/可能」）？③ 加一句**「已确立，照此作答」**（settled 语气是功能性的：它直接对应 agent 的核查预算）。**只在出问题的节上做**——节的自然写法优先，不要为了凑格式改写健康的节。
- **负向 few-shot（Wrong turn）——2026-11-03 实测的关键优化**：适用判据是**规则已在节内、agent 仍用错**（不是知识缺口）。在节末追加一行 `> **Wrong turn (observed)**: <方法级错法>`：只写**实测失败过的那一条**，写"错在哪"而不写正确答案，**不写实例金额 / 记录 ID / 固定分钟**。开放性题的正向口径有解释空间，负向直接把"看起来合理的那条岔路"封死，agent 不必再自证。纪律：① 知识缺口 → 补 L1/L2/L3 正向；② 负向与编号步骤冲突时**先改步骤本身**（步骤是主口径，负向只作 observed 证据），否则 agent 会内外矛盾；③ 每条负向对应一次实测失败，写完必须复跑该题；④ 负向只属于本题，跨题移植必须在目标题有实测。实测（bizagentbench，2026-11-03）：025 28/29→29/29、021 29/30→30/30、019 34/35→35/35、009 41/42→strict；007 的 `joint.fee_and_reserve` 被闭（剩 cargo/EUR 时效方差）。这些是 20 多亿 token 烧出来的教训——**比正面重述规则更省、更稳**。
- **Check before closing（收口检查）——2026-11-04 实测的第二个有效优化**：在节末追加一组**收口时必须满足的业务不变量**（不是 verifier check id）：例如「预付信用权利是否完整保留」「内部转账是否按银行实际金额抵销」「争议权利是否仍存续」「费用是否在 all-in 上限内」「付款/交付是否已达到实际 received/delivered」。写成业务检查项，每条对应一个业务不变量，可核可判；不写实例值/答案。与 Wrong turn 的分工：**Wrong turn 封错路，Check before closing 钉收口核验**。实测（bizagentbench，2026-11-04）：037 / 038 / 042 / 044 / 045 / 046 靠它翻 strict（6 题）；048 / 049 / 050 未 flip（多点/方差）。纪律：① 只给有实测收口失败的题加；② 每条必须对应业务不变量，不照抄 verifier 字段/check 名；③ 加完必须复跑该题；④ 与编号步骤冲突时先改步骤。这些和 Wrong turn 一样，是 20 多亿 token 换来的。
- **节的厚度**：L3 已检索化（`dlr_search_sop` 只取命中那一节）——**节变长不再有全局成本，只在该题命中时付费**。所以补事实时不必心疼字数。
- **Expected 一致性（不变量）**：`Expected` 里的每个值都必须落在**本节正文口径的答案集合内**（q27 反例为实勘案例，见 [birdmini README §四](../scenarios/birdminidev/README.zh.md)）。
- **可比口径**：裁定值写成 `> **Expected**：<值>`（多值用 `|` 分隔），判定/裁定都按它算；"真答案 = 空结果"的节**不写 Expected**，正文写清"空"的判据（判据认 `empty list / no data / 为空` 一类说法）。
- **准入**：**事后、按需**——运行暴露问题 → 归类 → 补节；不预写通用规则（n=1 不成为规则）。三档准入见 [02-concept.md §二](02-concept.zh.md)。
- **写完必须复跑**（2026-09-29 定）：节补完 → `tsm build sop` → **立刻跑该题对表**。节的生效时点晚于跑批时，归档里那一行还是补节前的结果，而它可能是被假阳性撑着的 ✅（两个迟到节案例 q1136/q1472 见 [birdmini README §四](../scenarios/birdminidev/README.zh.md)）。
- **范围限定（防跨题移植）**：节的告诫会被 agent 搬到同型的其他题（移植案例 q716 见 [birdmini README §四](../scenarios/birdminidev/README.zh.md)）。凡**可被推广的告诫**都要写明"它属于**本题**的口径"，并指出什么情形不适用（该节已补一句范围限定收口）。
- **交付**：`tsm build sop` 把源编译成 LanceDB 的 `sop` 索引（题面 → 节），由 `dlr_search_sop` 按题检索——**只取复述本题的那一节**（原 `sync_sop.sh` + `skills/sop` 整文件载入的传输方式已退役，2026-09-28）。真源仍只有这一份 `sop.md`。`Expected` 是判定侧元数据：构建期剥离，不随节正文交付给 agent。

## 三、`fixtures/` —— 对照真值

`fixtures/` 目前是 `birdminidev` 的回归快照；COB 的对照真值是上游 scorer 账本（`results/` + `DETAIL`，见 §四）。

| 文件 | 对照什么 |
|---|---|
| `dlr_vector_manifest.json` | YAML → 向量行（id / name / PAS 文本）逐字 |
| `py_semantic_query.json` | 语义召回的结构、顺序与 confidence |
| `py_consensus_search.json` | L2 检索的内容与分数 |
| `py_pe_mapping.json` | 第二跳全量映射（含 `database_url`），JSON 逐字节 |
| `py_execute_sql.json` | SQL 执行结果与拒绝口径 |

**2.0 定位 = 回归快照**：Python 线已删，这些不再是"跨实现 parity"，而是**改建模后的自证基线**——改了 YAML / consensus，跑 `src/verify/*` 看结果是否**符合预期地**变化；预期变化则一并更新快照。

## 四、`eval/` —— 考卷的两种形态（两场景并重）

- **形态 A：自建题库（birdminidev）**——`eval/questions.jsonl`，每题 `{question, expected, source}`（`source` = 口径来源，便于判错归因）；500 行 = **L3 节口径 74 处**（翻盘题的答案键）+ **gold 426 处**；生成器 `eval/build.mjs`（`node eval/build.mjs` 可复现，74/426 与评定分栏**逐项一致**）。
- **形态 B：外部基准适配（cloudopsbench）**——`eval/` 放的是适配器而非题库：`convert.mjs`（会话日志 → reference trace）· `run_eval.py`（复用上游 scorer）· `grade.sh`（一条命令判分）· `stats.mjs`（重建 STATS / DETAIL）。考卷本体是上游 754 例（`process-label` 全量），判分口径 = 上游 CA/FA/JRA + MC/EOC/ECR/EE，**没有人工翻盘口径**。场景清单以 `"grade": "eval/grade.sh"` 声明适配器，`tsm grade --run <轮次目录>` 按场景委托它（BIRD 仍走内置三层判据）。
- **结果**：bird **500/500**（✅ 426 + 🔁 74）；COB **覆盖 754/754 · JRA 744/754（98.67%）**（统一构建最终台账）（留档 190 个正式轮）。
- **考卷跟场景走、考试系统跟 dsh 走**（独立 bundle）——见 [eval.zh.md](eval.zh.md)。

## 五、评审：双读测试

每条语义条目入库前过**双读测试**（完整定义见 [02-concept.zh.md](02-concept.zh.md) §四）。

## 六、换场景 checklist

```bash
# 1) 指向新场景（或写进 .env 的 TSM_SCENARIO）
export TSM_SCENARIO="/abs/path/scenarios/<name>"

# 2) 构建三层（在仓库根起）
cd "TSM Core Service"
npx tsx src/build/buildLance.ts --all          # L1 向量（LE/PE/属性/PAS）
npx tsx src/build/buildConsensus.ts            # L2 向量（按 namespace）
npx tsx src/build/buildSop.ts                  # L3 索引（题面 → 节）
npx tsx src/graph/loadNeo4j.ts --all --wipe    # 图（⚠ 先停 MCP server：清库重建；state profile 部署（COB）用内存图、不装 Neo4j）
cd ..

# 3) 考卷（可选：从三层源生成）
node scenarios/<name>/eval/build.mjs

# 4) 自检
cd "TSM Core Service" && npx tsx src/verify/precheck.ts
```

> **state profile（统一模板的 state PE）场景**：一系统一份 yaml；构建 `buildLance` / `buildConsensus` / `buildSop` 即可，**跳过 `loadNeo4j`**（COB 部署走内存图、不装 Neo4j；图模型与 table 场景同一套）；单例验证走 `dsh_cob/run_one.sh <system> <category> <case_id>`，判分走 `scenarios/cloudopsbench/eval/grade.sh` + `stats.mjs`（见 [run.zh.md](run.zh.md) §2.1）。

## 七、换场景时不动的三样

| 不动的东西 | 为什么 |
|---|---|
| 认知层 `skills/paradigm`（TSM + DLR 范式认知） | **与场景无关**——这正是它单独存在的原因 |
| L3 工具名 `dlr_search_sop` | 固定名：换的是索引内容（`tsm build sop` 从场景源编译），不是模型层的选择 |
| MCP 工具面（冻结：table/mixed profile——`dlr` 7 个 / `dlr-v2` 8 个（含 `get_pas_relation`，L1/L2/L3 语义 + `get_full_data_info` 下探 + `execute_sql` 取数）；state profile 3 个（`state_model_query` + L2/L3）） | 契约冻结（见 [roadmap.zh.md](roadmap.zh.md) §一） |

## 相关

- 概念与准入判据：[02-concept.zh.md](02-concept.zh.md)｜DLR 建模规范：[03-design.zh.md](03-design.zh.md)
- 评测（考卷 + 考试系统）：[eval.zh.md](eval.zh.md)｜运行与排障：[run.zh.md](run.zh.md)
