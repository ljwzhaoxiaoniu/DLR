# 跑批结果（tsm grade）

目录：`D:\Code_Proj\DLR Proj\scenarios\birdminidev\results\1225_2209_unified_r1` ｜ 题数 500 ｜ 生成 2026-12-25T15:57:43.004Z

**判定（与 gold 比对）：PASS 415 ｜ FAIL 64 ｜ UNCERTAIN 21 ｜ GOLD_ERR 0**

**评定（按 SOP 裁定）：✅ 正确 415 ｜ 🔁 翻盘 73 ｜ ❌ 错误 6 ｜ ⚠️ 待仲裁 6**（翻盘单独计，不并入正确）

## 待仲裁（PENDING）

| qid | 库 | 判定 | 答案（截） | 期望（截） | 日志 |
|---|---|---|---|---|---|
| 1404 | student_club | UNCERTAIN | **检索与锚定过程** | 层级 | 工具 | 结论 | |---|---|---| | L3 | `dlr_search_sop` | `match=simi | Meeting | 175.39 | raw/1225_2216_1404_dlr.ndjson |
| 726 | superhero | UNCERTAIN | ## 检索过程 - **L3 SOP（`dlr_search_sop`，match=exact）**：本题命中题级规则——*"Rank **all** Marv | Surtur | 30480 | 1 | Ymir | raw/1225_2242_726_dlr.ndjson |
| 728 | superhero | UNCERTAIN | ## 结论 **锚定过程（三级并行）** - **L1 语义召回** (`dlr_semantic_query`)：命中 `LOGICAL.Superhero` | Blue | 126 | 1 | Brown | raw/1225_2242_728_dlr.ndjson |
| 587 | codebase_community | UNCERTAIN | ## 三级锚定与结果 **L1 数据源级（`dlr_semantic_query`）**：命中 `codebase_community` 库，`LOGICAL. | 288 | So how many staticians *does* it take to screw in a li | raw/1225_2250_587_dlr.ndjson |
| 28 | california_schools | UNCERTAIN | ## 推理过程 **三级锚定（并行返回）** - **L3（口径）**：`dlr_search_sop` 的返回结果与本题精确命中（`match=exact`， | Mountain Oaks | 00 | Castle Rock | 00 | raw/1225_2309_28_dlr.ndjson |
| 40 | california_schools | UNCERTAIN | ## 求解过程 **三级锚定（并行）** - **L1 语义召回** → 命中 `california_schools` 库，两个 LE：`LOGICAL.Sc | (559) 248-5100 | raw/1225_2310_40_dlr.ndjson |

## 过程指标（均值 / 合计）

- 步数均值 **6** ｜ 工具调用均值 **9** ｜ 工具错误均值 **0**
- token 合计 **35,268,487**（input 5,111,657 + cache_read 28,788,480 + output 1,368,350） ｜ cache_read 占 **82%**
- token 单题均值 **70,537**

| 库 | PASS | FAIL | UNCERTAIN | GOLD_ERR |
|---|---|---|---|---|
| california_schools | 27 | 0 | 3 | 0 |
| card_games | 39 | 7 | 6 | 0 |
| codebase_community | 40 | 7 | 2 | 0 |
| debit_card_specializing | 19 | 10 | 1 | 0 |
| european_football_2 | 37 | 12 | 2 | 0 |
| financial | 25 | 6 | 1 | 0 |
| formula_1 | 57 | 7 | 2 | 0 |
| student_club | 46 | 1 | 1 | 0 |
| superhero | 49 | 1 | 2 | 0 |
| thrombosis_prediction | 42 | 8 | 0 | 0 |
| toxicology | 34 | 5 | 1 | 0 |

## 非 PASS 明细（前 40）

| qid | 判定 | 评定 | 答案（截） | 期望（截） | 日志 |
|---|---|---|---|---|---|
| 1473 | FAIL | 🔁 翻盘 | ## 结论 2013 年，SME（中小企业）客户的平均月消费为 **5519.475171445073 CZK**。 ### 执行链（三级锚定） | 层级 |  | 459.9562642870894 | raw/1225_2209_1473_dlr.ndjson |
| 1481 | FAIL | 🔁 翻盘 | ## 分析过程 **L3 精确命中**（`dlr_search_sop` → match=exact，命中题目同名小节，因此按该小节执行）： - 先对每位客户汇 | 0 | 582092.86 | -582092.86 | raw/1225_2209_1481_dlr.ndjson |
| 1482 | FAIL | 🔁 翻盘 | ## 分析与执行过程 **三级锚定（并行）** - **L3 口径（`dlr_search_sop`，match=exact）**：本题有精确命中的题级节，明确 | 545.4018999790969 | 681.5824574939339 | 708.1124062978664 | raw/1225_2210_1482_dlr.ndjson |
| 1490 | FAIL | 🔁 翻盘 | 数据库查询返回了 98.38709677419355，与 L3 SOP 中的 Expected 98.3871 完全吻合。 **推理依据链**： 1. **L3 | 98.5267932135058 | raw/1225_2210_1490_dlr.ndjson |
| 1498 | FAIL | 🔁 翻盘 | ## 结论 2012 年最高的月度消费额为 **445279.69 CZK**。 **依据的层级来源如下：** | 层 | 来源 | 关键内容 | |---|- | 51787161.74 | raw/1225_2210_1498_dlr.ndjson |
| 1500 | UNCERTAIN | 🔁 翻盘 | 我已通过 L3 精确节和 SQL 确认了这一情况，下面是相关证据： **L3 口径（`dlr_search_sop`，match=exact）**：`trans | Nafta | Nafta | Provoz.nápl. | Natural | raw/1225_2210_1500_dlr.ndjson |
| 1505 | FAIL | 🔁 翻盘 | ## 推理过程 **三级锚定**（并行发起）： - **L3**（`dlr_search_sop`）：`match=exact`，该节逐字复述本题，是本题最权威 | 2730 | raw/1225_2211_1505_dlr.ndjson |
| 1322 | FAIL | 🔁 翻盘 | 三级锚定已完成，结果相互一致： - **L3 SOP（精确命中的节）**：该节明确说明：Meeting 是指 `type = 'Meeting'` 的 even | 1 | 1 | 1 | 1 | raw/1225_2212_1322_dlr.ndjson |
| 1525 | FAIL | 🔁 翻盘 | 三级锚定完成：L1 召回 → `LOGICAL.Consumption`(transactions_1k) / `LOGICAL.Customer`(custo | 1.6470588235294117 | raw/1225_2212_1525_dlr.ndjson |
| 1526 | FAIL | 🔁 翻盘 | ## 推理过程 **1. 三级锚定（并行）** - **L3 SOP**：`dlr_search_sop` 返回 `match=exact`（标题逐字复述本题， | null | raw/1225_2212_1526_dlr.ndjson |
| 1529 | FAIL | 🔁 翻盘 | Both figures come from the customer's month-by-month consumption records (`yearm | 68740.2 | 3437.01 | raw/1225_2212_1529_dlr.ndjson |
| 1531 | FAIL | 🔁 翻盘 | ## 答案 **Top spending customer: CustomerID 12459 — average price per single item: | 12459 | 203.8560787354258 | CZK | raw/1225_2212_1531_dlr.ndjson |
| 1404 | UNCERTAIN | ⚠️ 待仲裁 | **检索与锚定过程** | 层级 | 工具 | 结论 | |---|---|---| | L3 | `dlr_search_sop` | `match=simi | Meeting | 175.39 | raw/1225_2216_1404_dlr.ndjson |
| 1152 | FAIL | 🔁 翻盘 | ## 结论 在 `thrombosis_prediction` 库的 `Patient` 表中共有 **194** 名 PrimaryDiagnosis = ` | 1.3095238095238095 | raw/1225_2218_1152_dlr.ndjson |
| 1156 | FAIL | ❌ 错误 | ## 三级锚定结果 **L1 数据源级**（`dlr_semantic_query`）→ 唯一命中库 `thrombosis_prediction`，逻辑实体  | 163109 | 76 | 174116 | 53 | raw/1225_2219_1156_dlr.ndjson |
| 1198 | FAIL | ❌ 错误 | ## 分析过程 **三级锚定（并行）** - L1 `dlr_semantic_query` → 命中 `LOGICAL.Patient`（db = `thro | 16 | raw/1225_2221_1198_dlr.ndjson |
| 1205 | FAIL | 🔁 翻盘 | ## 结论 **患者 57266 的尿酸（UA）在正常范围内。** ### 证据链 **1. L3 题级口径（`dlr_search_sop`，match=ex | 0 | 0 | 0 | 0 | raw/1225_2221_1205_dlr.ndjson |
| 1241 | FAIL | 🔁 翻盘 | ## 分析过程 **三级锚定** - **L3（`dlr_search_sop`，match=exact，本题节）**：异常血小板定义为 `PLT <= 100 | -562 | raw/1225_2223_1241_dlr.ndjson |
| 1247 | FAIL | 🔁 翻盘 | I anchored this query using all three levels and confirmed the result matches th | 75 | raw/1225_2224_1247_dlr.ndjson |
| 1251 | FAIL | 🔁 翻盘 | The L3 playbook is confirmed by the data: `COUNT(DISTINCT ID)` over the Laborato | 9 | raw/1225_2224_1251_dlr.ndjson |
| 1265 | FAIL | 🔁 翻盘 | **三级锚定结果** - **L3 (`dlr_search_sop`, match=exact)** — 本题节明确：anti-RNP "normal" =  | 47 | raw/1225_2225_1265_dlr.ndjson |
| 1028 | FAIL | 🔁 翻盘 | ## 结论 **这是一个并列（tie）：Rangers 与 Celtic 各在客场赢下 11 场**，并列苏格兰超级联赛 2010 赛季（数据中记为 **200 | Celtic | raw/1225_2226_1028_dlr.ndjson |
| 1029 | FAIL | 🔁 翻盘 | ## 结论 **问题解析（三级锚定）** | 级 | 命中 | 关键信息 | |---|---|---| | **L3**（`dlr_search_sop`，m | 20 | 20 | 20 | 23 | raw/1225_2226_1029_dlr.ndjson |
| 1037 | FAIL | 🔁 翻盘 | The result matches the L3-established facts exactly (1,237 / 4,285). ## 结论 在 198 | 24.56690504416995 | raw/1225_2227_1037_dlr.ndjson |
| 1058 | UNCERTAIN | 🔁 翻盘 | ## 结论 在**最高**和**最矮**两名球员之间做平均 finishing（射门终结能力）对比，胜出的是**最矮的球员 Juan Quero**。 ###  | Min | raw/1225_2227_1058_dlr.ndjson |
| 1080 | FAIL | 🔁 翻盘 | **推理链** 1. **L3 精确命中（权威）** — `dlr_search_sop` 返回了标题与本题逐字一致的那一节（`european_footbal | 1569 | raw/1225_2228_1080_dlr.ndjson |
| 1094 | FAIL | 🔁 翻盘 | ## 结论 **15.2542(%)** — Ariel Borysiuk 的 overall rating 比 Paulin Puel 高约 15.25%。  | 133.7260677466863 | raw/1225_2229_1094_dlr.ndjson |
| 1107 | UNCERTAIN | 🔁 翻盘 | ## 结论 **Kevin Constant 的最高 crossing（传中）评分是 82**，这一评分出现在他的 3 条球员属性记录上（2013-02-15、 | 2016-04-21 00:00:00 | raw/1225_2230_1107_dlr.ndjson |
| 1115 | FAIL | 🔁 翻盘 | ## 结论 按 L3 口径节（`dlr_search_sop` 精确命中 `european_football_2#What percentage is Lan | 25.31645569620253 | raw/1225_2231_1115_dlr.ndjson |
| 1124 | FAIL | 🔁 翻盘 | ## 判定链 **三级锚定全部一致 → `european_football_2`** - **L3（exact 命中，权威）**：`dlr_search_so | Aaron Cresswell | Aaron Lennon | Aaron Meijers | Aaron Nigue | raw/1225_2231_1124_dlr.ndjson |
| 1133 | FAIL | 🔁 翻盘 | 我来解释一下以「The」开头的这个「Here」。它指代前面所说的 "Born after the 1990s" 这一说法。那么这句话的意思就是「这里的『出生于  | 9 | raw/1225_2231_1133_dlr.ndjson |
| 1135 | FAIL | 🔁 翻盘 | ## 查询过程与证据 **三级锚定结果** | 级别 | 工具 | 命中要点 | |---|---|---| | L3 业务逻辑 | `dlr_search_s | 132235 | 132236 | 66213 | 66214 | raw/1225_2231_1135_dlr.ndjson |
| 1136 | FAIL | 🔁 翻盘 | ## 三级锚定结果 **L3 SOP（命中标题与本题逐字相同）**：`dlr_search_sop` 返回 `match=exact`，该节为本题的 L3 权威 | 3 | raw/1225_2232_1136_dlr.ndjson |
| 1144 | FAIL | 🔁 翻盘 | ## 推理过程 **三级锚定** - **L3（`dlr_search_sop`，match=exact）**：本题有权威口径节。要点：① 最重球员 = wei | 98022 | 13 | 13 | raw/1225_2232_1144_dlr.ndjson |
| 1148 | FAIL | 🔁 翻盘 | ## 结论 **17.585895117540687 %**（≈17.59%）—— 身高低于 180 cm 且 overall rating 高于 70 的球员 | 13.940797269238713 | raw/1225_2232_1148_dlr.ndjson |
| 847 | FAIL | 🔁 翻盘 | ## 结论 **Räikkönen** — 第 19 场比赛中第二节排位赛（Q2）最快圈速的车手姓氏。 ### 三级锚定过程 | 层级 | 工具 | 关键结果  | Fisichella | raw/1225_2233_847_dlr.ndjson |
| 879 | FAIL | 🔁 翻盘 | ## 结论 **Brazilian**（巴西籍），车手是 Rubens Barrichello。 **推理链（三级锚定）** - **L3（权威）**：`dlr | Italian | raw/1225_2234_879_dlr.ndjson |
| 881 | FAIL | ❌ 错误 | **Anchoring summary** - **L1** (`dlr_semantic_query`): `LOGICAL.Race` → `PHYSICA | 17.24137931034483 | raw/1225_2235_881_dlr.ndjson |
| 906 | UNCERTAIN | 🔁 翻盘 | ## 查询过程与结论 **三级锚定结果** | 层级 | 工具 | 命中内容 | |---|---|---| | L3 业务逻辑 | `dlr_search_s | Malaysian Grand Prix | 14 | raw/1225_2236_906_dlr.ndjson |
| 951 | FAIL | 🔁 翻盘 | ## 结论 **共有 1 个日本车队（constructor）在恰好 2 次 standings 记录中得分为 0 分。** ### 推理过程 **1. L3  | 2 | raw/1225_2238_951_dlr.ndjson |