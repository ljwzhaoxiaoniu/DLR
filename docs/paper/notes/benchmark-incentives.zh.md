# Benchmark 的牵引：0 侵入 harness 代码；更少、更业务亲和的提示词

> 用户 2026-12-24（定稿口径）："简单来说；牵引目标 首先 鼓励 0 侵入 harness 代码；第二，鼓励更少的 业务更亲和的 提示词；毕竟泛化才应该是 Semantic layer 追求的目标，如果都特调，我就实现烟囱 agent 就可以了。"
>
> 前序口述（同日）："我觉得在论文里面要明确表达一个观点；我觉得 benchmark 的牵引应该从这些改成，合规的前提下，泛化能力和对 harness 代码侵入程度的权重要上去；过拟合不应该是 benchmark 追求的，我觉得 COB 和 bizagentbench 反而是对语义层的建设有帮助的正确方向的引导。"

## 核心观点

**Benchmark 的牵引目标，简单说就两条：**

1. **首先，鼓励 0 侵入 harness 代码**——语义层经标准接口（MCP 工具面）接入，不改 harness 的核心循环 / 工具管线，一行 harness 代码都不动；
2. **其次，鼓励更少、更业务亲和的提示词**——提示词面越小越好、用业务语言写（业务人员可读可写，呼应 `business-readable-view.zh.md`），而不是靠大段 system prompt / 题形措辞 / prompt 花活。

**为什么：泛化才是 Semantic Layer 追求的目标。** 如果每道题、每个场景都要特调（按题写笔记、题形规则、专门提示词），那直接做一个"烟囱 agent"（一题 / 一场景一套定制 prompt + 工具）就可以了，根本不需要语义层；语义层的价值就在于同一套语义资产跨题、跨场景、跨模型、跨 harness 复用。

**过拟合不应该是 benchmark 追求的目标。** 合规是前提，但只靠禁令不够——还要在评分与牵引上把上面两条的权重提上去。

## 反面例证：DataAgentBench（DAB）说明了什么

- DAB 的 untuned-only 政策在"合规"这一维上收紧了（禁逐题调优，PR #180 被关）；
- 但只看现行评分：合规的干净语义层 ≈ 同模型裸基线（clean 1 轮 macro 0.7567 vs #176 FinDA 0.7530 / #144 74.2%，见 issue #186 观察 1）；11 道错题集中在 gold 欠定处；PR #178 的 trace 显示 review-driven hedging 可用"多口径并列"过题（#186 观察 2）；
- 即：只禁 tuned + 只看分数，牵引出来的是「骨干模型 + 通用 harness + 对欠定 gold 的口径覆盖」，并不奖励语义层的真实建设。

## 正面对照：COB 与 BizAgentBench 是正确方向的引导

- **cloudopsbench（COB）**：754 例 K8s 根因诊断，外部基准、确定性判分（JRA/CA/FA/ECR）；语义层（两系统 L1 + L2 15 条 + L3 5 节）经 `dlr-state` MCP 工具面接入，不改 harness 代码；SOP 加节有三档严格准入（①数据集错误 ②无 SOP 跑不对 ③无 SOP >15W）——天然拒绝逐题过拟合，考的是知识能否泛化到未见病例。结果：覆盖 754/754、**统一构建最终台账 JRA 744/754（98.67%，CA 747 · FA 745 · ECR 闭环 734）**（口径须标注；迁移前归档 190 轮为 753/754）。
- **bizagentbench**：50 道长程改状态业务题，外部基准 + 确定性 G/P/F verifier；官方 789 份文档（621 可搜）的 `search_knowledge` / `read_document` 被三层语义工具 `dlr_l1/l2/l3` 整体替换（语义层换知识库，而不是改 harness 的循环 / 工具）；**统一构建单 store 最终台账 strict 45/50（90%，G45/P48/F50，IF 4%）**（首轮 35/50 → 仅对非 strict 题修订 L3 SOP/AGENTS 后定向 15 题 + 8 题两遍 → 42/50 → 45/50；非 5 轮均值），论文同模型基线 strict 43.3%（引自 arXiv:2610.20424，写进正文前须复核）；L1/L2 未动（freeze 参考 `l1l2-4eafa301`）；完整 trace `results/biz_unified_traces.tar.gz`（见 `bizagentbench-flagship.zh.md`）。
- 共同点：**外部、长程、确定性判分 + 语义层经标准工具面接入、少 prompt**——奖励的是把语义层建对（对象 / 面 / 路由 / 口径 / 共识），不是按题打补丁。

## 现实：还没有一个真正瞄准 Semantic Layer 的 benchmark

> 用户 2026-12-24："使用 bizagentbenchmark 可能也有它的问题；其实是没有一个很好的瞄准 Semantic layer 的 benchmark。"

- **BizAgentBench 也不是为语义层设计的**：它是外部、确定性判分的**任务基准**（G/P/F 判任务成败），不是语义层基准——
  - 分数是任务成功率：语义层与 harness / AGENTS.md / skills / 模型 / prompt 混在一起，归因不独立（论文不做严格消融）；
  - "assisted" 口径把官方 `search_knowledge` / `read_document` 整体换成了 `dlr_l1/l2/l3`（工具面替换，不是原样接入）；
  - N=50、长程、成本高；当前 best-of-round 口径含按题最佳有效轮 + L3 按题拼接（有"特调"味道），干净的 5 轮 trial 还没跑（见 `bizagentbench-flagship.zh.md`）；
  - 它奖励的是"任务做成"，不是"语义层建得泛化"。
- **COB 同理**：JRA/CA/FA/ECR 是 RCA 任务维度，不是语义层质量指标。
- **结论**：目前没有一个真正瞄准 Semantic Layer 的 benchmark——现有榜要么在测骨干模型 + 通用 harness，要么在奖励过拟合（DAB 的欠定 gold / hedging）。所以论文除了给出"牵引应该往哪走"（0 侵入 harness + 更少、业务亲和的提示词），还应**明确呼吁一个语义层 benchmark**，并诚实标注 COB / BizAgentBench 是"方向最接近的正面参照"，而不是"为语义层而设"。

## 论文怎么写（Discussion / Position）

- 作为 Discussion 的明确立场段（*What should benchmarks reward?*）：**compliance is necessary, not sufficient**；
- 两条牵引：*zero intrusion into harness code*（语义层经 MCP 等标准工具面挂载，不改 agent 循环/工具管线）＋ *fewer, business-friendly prompts*（提示词更少、业务语言）；
- 理由句：*Generalization is what a semantic layer is for: if every task requires bespoke tuning, a one-off stovepipe agent would do just as well.*
- 措辞示意：*"Benchmark guidance should first encourage zero intrusion into harness code, and second encourage fewer, business-friendly prompts. Generalization is what a semantic layer pursues; if everything needs bespoke tuning, a one-off stovepipe agent would suffice."*
- 缺口句（*Call for semantic-layer benchmarks*）：*No existing benchmark is designed to measure a semantic layer: current boards either rank backbone models plus generic harnesses or reward benchmark-specific overfitting. COB and BizAgentBench are the closest positive guidance, but both score task success, not semantic-layer quality.*
- 与 `one-base-many-harnesses-rsi.zh.md` 呼应：一个底座兼容多种 harness（harness-agnostic / model-agnostic）——"0 侵入 harness"正是这一主张在评测上的投影；
- 与 `governance-ownership.zh.md`（不夺权 / 分层确权）一致：语义层叠加在既有系统与框架之上，不改写它们。

## 待确认的措辞

- "更少的 业务更亲和的提示词" —— 暂按"提示词数量/长度更少（不靠大段 system prompt 与题形措辞），且用业务词汇写（业务人员可读可写）"来记；若原意不同请改。
