# 跑批结果（tsm grade）

目录：`D:\Code_Proj\DLR Proj\scenarios\birdminidev\results\1226_0000_unified_r1_fix12` ｜ 题数 12 ｜ 生成 2026-12-25T16:02:38.494Z

**判定（与 gold 比对）：PASS 11 ｜ FAIL 1 ｜ UNCERTAIN 0 ｜ GOLD_ERR 0**

**评定（按 SOP 裁定）：✅ 正确 11 ｜ 🔁 翻盘 1 ｜ ❌ 错误 0 ｜ ⚠️ 待仲裁 0**（翻盘单独计，不并入正确）

## 待仲裁（PENDING）

无。

## 过程指标（均值 / 合计）

- 步数均值 **6** ｜ 工具调用均值 **9** ｜ 工具错误均值 **0**
- token 合计 **785,639**（input 73,095 + cache_read 681,472 + output 31,072） ｜ cache_read 占 **87%**
- token 单题均值 **65,470**

| 库 | PASS | FAIL | UNCERTAIN | GOLD_ERR |
|---|---|---|---|---|
| california_schools | 2 | 0 | 0 | 0 |
| card_games | 1 | 0 | 0 | 0 |
| codebase_community | 1 | 0 | 0 | 0 |
| financial | 1 | 0 | 0 | 0 |
| formula_1 | 2 | 0 | 0 | 0 |
| student_club | 0 | 1 | 0 | 0 |
| superhero | 2 | 0 | 0 | 0 |
| thrombosis_prediction | 2 | 0 | 0 | 0 |

## 非 PASS 明细（前 40）

| qid | 判定 | 评定 | 答案（截） | 期望（截） | 日志 |
|---|---|---|---|---|---|
| 1404 | FAIL | 🔁 翻盘 | ## 结论 **'October Meeting' 事件中已批准（approved = true）的费用类型及金额：** | 费用类型（budget.categ | Meeting | 175.39 | raw/1226_0000_1404_dlr.ndjson |