# 一个底座兼容多种 harness；好的语义是 RSI / 迭代的载体

> 用户 2026-12-24："所以语义的探索一定是一个底座兼容多种 harness；说不定未来就 RSI 了；好的语义一定是 RSI 的迭代的载体。"

## 两个主张

1. **一个底座，兼容多种 harness**
   - 语义层独立于 agent 框架：TSM Core Service 通过 MCP 工具面（`dlr` / `dlr-v2` / `dlr-state`；渐进式披露）对外提供 L1/L2/L3；
   - 换 harness 不换语义：dsh、QwenPaw-Data 系、DAB 的 dab-tools、BizAgentBench 的桥、未来的 agent 框架——都接同一个语义底座；
   - 换模型也不换语义：模型（DeepSeek / GPT / Claude / …）是消耗品，语义资产是积累品。
   - 这正是"不夺权 / 分层确权"的工程结果：语义层不绑定某一套 prompt/框架。

2. **好的语义是 RSI（递归自我改进）/ 迭代的载体**
   - 执行 trace → 暴露口径/场景缺口 → 语义资产（L2/L3，及 L1 的维护）被验证后更新 → agent 变好 → 产生更好的 trace —— 正向递归；
   - 模型升级会抹平 SQL/prompt 奇技淫巧，但**带不走组织语义资产**；语义层是跨模型/跨 harness 留存的"可执行组织记忆"；
   - 结合 `l1l2-core-l3-light-trace.zh.md` 的"trace → 业务人员言出法随"：当 agent/人能把经验稳定写回语义层并被验证生效，语义底座就成了自改进循环的**持久化载体**（说不定未来走向 RSI）。

## 论文怎么写（Discussion / Vision）

- *A harness-agnostic semantic substrate*：MCP 统一工具面 + 场景包契约，语义层不做成某一个 agent 的 prompt；
- *Toward RSI: semantic assets as the persistent carrier of iterative self-improvement*：trace → gap → verified semantic update → better agent loop；
- 诚实标注：这是愿景/方向；当前证据是架构与工程事实（同一底座、多 harness、多模型、trace 驱动的迭代机制雏形），不是已实现的自主 RSI。
- 关键词：*harness-agnostic semantic substrate* · *model-agnostic semantic memory* · *trace-driven recursive improvement* · *governed self-improvement*。
