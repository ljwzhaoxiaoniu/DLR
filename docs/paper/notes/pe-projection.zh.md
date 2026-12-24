# PE 对数据表的投影（核心出彩点）

> 用户判断：论文最出彩的地方在于 **PE 对数据表的投影**。
> 设计出处：`docs/03-design.zh.md` §1（LE/PE、ARCS/PAS），本文只梳理论文要强调的点。

## 一句话

**PE = 物理表在当前业务语境下的视图/投影**：用 YAML 里的 ARCS 定义"取哪些行、露哪些列、锚在哪个键、业务上是什么意思"，**是定义、不物化**；物理表本身不动。

## 投影的四个要素（ARCS）（还要补上"表空间"）

| 要素 | 含义 |
|---|---|
| **A** Anchor | 锚定——连接/过滤键（也是取数的 WHERE 键） |
| **R** Row space | 行空间——行过滤；或多槽位 FK 的 `unwind` 行化（**集合定义，不是宽表裁剪**） |
| **C** Columns | 列选择——这个 PE 在语义面承诺暴露哪些列（public 面） |
| **S** Semantics | 语义补注——这些列业务上是什么意思、怎么读 |

配套：**PAS** 连接两个 LE 的 public 属性（横向路由）；**ARCS 连 PE↔物理表**（纵向投影定义），**不是 PE↔LE**——LE 是 PE 的 1:N 容器（最常见的误解）。

## 两个极端的实证：BIRD 运动员表 ↔ DAB 同构价格表

用户指出的两个方向相反的投影——一个是"**宽列拆成行**"，一个是"**同构表族折成一张**"，正好说明 PE 投影是同一套语义操作的两种形态：

### (a) BIRD `european_football_2`：宽表 → 行（`R = unwind`）

- 物理表 `Match` 把 22 个首发槽位摊成宽列：`home_player_1..11`、`away_player_1..11`；
- DLR 定义一个 `Appearance` LE / `PHYSICAL.Appearance` PE，底仍是 `Match`：
  ```yaml
  A: {cardinality: '1:N', key: MatchID}
  R:
    kind: unwind
    pattern: '{side}_player_{slot}'
    side: [home, away]
    slot: ['1'..'11']
    value_as: player_id
    key: [id, side, slot]
  ```
- 效果：一行 Match 展开成 22 行 "谁在哪一方哪个槽位" 的 Appearance 关系（derived player_id/side/slot），agent 按正常 one-row-per-player 关系取 line-up；**不用理解 22 个宽列、也不用手写 unpivot**。
- 出处：`scenarios/birdminidev/sources/configs/DLR/european_football_2.yaml:747-805`。

### (b) DAB `stockmarket`：2,753 张同构表 → 1 个 PE（表空间投影）

- `stocktrade_database` 里每只股票/ETF 一张表（表名 = ticker，共 2,753 张同构表）；
- DLR 用一个 PE 投影掉整族：`physical_table_id: stocktrade_database.<ticker>`，`A.key: Symbol`，列 Date/Open/High/Low/Close/Adj Close/Volume；
- 效果：**表族折叠成一个 LE/PE（StockDailyPrice）**，`Symbol` 锚点同时选表 + 取行 + 连接；agent 不需要枚举 2,753 个表名。
- 出处：`scenarios/dataagentbench/sources/configs/DLR/stockmarket.yaml:69-110`。

**合起来看**：PE 投影同时覆盖
1. 常规视图投影（行过滤 + 列选择）；
2. **R=unwind 行展开**（22 个宽槽位列 → 22 行；集合定义不是宽表裁剪）；
3. **T=表空间族**（2,753 张同构表 → 1 个 PE，锚点参数化表名）；
4. 物理碎片下沉（关联表/维表 → PE 挂到主 LE，碎表集中）。

→ 论文一句话：**物理侧长什么样（wide slot columns / thousands of homogeneous tables / fragmented dims）不重要，PE 投影把它折成统一的业务关系面；agent 只面对 LE/PE 契约与锚点。**

## 不止单表：**表空间（table space）** 也是投影的一维

> 用户指正："Row space 都小了，忘了 market index 那个 2700 多张同构表了么？"

stockmarket（DAB 的 `stocktrade_database`）有 **2,753 张同构表**——每只股票/ETF 一张，表名 = `Symbol`。DLR 用一个 PE 投影掉了它们：

```yaml
physical_entity_id: PHYSICAL.stockmarket.StockDailyPrice.record
physical_table_id: stocktrade_database.<ticker>
physical_table_name: <ticker>
A: {cardinality: 1:N, key: Symbol}          # Symbol 既选表（同构表族成员），又是行/连接锚
S: one table per ticker, named after the ticker symbol; ...
C: [Date, Open, High, Low, Close, Adj Close, Volume]
```

所以 PE 的投影不只是"一张表上的行/列裁剪"；它投影的是**表空间**：

- **T（table space）**：可以是一张表，可以是一族**同构表**（`<ticker>` 参数化表名，同 schema 的 2,753 张表），规则由锚点参数决定（`Symbol → <ticker>`）；
- **A**：既可能选表族成员（ticker），也可能是行过滤/连接键；同一锚点把"表选择 + 行空间 + 连接"绑在一起；
- **R**：选定表族成员后的行空间（行过滤 / `unwind`）；
- **C / S**：列视图与语义注记。

**论文含义**：如果只讲"Row space"就把它讲小了——PE 的投影是 **⟨表空间 T, 锚 A, 行空间 R, 列 C, 语义 S⟩** 五元组（T 可为单表或参数化表族）；它把 2,753 张同构表折叠成 **1 个 LE/PE**（StockDailyPrice），agent 不需要枚举表名，凭 `Symbol` 锚点就能定位表与行。这把"搜索空间爆炸 → 统一对象 + 锚点定位"的论点又推进了一层：**表级爆炸也是被投影消解的**。

## 为什么出彩（论文可主张的点）

1. **视图而不物化**：投影是模型里的定义，零 ETL、零新表；完全尊重企业现有资产（数据源/API/文档原地不动）——与"语义=导航"的总论点一致。
2. **把物理碎片收进业务对象**：纯关联表/维表 → 下沉为 PE 挂到主 LE（"碎表集中"），只读 schema 的 agent 看不到物理碎片；一张物理表也可兼作多个 PE 的底；多槽位 FK 用 `R = unwind` 变成行级 PE。
3. **投影即契约（view contract）**：`get_pe_mapping` 只返回"建模列（视图）"+ A/R/S + `source.{table_id, db_name, db_type}` + 读法提示；未建模列留给 `get_full_data_info` 下探并反馈建模缺口。对 agent 来说，这是一个**有边界、可执行的精确目标**（哪张表、哪些列、按哪个键过滤/连接），而不是一整段 schema 文本。
4. **public 属性的投影/提升**：PE 上标 public 的属性被投影成 LE 的 public 面（供召回，也是 PAS.A 的指认对象）；同一业务属性跨多张 PE 物化时去重为一条。
5. **让"导航"可计算**：YAML 投影 + PAS 路由把"数据在哪/API 选哪个/文档找哪份"变成可检索的锚点与关系，support 渐进式披露（先 LE/PE 召回 → PE 映射 → 数据/动作）。
6. **在 BizAgentBench 上最能体现**：404 collections / 3,121 records / 601 capabilities 被投影为 106 LE · 147 PAS · 687 向量行；agent 不读全量 schema / 789 份文档，而是通过投影拿到精确的记录面与能力（含 guard/anchor），直接支撑 G/P/F 的过程与保护要求。
7. **与传统语义层/视图的差别**：传统视图面向 BI 的列裁剪/指标；这里的投影面向 **agent 的取数与动作**——包含行空间（含 unwind）、锚点、读写法与能力挂载，是"语义层的执行契约"。
