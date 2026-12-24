# LE 拍扁 + 一表多 PE 多 LE：场景化、扁平、业务说的算

> 用户 2026-12-24："LE 拍扁也是一个很好的约束——不会有大而全的世界；一个小场景往往不需要多层嵌套的 LE，拍扁就行了。有些复杂场景为了提高准确性，反而**1 张物理表通过不同的 PE 映射给不同的 LE** 也是很好的解耦设计。都是业务说的算。"

## 两个设计约束

1. **LE 拍扁（flat, scenario-scoped）**
   - 不做"大而全"的全局本体，不做多层嵌套的继承/层次化 LE；
   - 小场景直接拍扁成几个业务对象即可（够用、可读、少负担）；
   - 语义模型是**场景级、部分覆盖**的——只为当前场景的业务对象建 LE，而不是先造整个世界。

2. **一表多 PE / 多 LE（view-based decoupling）**
   - 同一张物理表可以由不同的 PE 投影给不同的 LE——每个 LE/PE 各有自己的 A/R/C/S 投影（行空间、列视图、语义）；
   - 不是"一张表 = 一个实体"的 1:1 映射；为准确性服务：每个业务对象看到的是它需要的那一"面"；
   - 建模决定权在业务语义（业务说的算），不在物理表的规范形式。

## 仓库里的实例

- **BIRD `european_football_2.Match`**：同一张 `Match` 表既支撑 `Match` LE，也通过 `R = unwind`（`home/away_player_1..11`）投影出 `Appearance` LE 的 PE（`european_football_2.yaml:747-805`）。
- **DAB `PATENTS.publicationinfo`**：同一张物理表承载 `Patent`、`PatentClassification`、`PatentCitation` 三个 LE 的 PE（按 `family_id` 等锚定，`patents.yaml`）。
- **DAB `googlelocal` / `yelp` 等**：一表多 PE 的常规视图投影（不同业务视角选不同列/行）。

## 为什么好

- **防本体膨胀**：拍扁 + 场景化避免"大而全"模型（维护成本、agent 负担、与业务脱节）；
- **解耦**：一表多 PE 让不同业务对象互不污染（各有行空间/列集/语义），提高准确性与可读性；
- **业务主导**：怎么切成 LE、给哪张表开几个 PE 面，是业务语义决定——与"亲业务视图 / 业务人员拥有"一脉相承。

## 论文关键词

*flat scenario-scoped ontologies* · *no universal mega-ontology* · *one table, many views (multi-PE multi-LE decoupling)* · *business-defined decomposition*。
