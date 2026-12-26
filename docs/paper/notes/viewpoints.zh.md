# 观点清单（用户口述 → 论文论点）

> 来源：用户 2026-12-24 口述。旗舰证据：BizAgentBench（见 `bizagentbench-flagship.zh.md`）。

## 1. 语义是什么：数据、API、知识 的导航

- 语义模型不是新的事实库，而是 **导航层**：在企业的数据、API、知识资产之上，告诉 agent
  - 正确的数据在哪里（哪张表/哪个对象/哪个锚点）；
  - 爆炸的 API 里应该选哪些（能力挂载在业务对象上，带 anchor/guard）；
  - 应该调用哪些知识文档（而不是 789 份文档全量检索）。
- DLR 用 YAML 把这件事结构化：LE = 业务对象，PE = 记录面/视图契约，PAS = 对象间路由，capabilities = 动作与读取能力。
- **渐进式披露**：上下文有限而搜索空间爆炸；即便搜索空间不爆炸，没有语义层也没有重点/优先级。三层 + 按需工具（先语义召回 → PE 映射 → L2/L3 检索）把无重点的全量输入变成有焦点的按需导航。

## 2. 语义模型要充分尊重企业现有资产

- 数据在哪里、API 在哪里、文档在哪里——语义模型是叠在现有资产之上的模型层，不搬数据、不改 API、不替换文档库。
- schema 级建模（零实例值）：只描述对象、关系、读法与口径，指向既有 source/endpoint/doc。

## 3. 为什么是三层

| 层 | 解决什么 | 为什么不能少 |
|---|---|---|
| **L1 数据源级（dlr）** | **在哪里**（对象/锚点/数据源映射/能力挂载） | 但"在哪里"不等于不会冲突：同一概念多个来源/列/口径、跨对象口径矛盾仍存在 |
| **L2 领域共识（consensus）** | **冲突在哪里**；场景内更水平的共识——对当前场景里数据、API、知识的解释（"知识的知识"） | 把跨对象/跨系统的口径、术语、约定沉淀为场景级共识，约束 L1 的歧义 |
| **L3 SOP（sop）** | 冲突的最后一公里；扮演**场景中的人**的角色：人类怎么把这些知识串起来、积累了哪些经验 | 长尾的题级打法/经验；代价是 token 高、正确率不总高（需要 L1/L2 兜底与约束） |
| **Agent 运行态层（AGENTS.md）** | agent 自己也要"找个地方"：怎么用好 TSM、优先级/工具纪律/提交契约 | 只有 L1–L3 而无运行态层，L3 的权威性没有绑定；它不是业务知识，是 agent 的操作规则 |

（以上"冲突"链条：L1 解决 where → L2 解决 conflict 的语义定锚 → L3 承载人/经验的长尾打法 → AGENTS.md 给 agent 一个运行态的位置。）

## 4. 与 BizAgentBench 的对应

- 789 份文档（621 可搜）的 `search_knowledge` / `read_document` 被 `dlr_l1/l2/l3` 替代；404 collections / 601 capabilities 的"API 爆炸"由 L1 能力挂载与 anchor 导航选择；
- 50 道长程改状态题 + 确定性 G/P/F verifier；论文基线 DeepSeek-V4.1-Flash strict 43.3%；**统一构建单 store 最终台账 strict 45/50 = 90%（G45/P48/F50，IF 4%）**（首轮 35/50 → 仅对非 strict 题修订 L3 SOP/AGENTS 后定向 15 + 8 题两遍 → 42/50 → 45/50；非 5 轮均值）；完整 trace `results/biz_unified_traces.tar.gz`。

## 待确认的措辞

- "SOP 说白了还冲突，token 高正确率不高" —— 暂按"L1/L2 之后仍有冲突残留，由 L3 承担；L3 本身成本高、不保证对"来记。
- "agent 也需要找个地方" —— 暂按"agent 运行态层（AGENTS.md）"来记；若指别的（如 agent 自己的记忆/工作区），请改。

## 出彩点：PE 对数据表的投影

见 `pe-projection.zh.md`：PE = 物理表在业务语境下的**非物化投影**（ARCS：A 锚 / R 行空间（含 unwind）/ C 列 / S 语义），物理资产原地不动；投影即 agent 的执行契约。

## LE ↔ GraphRAG / RAG

见 `knowledge-rag.zh.md`：LE 即 GraphRAG 的节点；LE 下挂 knowledge endpoint 形成知识 schema；明细/检索/RAG 内部（哪怕仍是 GraphRAG）由 RAG 自己管，语义层只做"知识在哪"的导航。

## 不夺权 / 组织治理（讨论点）

见 `governance-ownership.zh.md`：导航建对了但不夺权——数据/知识/API 谁拥有谁治理，LE 归谁其项目三类资产 owner 还是谁；符合企业组织/domain ownership 的规律。建议放入 Discussion / Design principles，不作核心主张。

## SOP 从约束到企业资产（愿景/讨论点）

见 `sop-as-asset.zh.md`：SOP 不只是约束，而是可执行、可检索、可迭代的企业知识资产；业务人员喜欢用 → 触发治理动作 → 迭代 SOP → 培养新人/提效/挖掘新场景（组织学习飞轮）。建议放入 Discussion / Vision。

## 亲业务的视图（讨论点）

见 `business-readable-view.zh.md`：LE/PE 用业务词汇（对象/记录面/列含义/能做什么/跟谁连/知识在哪），人机两读；不是 ER 外键图或 RDF 三元组那种"给业务人员的另一套概念"。

## LE 的落地：不给空中本体留机会

见 `grounded-le-attributes.zh.md`：LE 属性要有**可回溯来源（grounding）**——`column` / `field` / `observation`（面 + 读法模板）/ `derived`，不要求必须是物理列；public（升到 LE 面/召回/PAS.A）/ private（PE 内可见）/ 不映射（场景无关，不增加 agent 负担，下探兜底）。

## LE 拍扁 + 一表多 PE 多 LE

见 `le-flat-multi-pe.zh.md`：不做大而全/嵌套本体，LE 拍扁、场景级；一表可经多个 PE 投影给多个 LE（解耦、按业务准确性），一切业务说的算。

## 场景光谱（覆盖面）

见 `scenario-spectrum.zh.md`：同一套框架覆盖四类形态——基本库表问数（birdminidev）· JSON/状态（cloudopsbench）· 混合资产（bizagentbench，旗舰）· 多库多表（dataagentbench）。四场景分工：bird + DAB 同一模式（L1/L2 干净重排 + L3 补错）· COB 形态完备 + 层重随负载（L3-heavy 证据链）· Biz 更综合问题（数据 + API + 知识 + 改状态 + G/P/F）。

## 从 SQL 手艺到问题解决

见 `from-sql-to-problem-solving.zh.md`：奇技淫巧（SQL 花活/prompt tricks）对 LLM/agent 不再是护城河；NL2SQL 本身已没啥意思，重要的是把问题解对（语义/口径/资产/任务完成）。

## L1/L2 为主、L3 轻量；trace → 言出法随

见 `l1l2-core-l3-light-trace.zh.md`：L1/L2 是主干，SOP 不是越重越好（三档准入、轻量可迭代）；未来结合 trace 驱动，业务人员自然语言“言出法随”→ 候选变更 → 验证 → 生效。

## SOP 也要分级：逐层精细也能进一步提升成功率（2026-12-26）

- 用户口述观点："SOP 也要分级，逐层精细也能进一步提升成功率。"
- 含义：L3 SOP 不是单一粒度——底层是**通用类级规则**（`sop_base`：跨题共用的打法骨架，如 DAB 的 12 类），中层是**题级/问题类节**（`sop.md` 按题精确检索命中），更细一层把**实测事实、陷阱/负向（Wrong turn）、收口检查**钉进节内（BIRD 13 类缺陷裁定节；Biz SOP 节内 §1/§2 事实 + §3–§5 流程卡与 Check）。
- 机制：越往上越具体、越按需交付（向量按题命中 + 按题隔离复跑）；越往下越稳定、变更成本越低。分级 = 在正确的层级放正确粒度的规则，而不是把所有规则堆成一层。
- 证据线索（同向，非严格因果）：DAB 仅有通用 `sop_base`（sanctioned-only base）macro 0.7567；共享 L1/L2 + `sop_base` 的 PR #179 base 0.8052；同一 L1/L2/`sop_base` 再加 54 节题级 `sop.md`（tuned）→ 0.9792；BizAgentBench L1/L2 冻结不变，仅 L3 节由粗到细逐轮修订（13 节 → 8 节）→ strict 35/50 → 42/50 → 45/50；BIRD 题级裁定节承接 74 处数据集缺陷裁定 → 500/500。
- 边界：仍受准入三档约束（只写真痛点，不为写而写），且 L1/L2 主干先做对（见 `l1l2-core-l3-light-trace.zh.md`）——分级不等于堆规则；精准分级 + 按需检索才是提升路径。

## 一个底座兼容多种 harness；语义是 RSI 的载体

见 `one-base-many-harnesses-rsi.zh.md`：语义层经 MCP 独立于 harness/模型（换 harness/模型不换语义资产）；好语义 = 跨模型/跨 harness 的可执行组织记忆，是 trace→验证→更新→更好的迭代/RSI 载体（愿景）。

## Benchmark 的牵引：0 侵入 harness 代码；更少、更业务亲和的提示词

见 `benchmark-incentives.zh.md`：牵引目标两条——① 首先鼓励 **0 侵入 harness 代码**（语义层经标准工具面接入）；② 其次鼓励**更少、更业务亲和的提示词**。泛化才是 Semantic Layer 追求的目标；都特调就做个烟囱 agent 算了。过拟合不是 benchmark 的追求；合规只是前提。COB 与 BizAgentBench 是正确方向引导，DAB 为反面例证。**并且：目前没有一个真正瞄准 Semantic Layer 的 benchmark**——BizAgentBench 也有它的问题（任务基准而非语义层基准、assisted 换工具面、按题拼接、N=50），COB 同理；论文应明确呼吁一个语义层 benchmark。
