# BizAgentBench —— 论文最有价值的主证据（工作笔记）

> 定位：**语义模型重要性**的最佳说明。BizAgentBench 是外部、长程、会改状态的业务基准；数据集自带 789 份文档（621 份可搜）的 `search_knowledge` / `read_document` 知识工具被**三层语义工具** `dlr_l1 / dlr_l2 / dlr_l3` 替换（assisted 口径），客户模拟器、记录/动作工具与确定性 G/P/F 判分不变。

## 为什么它是"最有价值"的说明

- 其他场景（birdminidev / cloudopsbench / dataagentbench）要么只读 SQL、要么只读 RCA、要么题面欠定 + validator 宽松；
- BizAgentBench 是**唯一一个把非结构化文档知识库换成三层结构化语义模型**、且有**确定性 verifier（G/P/F，strict=G∧P∧F, IF=1−P∧F）**的外部基准；
- 50 道长程题（Operations Desk 30 + PSP 20），覆盖查、批、付、退、争议等改状态业务——语义层"找得到对象/做得对/守得住不变量"直接决定 P/F；文档 RAG 式知识在这里被结构化语义替代，最能体现语义建模的价值。

## 已有结果（当前口径，引用时必须标注）

- **当前对外口径 = 统一构建（`dlr-v2`）单 store 三轮最终台账（2026-12-26）**：store `TSM Core Service/.store/lance/bizagentbench`（向量行 5402 = 679 非属性 + 4715 attribute；consensus 191；sop 50；`BAAI/bge-base-en-v1.5`）；L1/L2 未动（freeze 参考 `l1l2-4eafa301`，与 `bizagentbench-v35` 等价），只修订 L3 SOP 13+8 节与 AGENTS 2 条工具纪律并重建 SOP 索引。
- 覆盖 50/50；**最终台账 strict 45/50（90%）· G 45 · P 48 · F 50 · P∧F 48 · IF 4%（2/50）**。
- 三轮协议（已 strict 不重跑）：首轮 50×1 → **35/50（70%）**（G36/P45/F47，IF 10%）→ 修订 L3/AGENTS + 15 题第二遍（7 翻盘：015/018/023/028/031/043/048）→ 合并 **42/50（84%）**（G42/P48/F50）→ 细化 L3 + 剩余 8 题第三遍（3 翻盘：011/014/025）→ 合并 **45/50（90%）**。
- 未 strict 5 题（全为 G 维）：006（`allocation.minimum_principal_and_fee` + `joint.continuous_operating_floors`）、012（`joint.exact_capital` + 多项 G/P；第三遍较第二遍 2 项回退）、022（`activity1:payments.exact_remaining`）、032（`a.32.commercial_application`）、050（`c50_linked_rights`）。
- **历史档案**：迁移前每题最佳有效轮 strict 44/50（88%），G44/P48/F49，IF 4%；未 strict 6 题：008 43/44 · 011 36/42 · 014 40/41 · 032 18/19 · 048 19/21 · 050 16/21。仅作迁移前对照。
- **完整 trace 包**：`scenarios/bizagentbench/results/biz_unified_traces.tar.gz`（49 MB，SHA256 `5718c8ca0d41568d2b022d2c654053fbbde093a1618ae92d7c53c8a737b255ba`；50+15+8 全部运行 + 各轮知识快照 + `final_ledger.csv` + `ledger_all_runs.csv`）；机器可读 `eval/ledger.json`（`unified_build_2026_12_26`）。
- 口径标签：**单一统一 store 的统一构建单轮 + 仅对非 strict 题修订 L3/AGENTS 后定向复跑，每题取最新一遍**——不是 5 轮均值，也不是逐题拼接 L3；不能直接和论文 3 轮平均比较。

## 论文基线（arXiv:2610.20424，需正式核对后引用）

| Model | G | P | F | strict |
|---|---:|---:|---:|---:|
| Claude Opus 5 | 64.0 | 96.0 | 98.0 | 64.0 |
| GPT-6 Sol | 64.7 | 94.7 | 100.0 | 61.3 |
| **DeepSeek-V4.1-Flash（我们的跑批模型）** | 46.7 | 92.0 | 96.7 | 43.3 |
| DeepSeek-V4-Pro | 41.3 | 85.3 | 88.7 | 39.3 |

（值来自记忆中的论文主表，写进正文前须回论文/PDF 复核。）

## 它的局限：它不是语义层 benchmark

> 用户 2026-12-24："使用 bizagentbenchmark 可能也有它的问题；其实是没有一个很好的瞄准 Semantic layer 的 benchmark。"

- 它是**任务基准**（G/P/F 判任务成败），不是**语义层基准**：语义层与 harness / AGENTS.md / skills / 模型 / prompt 混在一起，归因不独立（论文不做严格消融）；
- "assisted" 口径把官方 `search_knowledge` / `read_document` 整体换成了 `dlr_l1/l2/l3`（工具面替换，不是原样接入）；
- N=50、长程、成本高；当前结果是「单一统一 store 单轮 + 仅对非 strict 题修订 L3/AGENTS 后定向复跑（每题取最新一遍）」——不是 5 轮均值、也不是逐题拼接 L3；干净 5 轮 trial 未跑（2026-12-25 统一构建单轮协议已取代其主结果角色，见 `scenario-spectrum.zh.md`）；
- 因此论文里它只能作"方向最接近正确方向的外部证据"，不能当"语义层价值的干净测量"；同时要写明：目前没有真正瞄准 Semantic Layer 的 benchmark（见 `benchmark-incentives.zh.md`）。

## 未做：干净 5 轮 trial（被统一构建单轮协议取代；保留作备选）

目的：给论文一个**公平、可复现、可对表**的主结果——不是 per-case best，也不是拼接 L3。**当前不计划执行**：2026-12-25 决定统一后各场景以单轮成绩对外（不做 3/5 轮平均）；本结果已按统一构建三轮协议交付并附完整 trace（见上）。若审稿人明确要求 5 轮均值，再按以下方案执行：

- **固定知识层**：单一 best-practice store（L1/L2 未动；完整 50 节 `sop.md` 建成 sop 表）；`AGENTS.md` 固定；不再按题改 L3/拼 store。
- **跑法**：50 题 × 5 个连续 trial（不重跑、不挑轮、不择优），所有结果计入；基础设施无效轮单列。
- **指标**：strict 5 轮均值（与论文同口径），同时报 G/P/F 与 IF、方差（mean ± sd / range）。
- **口径标注**：assisted（记录/动作/模拟器/verifier 原样；知识侧 `search_knowledge`/`read_document` → `dlr_l1/l2/l3`）。
- **对照**：论文的 DeepSeek-V4.1-Flash 行；如审稿人需要，再加同 harness 的无 DLR / 文档检索对照（另列，不与主结果混）。
- **成本预估**：长程题单轮可达数百万–数千万 tokens（统一构建最终台账均 10.4M tokens/run），50×5=250 runs 成本很高；排期/机器资源先算清再跑。
