# 设计：DLR —— 原创的 foundation 实现

> **定位**：四篇叙事的 **③ 实现**。① [背景与主张](01-background.zh.md) 引出"语义建模以数据源为基础"；② [概念](02-concept.zh.md) 给出 TSM 三级框架；**本文是数据源级的三层载体设计**：L1 设计（LE / PE、ARCS / PAS 及其源形态）+ L2 与 L3 的载体形态（§9）。
> **读者**：接手建模的人或 agent。读完应当能独立为一个新源写出合规的 L1 yaml，并知道哪里最容易错。
> 英文版：[03-design.md](03-design.md) ｜ 索引：[README.zh.md](README.zh.md)

## 0. 一套面向数据源的设计

> **DLR = 以可指认的业务对象（LE）为锚组织源；源形态决定 LE 暴露哪种面；按锚读取，用 PAS 路由。**

源可以是关系表、状态快照，或一个暴露业务动作的系统。三种情况的**设计相同**——LE 是语义锚，变的只是**对象暴露的面**：

| 源形态 | 面 | 面承载什么 | 形态 |
|---|---|---|---|
| 记录 | **PE**——物理表的视图 / 投影 | 锚 A（连接/过滤键）、行空间 R（逐行或 `unwind`）、选中列 C、语义 S | `dlr-v2`（table PE；v1 `dlr` 为旧模板） |
| 状态空间 | **观测面**（state PE） | 锚 = 对象名；读法模板（如 `GetResources(pods, label_selector=app=<service>)`）；首轮全量只为找锚 | `dlr-v2`（state PE；旧 `dlr-state` 为读别名） |
| 动作 / API | **能力契约**（挂 LE） | anchor（调用方的业务键）、guard（效果 + 前置 + 审批）、source（约束文档） | `dlr-v2`（table PE）+ capability 块（§1.7.2） |

记录形态是经典投影；其中一个亮点：LE 可以由**一组行**实现（多槽位 FK 用 `unwind` 展开），不只是列子集——映射是**集合定义**，不是宽表裁剪。状态形态把同一套"锚 + 读法"用到非关系快照上（§1.7.1）。动作形态把源能**做什么**挂上来，文档是约束层（§1.7.2）。

```
物理表 ──(ARCS 投影)──▶ PE ──(LE 1:N 容器)──▶ LE ──(PAS)──▶ 另一个 LE
状态面 ──(读法模板)──▶ LE          能力 ──(anchor/guard)──▶ LE
```

对 ① 背景篇的两条直接回答：

- **概念与落地解耦（LE ↔ 面）→ 数据成熟度无关**：同一个 LE 的落地可以是一张 Excel、一个 3NF 系统表、一张维度建模平台表、一份状态快照或一个 API——企业**不必先升级平台**；升级换代**只动面**，LE / L2 / L3 一字不改。
- **correction 权（边界收窄，2026-09-24）**：描述层可指出 schema 的历史失真（"此表名为 X 实为 Y，按 Z 理解"）——**不擅动 schema**，但**不做语义丰富度补充**（公平性，见 [04-application.zh.md](04-application.zh.md) §二）：描述一律回归**数据集原生**，数据集自身的缺陷**不在 L1 修**，交 L3 承载并标注类型。correction 仅限**消除歧义所必需**的最小措辞（如两张表的同名 `Date` 编码不同，必须分开说明）。

**L1 设计本身是一条两级消歧链**：源有歧义（碎表 / 宽表 / 同名异义列 / 多槽位 FK；或观测面读法不清；或动作的键与效果不清）→ **面**消歧（R 行空间、C 列选择、A 锚、S 语义；读法模板；anchor+guard）→ 面仍有歧义（属于哪个业务对象、哪个 public 面可寻址）→ **LE** 用可指认的对象 + public 面 + PAS 消歧。L1 之上的两层（L2 `consensus`、L3 `sop`）是另外两个载体——形态见 §9，概念见 [02-concept.zh.md](02-concept.zh.md)。

## 1. 设计模型：三层实体、两个机制、一个标记位

> 2026-09-12 与作者对齐后定稿。**这是 DLR 的语义本体，一切规则从这里推导。**

### 1.1 三层

| 层 | 是什么 | 数据上是否存在 |
|---|---|---|
| **物理表** | 数据源原样（列 / 行 / FK） | ✅ 存在 |
| **PE**（PhysicalEntity） | 物理表在**当前业务语境下的视图**：ARCS 圈定行(R)、选列(C)、定锚(A)、注语义(S) | ❌ 视图，不物化 |
| **LE**（LogicalEntity） | **业务实体**（有独立生命周期），由若干 PE 构成 | ❌ 逻辑对象，不物化 |

**LE 不物化是关键**：LE 没有"实例"，它的身份由**锚定键动态构成**——所有数量关系以**锚定键的取值**为单位。

### 1.2 两个机制

| 机制 | 连接 | 连接的是 | 携带 |
|---|---|---|---|
| **ARCS** | PE ↔ **物理表** | 视图的**投影定义** | A 锚定 / **R 行空间**（行过滤，或多槽位展开的行化——见 §1.2.1）/ C 列选择 / S 语义补注 |
| **PAS** | LE ↔ LE | **public 属性级**的业务关联 | P 谓词（方向+动词+基数）/ A 寻址坐标 / S 语义补注 |

**ARCS 的名字取自投影的四个直观要素**：**A**nchor（锚定——连哪一行/哪个键）· **R**ow space（行空间——取哪些行）· **C**olumns（列选择——暴露哪些列）· **S**emantics（语义补注——业务上是什么意思）；四者合起来就是一个视图的完整定义。

> ⚠️ **最常见的误解**：ARCS 连的是 **PE ↔ 物理表**（投影定义），**不是** PE ↔ LE。LE 与 PE 是 1:N **容器**关系（yaml 的嵌套结构），不是 ARCS。

> **A 锚 = 取数时的 WHERE 键（剪枝作用，2026-10-10 明写）**：模型给出锚，agent 沿它取**该锚的少量行（薄切片）**而不是整表——上下文因此小、注意力因此集中。对 dlr 是 JOIN/过滤键；对 dlr-state 是对象名（`app=<服务>` 等，见 §1.7）——每个面随锚连**读法模板**一起给出，agent 拿来即用、不试错。唯一合法的"全量"是首轮扫描（找锚），其后一切按锚收窄。

#### 1.2.1 R 是**行空间定义**，不只是行过滤

PE 是**视图，不物化**——所以视图的行空间可以在模型里定义，而不必先有物理视图。`R = unwind` 处理**多槽位 FK**（一表 N 列同指另一张表，PAS 单坐标表达不了）：

```yaml
R: { kind: unwind, pattern: '{side}_player_{slot}', side: [home, away],
     slot: ['1','2','3','4','5','6','7','8','9','10','11'],
     value_as: player_id, key: [id, side, slot] }
```

- **服务侧**：`get_pe_mapping` 对 unwind PE 返回**现生成的行展开 SQL**（校验物理列后展开为 UNION ALL，`missing` 非空即规格写错），agent 可直接 `execute_sql`；
- **首个用例与探针题**：football `Match` 的 22 个首发槽位 → `Appearance` LE（含 agent 实测轨迹与成本）见 [scenarios/birdminidev/README.zh.md](../scenarios/birdminidev/README.zh.md) §三「行级 PE」；
- **边界**：数据集未说明语义的列（该表的 `X`/`Y` 槽位变体）**不建模**——行级建模是"把已有列讲成关系"，不是发明语义。

- `ARCS.A.cardinality` 一律**从 LE 视角**写：`1:1`（每个锚定值 ↔ 本表 1 行 = 身份/属性面）或 `1:N`（↔ 本表 N 行 = 明细/事件面）。**不存在 `N:1` 写法。**
- `ARCS.C` 的**值**是物理列，**键**是 `{LE}.{public 属性名}`——视图说业务话，列名取自 LE 面。

### 1.3 一个标记位：public

**public 不是实体，是 PE 属性上的可见性标记**：标了的 → 投影成 **LE 的 public 面**（进 LE 向量、供召回），**同时**是 `PAS.A` 的指认对象；未标的 → 仍在下钻 PE 时可见（属视图列，只是不进 LE 面）。同一业务属性在多张 PE 上物化 → 投影时**去重为一条**。

> **PE 块 = 视图列**（2026-09-28 定）：PE 的 `attributes` 只列**该业务对象语义上应有的列**（视图）；`get_pe_mapping` 就按此返回。物理表里其余列不在语义面承诺内——agent 需要时走 `get_full_data_info` 下探，并在答案里**固定反馈建模缺口**（下探 → 反馈 → 建模维护的闭环，不做硬拦截）。

### 1.4 三档数量关系（agent 的行数推理）

两侧 PE 相连的结果行数 = cardinality 相乘：

| 组合 | 语义 |
|---|---|
| `1:1 ⋈ 1:1` | 属性 × 属性 |
| `1:1 ⋈ 1:N` | 实体 ⋈ 明细 —— 正常 |
| **`1:N ⋈ 1:N`** | **M×N**：每个锚定值内部两两配对——"按实体汇总再比较"必须先各自聚合回锚定粒度 |

### 1.5 闭环：跨 LE 的关联一定能走通

`PAS` 连接的是两个 LE 的 **public 属性**（不是 PE，也不是物理列）：源 PE →（持有的 public 属性）…LE 内串联… → PAS 坐标属性 → 目标 LE 坐标属性 →（串联）→ 目标 PE。

- `PAS.A` 命名的坐标**落在两侧之一**（多数在目标侧，或落在**桥梁 PE** 上），**不要求在源侧存在**；
- **桥梁 PE** = 同时参与两侧拼接的 PE（如 `hero_power` 持 `hero_id` + `power_id`），必然挂在某个 LE 下；
- 模型只声明「关联存在 + 起点坐标」，**路径由 agent 找**——模型给**导航语义**，不是执行计划。

### 1.6 建模义务（可查）

1. 每个 public 属性**至少被该 LE 下某个 PE 持有**（否则空挂 → 闭环断）；
2. `PAS.A` 必须落在两侧之一的 public 面**名字**上；
3. **桥梁 PE 的两侧键要在可见面上**（private 也能走通，但要多绕步）。

### 1.7 统一模板 `dlr-v2` 的两类 PE：table PE 与 state PE

同一套原则落在不同数据源上，由**同一个 schema**（`mapping_type: dlr-v2`；旧 `dlr-state` 为其 state profile 的读别名）承载两类 PE——**table PE**（`physical_table_id`）与 **state PE**（`resource`）。场景形态（profile：table / state / mixed）由 PE 类推出、决定工具面，不再是另一套模板。v1 `dlr` 为历史模板（现无场景使用）。

| | **table PE**（数据库，如 BIRD / DAB） | **state PE**（状态空间 / 业务世界，如 COB / Biz / K8s 快照） |
|---|---|---|
| 数据源 | 表 / 列 / 行（SQL / Mongo …） | 资源种类 / 可读字段 / 确定性快照（或业务工具面） |
| 承载单位 | 一数据集/库一份 yaml | 一**系统/单元**一份 yaml（如 boutique / trainticket 各一份） |
| PE 的"物理表" | `physical_table_id`（db.table） | `resource`（deployments / pods / logs / endpoints …） |
| PE 的属性 | 物理列（C / attributes）→ PA（binding: column / field / derived） | 面内**字段**（attributes）→ PA（binding: observation） |
| public 语义（统一） | 显式 `public: true` → 进 LE 公开面（LA）/ 召回 / `arcs_c` | 同左（未标 = PE 可见、不上 LE 面） |
| 锚 `A` | 逻辑键（JOIN / 过滤键） | **对象名**（`app=<服务>` / `node_name` / `namespace`） |
| LE 例 | Account / Loan / Player | 具体服务 / 节点 / 命名空间；业务世界对象（Case / Request …）——**可指认的对象** |
| LE 的内部形态 | 业务实体（通常一张主表 + 附属 PE） | 服务可分**业务 / 载体 / 观测**三件（`<svc>` / `<svc>-deploy` / `<svc>-obs`）；节点、命名空间为一等对象 |

两类 PE 共享全部词汇、图模型与纪律：LE/PE 双侧、ARCS/PAS、A 锚（= 取数 WHERE 键，§1.2）、LA/PA 投影、schema 级边界、例名与描述纪律；构建同走一套（向量四类行 `logical_entity` / `entity` / `attribute` / `pas_relation`；图 LE/LA/PE/PA/PAS）。参考应用：`scenarios/birdminidev/`（table PE，11 库）、`scenarios/dataagentbench/`（table PE，多库多表）、`scenarios/cloudopsbench/`（state PE，两系统两份）、`scenarios/bizagentbench/`（state PE + capabilities，三份）。

#### 1.7.1 state PE 的实证形态（Cloud-OpsBench，v3）

`scenarios/cloudopsbench/` 把上表落成两系统两份文件（boutique / trainticket），共 **169 LE / 355 PE / 233 PAS**（boutique 38/90/37；trainticket 131/265/196）：

- **LE = 具体对象**：53 个服务 + 节点 + 命名空间。服务按「可指认 ∧ 面群同锚 ∧ 母 LE 不空」拆三件——业务对象 `<svc>`、部署载体 `<svc>-deploy`、观测集合 `<svc>-obs`；不设抽象 kind。
- **PE = 观测面 + 读法模板**：deployment / pods / service_endpoints / telemetry / logs / code，以及节点面、命名空间面；每个面在 `S` 里带锚定读法（如 `GetResources(pods, label_selector=app=<服务>)`）。面字段进 `attributes`（PA，binding: observation），显式 `public: true` 的升入 LE 公开面（LA）；`state_model_query` 的 surfaces 回全部面字段（带 public 标志），read 模板从数据取（`S` 的 `read:` 模板）。
- **A 锚 = 剪枝谓词**：服务用应用标签 `app=<服务>`，节点用 `node_name`，命名空间用 `namespace`；首轮全量只用于找锚，其后一切按锚收窄。
- **PAS = 调用图 + 载体/信号边**：调用边逐条取自快照的 `GetServiceDependencies`；**放置（pod → node）与作用域（namespace）刻意不建边**——它们是逐 case 变化的实例事实。节点 / 命名空间仍是一等对象：靠「按名 / 按槽词 / 按落位措辞 / 按症状指路」四条路可达，不需要专用工具，也不逐 deployment 补描述（X×N 重复）。
- **边界**：实例（pod 名 / IP / 状态值 / 日志正文）一律不入模型；可观测资源种类闭包 = 21 类（全 754 快照验过无新增）。

建模记录与四条可达性实测：[scenarios/cloudopsbench/modeling-plan.zh.md](../scenarios/cloudopsbench/modeling-plan.zh.md) §2.5。

#### 1.7.2 动作面：LE 上的能力（有动作的数据源）

数据源不总是“读表”：业务系统在同一批对象上还暴露**动作**（pay / pledge / release / claim / settle）。`dlr` 形态把动作建模为**挂在 LE 上的能力（capabilities）**——不是额外的 LE，也不是第三种 mapping type。记录源与动作源共用一套模型；纯记录源不带 capability 块。

能力是一份**动作契约**，用业务语言写：

| 字段 | 含义 |
|---|---|
| `name` | 业务动作名（数据集自己的词汇，如 `propose_dated_collateral`） |
| `kind` | `read`（查询）或 `write`（改状态） |
| `anchor.param` | 调用方传入的键——**LE public 面的名字**（`case_id` / `record_id` / `portfolio_id`），绝不是物理列或内部临时 id |
| `guard` | 动作改什么、前置条件是什么：允许的子动作、检查哪些实际记录（资格/覆盖/现金/时点）、明确写“本地合法 ≠ 业务目标达成”，以及审批/执行要求 |
| `source` | 约束该动作的数据集文档（文档是约束层；能力引用它，agent 去读它） |

```yaml
capabilities:
- name: propose_dated_collateral
  kind: write
  anchor: {param: case_id, role: primary}
  guard: 'actions: repay / pledge / release / pay_bill; checks actual records for eligibility, coverage, cash and timing; local legality does not prove the commercial objective; portal approval and execute_request required'
  source: DIVERSE-dated_collateral
```

纪律：

- **建业务动作，不建 HTTP endpoint**：接口的线上细节留在数据集文档里；L1 只承载业务契约（做什么、用什么键、查什么、要什么审批）。
- **L1 是翻译层**：业务用户知道字段和检查方式，不知道哪个接口返回、在哪张表——这正是 L1 承载的映射（public 面写业务名，IT 标识只出现在 physical 映射里）。
- **结构化 / API / 文档是谱系不是硬分界**：同一业务事实可能同时落在表、接口与文档上；各自建模为 LE 的面，把动作挂到 LE。不要假设业务用户与模型之间存在语义 gap——金融领域里业务用户往往是最好的读者。
- **没有孤儿能力**：每个能力锚在 LE 的 public 键上；每个 write 能力的 guard 写清效果与审批要求。

as-built：`scenarios/bizagentbench/` 用这个方式建模了数据集 601 条能力（`typed_services.yaml` + `psp.yaml`）。

## 2. yaml 逐字段规范

文件位置：`scenarios/<场景>/sources/configs/DLR/{db}.yaml`（一库一份；范式内各库合并进同一套存储）。

```yaml
mapping_type: dlr
version: '2.0'
scenario_name: dlr_card_games
description: ...
databases:
  card_games: sqlite:///MINIDEV_sqlite/dev_databases/card_games/card_games.sqlite

logical_entities:
- logical_entity_id: LOGICAL.Card       # 不带库前缀，必须全局唯一
  biz_name: Card
  description: Individual card entity with attributes, printings, and game mechanics
  physical_entities:
  - physical_entity_id: PHYSICAL.Card   # 同样全局唯一
    physical_table_name: cards
    physical_table_id: card_games.cards
    A: {cardinality: '1:1', key: uuid}  # 锚定：基数（LE 视角）+ 锚定键（LE 属性名）
    R: null                             # 行空间：null=行对行；unwind=多槽位展开（§1.2.1）
    S: Card attributes                  # 语义补注 → 落 PE 的 description
    attributes:
    - column: card_games.cards.uuid     # 物理列全 id（db.table.col，不带引号）
      biz_name: CardID                  # 业务名（进索引 name 位）
      description: ...                  # 文本（进索引 description 位）
      public: true                      # ← 透传到 LE 面

pas_relations:
- relation_id: LOGICAL.CardSet_TO_LOGICAL.Card   # 端点由 "LOGICAL.A_TO_LOGICAL.B" 拆分
  relation_name: Contains
  P:
    forward:  {verb: contains,  cardinality: 1:N}
    reverse:  {verb: belongs to, cardinality: '1:1'}
  A: SetID                              # 寻址坐标（落在两侧之一的 public 面名字上）
  S: 1 set contains N cards
```

**行级 PE（`R = unwind`）的写法**——多槽位 FK（一表 N 列同指一张表）靠 `R` 定义行空间；`slot` 是**字面枚举**（没有 range 语法）：

```yaml
- logical_entity_id: LOGICAL.Appearance
  biz_name: Appearance
  physical_entities:
  - physical_entity_id: PHYSICAL.Appearance
    physical_table_name: Match                 # 一张物理表可以兼作多个 PE 的底（一表多 PE）
    physical_table_id: european_football_2.Match
    A: {cardinality: '1:N', key: MatchID}      # 一个 match → N 条出场行（LE 视角）
    R:
      kind: unwind
      pattern: '{side}_player_{slot}'          # 列名文法：{side}/{slot} 代入后必须是真实物理列
      side: [home, away]
      slot: ['1','2','3','4','5','6','7','8','9','10','11']
      value_as: player_id                      # 槽位列的「值」→ 派生列，成为 PAS 的单坐标
      key: [id, side, slot]                    # 派生行的身份（物理键 + 派生列名）
    attributes:
    - column: european_football_2.Match.id
      biz_name: MatchID
      public: true
    - column: european_football_2.Match.player_id
      biz_name: player_id
      public: true
      derived: true                            # 派生列：物理表里没有对应列
    - column: european_football_2.Match.side
      biz_name: side
      public: true
      derived: true
    - column: european_football_2.Match.slot
      biz_name: slot
      public: true
      derived: true
```

- 展开 = `pattern × side × slot` 与物理列求交（对不上即 `missing`，规格写错会显式报出）；空槽（NULL）不产生行；
- `value_as` 把 N 列的值收成**一个派生列**——"22 列同指 Player"因此变成一条普通的单坐标 FK，PAS 文法不用扩；
- 派生列标 `derived: true`（无物理列，`data_type = null`）；`R` 只定义行空间，**不改物理层、不物化**；
- 首个用例与探针题见 [scenarios/birdminidev/README.zh.md](../scenarios/birdminidev/README.zh.md) §三「行级 PE」。

有动作的数据源在 LE 上再加一块 **capability**（§1.7.2）；纯记录源不写：

```yaml
capabilities:
- name: propose_dated_collateral        # 业务动作（数据集词汇）
  kind: write                           # read | write
  anchor: {param: case_id, role: primary}   # 调用方传入的键——LE public 面名字
  guard: 'actions: repay / pledge / release / pay_bill; checks actual records for eligibility, coverage, cash and timing; local legality does not prove the commercial objective; portal approval and execute_request required'
  source: DIVERSE-dated_collateral     # 约束该动作的数据集文档
```

### 字段陷阱

| 字段 | 规则 | 踩过的坑 |
|---|---|---|
| `logical_entity_id` / `physical_entity_id` | **不带库前缀、全局唯一**（名字本身唯一时）；不同单元确有**同名对象**（如两个集群各有 `worker-01`）→ 用**单元限定**（`LOGICAL.<system>.<name>`），否则 | 跨库重名会被**静默合并**——2.0 载入器按 id `MERGE`，**没有冲突拦截**（Python 线曾有 `BuildConflictError`）→ 只能靠建模自检（§7） |
| `column` | 物理列**全 id**，**不加引号** | 早期写成 `frpm."Academic Year"` → id 与 ER 不同构、data_type 查表失配。含空格/括号的列写 SQL 时自行加引号 |
| `A.cardinality` | 从 **LE 视角**写，只有 `1:1` / `1:N` | `N:1` 是 PE 视角的误记（2026-10-10 全库归一完毕；描述文本里也不要写 `N:1`，写"many rows per …"） |
| `A.key` | 是 **LE 属性名**（public 面的名字），不是物理列名 | 写物理列名 → agent 拿不到 JOIN 落脚点 |
| `P.*.cardinality` | PAS 的基数，与 ARCS 的 cardinality 不是一回事 | 混用会误导 agent 的行数判断 |
| `description`（文件头，top-level） | 写**业务语义**（这个库是什么领域、有哪些业务对象）——**不写建模元说明**（"N PE 归 M LE"这类归场景 README） | 案例说明见 `scenarios/<名>/README.md` |
| `description`（LE） | 必须**丰富**（关键字段名 + 业务语义 + 例名），**英文** | 3 词描述在向量空间会被其他库压过 → 走错库 |
| `description`（PE 属性） | public 列 = **业务语义**；非 public 列 = 数据集描述原文 | — |
| `capabilities[].anchor.param` | 必须是 **LE public 面名字**（`case_id` / `record_id` / `portfolio_id`） | 绑到物理列或内部临时 id → agent 没有合法入口 |
| `capabilities[].guard` | 用业务语言写**效果 + 前置条件 + 审批**；适用处写“本地合法 ≠ 目标达成” | 只写“写记录”的 guard 会纵容未审批/错目标执行 |
| `capabilities[].source` | **真实数据集文档 id**；文档是约束层 | 编造或缺失 source 会让动作变成传说 |

> **写入纪律（与"不越级"并列）**：L1 只写**业务语义**——不写题面口径（§4），也不写**建模元说明**（本文是规范；"这个库怎么抽象的"归场景 README：`scenarios/<名>/README.md`）。

## 3. 建模规则（按顺序决策）

### 3.0 第一原则：LE 必须是**可指认**的业务对象（通常有生命周期）

**LE 代表业务/运维人员能『指认』的具体对象**——说出名字就知道在说谁（一个账户、一个球员、一个服务、一个节点）。**抽象类别词不构成 LE**："一个 Service"指不到任何东西，那等于没建模。判据（可叠加）：

1. **可指认**（名字是对象名，不是类别名）；
2. 通常有独立生命周期（创建→存续→终结）与独立业务身份。

| 问题 | 例子 | 判定 |
|---|---|---|
| 有业务生命周期？有独立身份？ | Loan（批准→结清）、Transaction（逐笔发生）、Account（开户→销户） | **→ LE** |
| 纯连接表？无业务意义？ | disp（account_id + client_id，无独立生命） | **→ PE** |
| 维表 / 查找表？1:1 查属性？ | colour、gender、district | **→ PE** |
| K8s 里可指认的对象？ | `frontend` 服务、`worker-01` 节点、`boutique` 命名空间 | **→ LE**（state PE 场景） |
| 抽象类别词？ | "一个 Service"、"某种 Pod" | **→ 不是 LE** |

**反例**：`LOGICAL.AccountRelation`（disp 表）只是连接表，应下沉为 Account 的 PE。**正例**：Loan / Transaction 虽然物理 FK 指向 Account（N:1），但各有独立生命周期，保留为 LE。

### 3.1 物理表 → PE 还是独立 LE？

- **规则 1：纯关联/维度表（无业务生命周期）→ ARCS，PE 直挂主 LE。** 这是 DLR"**碎表集中**"的核心优势——物理碎片对 agent 透明。
- **规则 2：有业务生命周期的对象 → 独立 LE + PAS**（特征：主表被 junction 表**引用**）。

### 3.2 其余规则速查

- **规则 3：`PAS.A` 落在两侧之一的 public 面名字上**（不是实体名、不是物理列名，也不要求必须在源侧）。
- **规则 4：业务核心度量（金额/状态/日期/数量）→ public**。不升也能对，但要多花 2-3 步——**public/private 影响效率（步数 × token），不影响正确性**。
- **规则 10：WHERE / GROUP BY / JOIN 高频列 → public**（效率理由同规则 4）。
- **规则 5：纯关联表下沉为 PE 时，其连接键必须升为所属 LE 的 public**（否则 PAS 锚定键在源端断头）。
- **规则 6：A_anchor 必须锚到有逻辑意义的 FK**（纯 junction FK 不配做主锚）。
- **规则 7：独立业务概念 = 独立 LE**——即使物理上 FK 挂在别的表下，也不为物理结构所限。
- **规则 8：LE description 质量 = 语义路由质量**——召回**只在 LE 面收口**，LE description 是路由正确性的**唯一信号**。
- **规则 9：同名异义列必须各自 disambiguate**（如三个 `number` 各有含义）。
- **规则 11：LE description 用英文写**，例名要列全（例名只藏在 private description 里 = 该词零命中）。

### 3.3 结构谱系：不是越复杂越好

**DLR 的核心不是"多拆 LE 用 PAS 连接"，而是用最简结构编码 JOIN 语义。**

| 极端 | 结构 | 本质 | agent 负担 |
|---|---|---|---|
| 每表一个 LE + PAS 互连 | 变种 ER | 逐实体发现 → 逐关系导航 | 最高 |
| 所有表压入一个 LE + ARCS | 变种 RDF | 一次看全，直接选列 | 最低 |
| **DLR 最优解** | **1 LE = 有生命周期的概念 + 附属 PE 经 ARCS 共享锚定键** | — | — |

**thrombosis 案例**：3 张表曾拆 3 个 LE + 2 条 PAS（Lab/Exam 无独立生命周期）；改为 **1 个 LE（Patient）+ 3 个 PE 共享 `PatientID` 锚定键、0 条 PAS** 后，agent 在单个 LE 上下文里就能发现所有列（ARCS 隐式编码了 `JOIN ON ID`），token 大幅下降。**教训**：ARCS 的价值是**结构化 JOIN 语义**；"碎表集中"时最明显。

## 4. 设计教训（实战案例）

| 案例 | 问题 | 修复 | 效果 |
|---|---|---|---|
| superhero | 旧模型 5 个 LE（含虚构 `HeroDimension`），PAS 锚定键在源端断头 | 拆掉虚构 LE，维度 PE 直挂 Superhero；`hero_power` 拆为独立 LE | token **-35%**，召回 6 次 → 1 次 |
| financial | 纯 junction 的 `AccountRelation` 占了 LE；核心度量藏在 private | disp 下沉为 PE；核心度量升 public | token **-40%** |
| student_club | `Expense` 的锚是 `link_to_budget`（无业务意义）；Member 描述仅 3 词 | Expense 升独立 LE、换锚；补 PAS；描述丰富化 | 389K/25 步 → **34K/4 步** |
| toxicology | `atom.element`、`bond_type` 等全 private，Bond→Atom 无 PAS | 四列升 public；补 PAS；描述英文+字段名 | token **-60%** |
| debit_card | `Consumption` 的 public 面缺"消费金额"；`Amount` 与 "amount spent" 冲突 | 新增 `Spending` public；`Amount` 改为"加油量(升)" | token **-33%** |
| cloudopsbench（v1 → v3） | 抽象 kind 建模，对象 / 面分不开 | 改为**具体对象 LE**（业务 / 载体 / 观测三件）+ 观测面 PE + 锚定读法 + 调用图 PAS | 双路并行召回；全量覆盖 754/754、JRA 744/754（98.67%）（统一构建最终台账） |
| cloudopsbench（无边对象） | 放置 / 作用域逐 case 变化，建 schema 边会把实例事实写进模型 | **刻意不建边**；节点 / 命名空间靠既有工具四路可达，不新增专用工具、不逐 deployment 补描述 | 四条可达性实测全通；避免 X×N 重复 |

（数字来自历史对照；此处作为**设计规则有效性的证据**保留。）

## 5. DLR 如何被消费：图 + 向量

> **图后端可换**：默认目标是**进程内内存图**（YAML→内存，零依赖零锁），**Neo4j 作为兼容样例**（配 `NEO4J_URI` 即启用）；企业按同一读取接口自建连接器。见 [roadmap.zh.md](roadmap.zh.md) §一/§四。

### 5.1 图（Neo4j 兼容样例）

| 节点 | 属性 | 关系 |
|---|---|---|
| `LogicalEntity` | id / name / description / db | `HAS_LOGICAL_ATTRIBUTE{ord}` → `LogicalAttribute` |
| `LogicalAttribute` | id / name / description / ord | —— |
| `PhysicalEntity` | id / name / description / table_id / db / **arcs_a / arcs_r / arcs_c / arcs_s** | `INHERITS{ord}` → `LogicalEntity`；`HAS_PHYSICAL_ATTRIBUTE{ord}` → `PhysicalAttribute` |
| `PhysicalAttribute` | id / name / description / column_id / data_type / db / ord | —— |
| —— | —— | `PAS_RELATED_TO`：`LogicalEntity → LogicalEntity`（含动词 / 基数 / 关联属性 / 说明） |

`arcs_c`（C 列选择）由构建器从 public 属性**重建**——它是"逻辑属性 → 物理列"的翻译表，写 SQL 前必须下钻取到（第二跳）。

### 5.2 向量（LanceDB）——文本模板

| 行类型 | 文本模板 | 参与召回？ |
|---|---|---|
| LE | `{biz_name} {description} {public 属性: name + description 逐条}` | ✅ **只有 LE 进召回** |
| PE | `{table_name} {S}` | 归并用 |
| 属性 | `{biz_name} {description}` | 归并用 |
| PAS | `1个{from}{verb}{cardinality}个{to}；1个{to}{verb}{cardinality}个{from}；{from}和{to}通过{A}关联` | 归并用 |

**召回只在 LE 面收口**（"先收口后截断"）——这决定了两条设计纪律：LE description 必须丰富（规则 8）、例名必须写进 LE 可见面（规则 11）。

**向量召回是近似的，不是权威查找**：场景一复杂（多库 / 多系统 / 同名多义），L1 的 LE 召回与 L2 的条目召回都可能把**目标条目**和**检索条目**错位——返回邻库、邻系统或形似条目。因此：

- L1/L2 的命中一律当**候选**，不当事实；必须回到本题的实际记录（L1 的面/锚、L2 的术语映射）核对。
- **L3 有 exact 节时，L3 是唯一固定优先级**，用它的题级口径裁决候选；无 exact 时，L1/L2 **双路并行 ReAct**、交叉验证、由案例证据决定，不预设 L1/L2 谁先。
- 召回错位是设计前提，不是异常：建模侧能提高 description 的信号质量（规则 8/11），运行态侧只能由 agent 交叉确认——这就是 agent 运行态设定要与三层配套的原因（见 [02-concept.zh.md](02-concept.zh.md)「Agent 运行态设定」）。

### 5.3 工具面（table / mixed profile：dlr 7 · dlr-v2 8 个；state profile 3 个）

`dlr_semantic_query`（LE 召回）→ `get_pe_mapping`（第二跳：表名/**视图列**/ARCS/`database_url`）/ `get_le_attrs`；`dlr_search_consensus`（L2）；`dlr_search_sop`（**L3**：按题检索的 SOP 索引，只取复述本题的那一节）；`execute_sql`（取数：**子进程执行 + 20s 硬超时**，超时中止并让 agent 改写——防病态 SQL 钉死单线程服务）；`get_full_data_info`（**下探**：视图外的物理列，用后须在答案反馈建模缺口）。

## 6. 新库接入作业流程（2.0）

> 目标：把一个新库接进 DLR，产出合规 yaml 并通过构建校验。

1. **读物理层**：`PRAGMA table_info` / `foreign_key_list` 摸清表、列、真实 FK。**物理真相优先**于任何现成清单。
2. **划 LE**：对每张表问第一原则（§3.0）；先画「表 → 归属」草图再动手。
3. **定 PE 与 ARCS**：`A.key` 选有逻辑意义的 FK；共享锚定键的多个 PE 挂同一个 LE（碎表集中）。
4. **定视图列与 public**：PE 块 = **视图列**（该业务对象语义上应有的列；登记/派生/重复噪声列不入）——`get_pe_mapping` 按此返回；核心度量 / 高频过滤列 `public: true`（进 LE 面）。
5. **写 PAS**：只在跨 LE 时写；`A` 落在两侧之一；`P` 两侧动词与基数都写。
6. **构建与自检**：

```bash
cd "TSM Core Service"
npx tsx src/build/buildLance.ts --all         # 向量表（LE/PE/属性/PAS 四类行）
npx tsx src/graph/loadNeo4j.ts --all --wipe   # 图（⚠ --wipe = 清库重建：先停 MCP server）
npx tsx src/verify/precheck.ts                # 工具面可用
```

7. **跑题验证**：走 dsh 单题（`run_one.sh`），看召回是否落在正确的 LE 上。

> **state profile（统一模板的 state PE，如 COB）的接入差异**：一系统一份 yaml（如 boutique / trainticket）；构建同命令（向量四类行 `logical_entity`/`entity`/`attribute`/`pas_relation`）；L1 由 `state_model_query` 读取统一索引；图由 `buildBatch` 统一构建（COB 部署走内存图、不装 Neo4j；与 table 场景同一套 LE/LA/PE/PA/PAS）。参考 [cloudopsbench README](../scenarios/cloudopsbench/README.zh.md) §四。

## 7. 自检清单（自 §3.2 规则派生，按走序逐条过）

```
[ ] LE 有业务对象生命周期吗？（纯 junction 下沉为 PE）
[ ] FK 在主表上（→ ARCS）还是被引用（→ PAS）？
[ ] PAS.A 落在两侧之一的 public 面名字上了吗？
[ ] junction PE 的连接键升为所属 LE 的 public 了吗？
[ ] 业务核心度量列（金额/状态/日期/数量）在 public 面上可找到吗？
[ ] 所有属性都有 description 吗？魔鬼数字列是否声明了语义？
[ ] 同名异义的列都被 disambiguate 了吗？
[ ] WHERE / GROUP BY / JOIN 高频列都是 public 吗？
[ ] PE 块只含视图列吗（登记 / 派生 / 重复噪声列都移出了吗）？
[ ] 近邻混选列（同名族：`(K-12)` vs `(Ages 5-17)`、`Charter` vs `CharterNum`…）是否只保留语义明确的那一个？
[ ] PE 的 A_anchor 有逻辑意义吗？
[ ] 有没有独立业务概念被埋在某 LE 下？
[ ] LE description 够丰富吗？（≥ 关键字段名 + 业务语义；3-5 词不够）英文？例名列全？
[ ] 所有 column 都是 db.table.col 且不带引号吗？
[ ] id 全局唯一吗？（2.0 载入器无冲突拦截，重名会静默合并）
[ ] 每个有动作的 LE 都带了能力（name / kind / anchor / guard / source）吗？
[ ] 每个能力的 anchor 是 LE public 键吗？每个 write 的 guard 写了效果 + 前置 + 审批吗？
[ ] 每个能力都引用了真实数据集文档吗？
```

## 8. 常见错误与后果（严重度视图；规则定义见 §3.2）

| 错误 | 后果 | 严重度 |
|---|---|---|
| LE description 缺失或过短 | **语义路由随机**——走错库，正确性问题 | 🔴 |
| `PAS.A` 写物理列名 / 实体名 | 拿到 PAS 后找不到 JOIN 落脚点，闭环断 | 🔴 |
| id 跨库重名 | 静默合并（2.0 无拦截） | 🔴 |
| 列 id 带引号 | id 不同构、`data_type` 失配 | 🟠 |
| 核心度量列留 private | 不影响正确性，多 2-3 步探索 | 🟠 |
| 过度拆 LE | agent 在 PAS 导航上浪费步数（"变种 ER"） | 🟠 |
| 例名只写在 private description | 不进 LE 向量 → 该词零命中 | 🟠 |
| `cardinality` 写 `N:1` | 违反 LE 视角，行数推理出错 | 🟡 |

## 9. L2 与 L3 的载体

两层的概念在 [02-concept.zh.md](02-concept.zh.md) §1.3–1.4，这里写设计形态。

### 9.1 L2——领域共识（`sources/consensus/*.jsonl`）

现状：每个 scope 文件一个 JSON 数组；每条 `{kid, knowledge, system?}`：

- `knowledge`——一条散文口径，schema 级、业务语言；**点名它适用的 L1 对象或面**（业务名，不写物理名），并给出读法。不写实例值、表/列名、workflow。
- `system`（有则写）——多系统场景的系统作用域；文件按 scope 拆（`shared` / `operations_desk` / `typed_services` / `psp`），检索可按域收窄。
- 交付：`dlr_search_consensus(question)` → top-k 散文条目；agent 把它当**读法**，不是答案。
- 准入：按需——只有某题真正需要的口径才写。本来是关于源本身的事实（值域 / 粒度 / 样本窗口）沉到 L1；只在某题流程内成立的口径归 L3。

**作用域：跟 LE 走，还是整个场景共用？** 一条只写一次；作用域决定放哪、怎么检索：

| 作用域 | 装什么 | 判据 |
|---|---|---|
| **场景级**（`shared`） | 单位 / 舍入、金额与费用口径、时间与窗口规则、请求→审批→执行协议、跨系统工具语义 | 场景里每个对象都受它约束；随业务口径变，不随某个对象的模型变 |
| **系统 / 域族**（如 `operations_desk`、`psp`） | 一个系统内一族对象共用的读法 | 适用于该系统内很多对象，但不适用于别的系统 |
| **单 LE** | 对象自己的字段、生命周期、资格、释放 / 索赔规则 | 点名一个 LE，出了它就不成立；随该对象的模型变 |

规则：(a) 说不出它适用哪个 LE，就不是单 LE；(b) 只在某题流程内成立的 → 是 L3 不是 L2；(c) 场景级条目绝不重复某个对象的结构；(d) 条目长出对象特定条款时拆开——通用读法留 shared，特定读法移到 LE 作用域。

### 9.2 L3——SOP（`sources/sop.md`）

- `sop.md` 按 `## <system>` 与 `### When asked: "<题目>"` 解析成节；**节标题 = 题面逐字**（检索触发）；正文是类级打法。
- `tsm build` 把节标题编入 SOP 索引；`dlr_search_sop(question)` 返回命中的那一节（不是整个文件）。`Expected` 是判定侧元数据：构建期从索引 `text` 剥离，`dlr_search_sop` 不返回它（`tsm grade` 直接读 `sop.md` 真源）。
- **节的解剖（2.0）**：步骤（类级打法）→ 口径（必须遵守的约定）→ `> **Wrong turn (observed)**`（实测到的、看似合理的岔路）→ `> **Check before closing**`（关账时的业务不变量）→ `> **Expected**`（有固定答案的场景）。不写实例值、记录 ID、verifier 检查名。
- **准入**：① 数据集缺陷 ② 无节跑不对 ③ 无节 >15W；每次改节后复跑该题。节按题分——移植到别题需要别题有实测失败。

**怎么建一节**（工作循环）：

1. **先解剖**——从轨迹走到第一个"观测 ≠ 预期"，判断失败属于：源 / 读法（L1/L2）、缺题级裁决（L3）、还是行为 / 顺序（agent 运行层）。L1/L2 的缺陷不要写 L3。
2. **过准入**——先拿裸跑基线；只在 ①/②/③ 下写。没证据就不写节。
3. **先修约定、再补例外**——步骤错或自相矛盾时先改步骤；`Wrong turn` 只记录实测到的岔路，且不得与步骤矛盾。
4. **写最小集**——业务语言写步骤、必须遵守的口径、一条实测 `Wrong turn`、收口不变量；有固定答案的场景写 `Expected`。不写实例值、记录 ID、verifier 检查名。
5. **复跑该题**——每次改节后复跑暴露问题的那道题；strict 即收关；不 strict 在三次上限归档 best。
6. **守住边界**——节属于它那道题；按题隔离意味着改 A 不重跑 B。

- **形态跟 workload 走**——三个场景不是三种文风，而是**三种节契约**：

| 场景 | 节边界 | 正文结构 | 节必须产出什么 | 负向 / 收口 |
|---|---|---|---|---|
| `birdminidev` | 每题一节（500） | 结算条款：答案规则、口径、缺陷裁定、`Expected` | 答案值 | 不用 `Wrong turn`；`Expected` + settled 语气 |
| `cloudopsbench` | 每个症状族一节（5） | 决策树：先锁族 → 机制分支 → 链序 → 收口三件套 | 诊断 + **闭合的证据链** | 链序条款；提交 / 收口契约 |
| `bizagentbench` | 每题一节（50） | 操作 playbook：有序步骤 + 口径 | 完成的多步**业务操作** | `Wrong turn`（实测岔路）+ `Check before closing`（收口不变量） |

设计按 workload 选契约：**单查询**任务用结算条款（L3 是异常承载层）；**诊断**任务用决策树（一族一节覆盖多案）；**长程操作**用 playbook（节是 runbook；封岔路 + 钉收口这两条技术让它收敛）。

## 相关

- 概念与准入判据：[02-concept.zh.md](02-concept.zh.md)｜应用（场景包）：[04-application.zh.md](04-application.zh.md)
- 构建链路与命令：[TSM Core Service/README.zh.md](<../TSM Core Service/README.zh.md>)
