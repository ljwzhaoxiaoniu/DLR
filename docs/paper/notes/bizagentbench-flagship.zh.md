# BizAgentBench —— 论文最有价值的主证据（工作笔记）

> 定位：**语义模型重要性**的最佳说明。BizAgentBench 是外部、长程、会改状态的业务基准；数据集自带 789 份文档（621 份可搜）的 `search_knowledge` / `read_document` 知识工具被**三层语义工具** `dlr_l1 / dlr_l2 / dlr_l3` 替换（assisted 口径），客户模拟器、记录/动作工具与确定性 G/P/F 判分不变。

## 为什么它是"最有价值"的说明

- 其他场景（birdminidev / cloudopsbench / dataagentbench）要么只读 SQL、要么只读 RCA、要么题面欠定 + validator 宽松；
- BizAgentBench 是**唯一一个把非结构化文档知识库换成三层结构化语义模型**、且有**确定性 verifier（G/P/F，strict=G∧P∧F, IF=1−P∧F）**的外部基准；
- 50 道长程题（Operations Desk 30 + PSP 20），覆盖查、批、付、退、争议等改状态业务——语义层"找得到对象/做得对/守得住不变量"直接决定 P/F；文档 RAG 式知识在这里被结构化语义替代，最能体现语义建模的价值。

## 已有结果（当前口径，引用时必须标注）

- Store：`bizagentbench-v35`（entities 687 / consensus 191 / sop 50）；**freeze 只钉 L1/L2 `l1l2-4eafa301`**；L3 按题拼接（不进 freeze）。
- 覆盖 50/50；**per-case best-of-有效轮 strict 44/50（88%）**；best 轮通过数 G 44 / P 48 / F 49；IF 4%（2/50）。
- 未 strict 6 题：008 43/44 · 011 36/42 · 014 40/41 · 032 18/19 · 048 19/21 · 050 16/21。
- 这是**每题最佳有效轮**的台账（best + range），不是 5 轮均值——**不能直接和论文的 3 轮平均比较**。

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
- N=50、长程、成本高；当前 best-of-round 数是"按题最佳有效轮 + L3 按题拼接"（有特调味道），干净 5 轮 trial 未跑；
- 因此论文里它只能作"方向最接近正确方向的外部证据"，不能当"语义层价值的干净测量"；同时要写明：目前没有真正瞄准 Semantic Layer 的 benchmark（见 `benchmark-incentives.zh.md`）。

## 待做：干净 5 轮 trial（计划，尚未执行）

目的：给论文一个**公平、可复现、可对表**的主结果——不是 per-case best，也不是拼接 L3。

- **固定知识层**：单一 best-practice store v35（L1/L2 freeze `l1l2-4eafa301`；完整 50 节 `sop.md` 建成 sop 表）；`AGENTS.md` 固定；不再按题改 L3/拼 store。
- **跑法**：50 题 × 5 个连续 trial（不重跑、不挑轮、不择优），所有结果计入；基础设施无效轮单列。
- **指标**：strict 5 轮均值（与论文同口径），同时报 G/P/F 与 IF、方差（mean ± sd / range）。
- **口径标注**：assisted（记录/动作/模拟器/verifier 原样；知识侧 `search_knowledge`/`read_document` → `dlr_l1/l2/l3`）。
- **对照**：论文的 DeepSeek-V4.1-Flash 行；如审稿人需要，再加同 harness 的无 DLR / 文档检索对照（另列，不与主结果混）。
- **成本预估**：长程题单轮可达数百万–数千万 tokens（v35 台账最佳轮约 3–40M tokens/run），50×5=250 runs 成本很高；排期/机器资源先算清再跑。
