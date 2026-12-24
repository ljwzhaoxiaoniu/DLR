# L1/L2 是主，L3 不是越重越好；未来：trace → 业务人员"言出法随"

> 用户 2026-12-24："语义层一定要表达好 L1、L2；L3 的 SOP 也不是越重越好；未来一定可以结合 trace，走向业务人员的言出法随。"

## 主张

1. **L1、L2 必须表达好**——它们是语义层的主干：
   - L1：业务对象、PE 投影（A/R/C/S + 表空间）、能力、知识端点、PAS 路由——回答"在哪里/是什么"；
   - L2：场景内水平共识（术语、口径、冲突解释、"知识的知识"）——回答"冲突在哪里、怎么读"；
   - 主干做对了，大多数题不需要 L3；主干没做对，堆 L3 只会把错误固化。
2. **L3 SOP 不是越重越好**：
   - SOP 是长尾经验层（"场景中的人"的打法），只管真痛点（准入三档：① 数据集错误 ② 无 SOP 跑不对 ③ 无 SOP >15W）；
   - 过重的 SOP = token 成本高、规则冲突多、agent 遵循不稳定、且容易过拟合/泄漏（DAB 的 per-question SOP 就是被判 §2.2 的教训）；
   - SOP 应轻、可检索（按题精确命中）、可迭代（按题隔离复跑）、可废弃。
3. **未来方向：结合 trace，走向业务人员的"言出法随"**：
   - 执行 trace（成功/失败模式、调用序列、缺口反馈）自动暴露新口径/新场景；
   - 业务人员用自然语言说出规则/意图 → 系统把它拟合成 L2 共识或 L3 SOP 的候选变更 → 用 fixtures/verifier/复跑验证 → 生效并版本化；
   - 人只做"说"和"拍板"，语义资产的维护从"手写 YAML/JSONL/markdown"走向"话音落地"（trace 驱动、自然语言驱动、受治理约束）。

## 论文位置

- **Discussion / Vision**：*From hand-authored layers to trace-driven, natural-language governance of semantic assets*；
- 在 Design 里对应：L1/L2 是主干、L3 是经验层；准入三档、按题隔离、public/private/unmapped 分层控制语义面重量；
- 与 `sop-as-asset.zh.md`（SOP 资产/治理飞轮）、`governance-ownership.zh.md`（业务人员不依赖 IT）直接呼应。

## 关键词

*L1/L2 as stable core, L3 as lightweight experience layer* · *trace-driven semantic maintenance* · *natural-language-to-semantic-asset* · *verified, governed updates*（"言出法随"：业务人员一句话 → 拟合变更 → 验证 → 生效）。
