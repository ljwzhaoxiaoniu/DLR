# 从 SQL 手艺到问题解决：奇技淫巧不是护城河

> 用户 2026-12-24："以后奇技淫巧对于 LLM 和 agent 来说都不是事儿，怎么解决问题才是好的；NL2SQL 已经没啥意思了，没人关心你的 SQL 写的是不是赏心悦目。"

## 主张

- **SQL 写得好不再是门槛**：语法、JOIN 写法、窗口函数技巧、prompt 花活、解码 tricks——对越来越强的 LLM/agent 都是"奇技淫巧"，很快被抹平；赏心悦目的 SQL 不是价值所在。
- **真正的难点在语义/问题本身**：问的到底是什么对象、人口/口径、该找哪些数据/API/知识、冲突怎么裁、流程与保护怎么守、任务是否真正完成——这些不是 SQL 语法问题。
- **评价标准应转向"问题解决"**：端到端任务是否达成（业务结果 G、过程 P、保护 F；根因诊断是否命中；数据/知识/能力是否用对），而不是单条 SQL 是否漂亮/benchmark 分数是否好看。

## 对 TSM / DLR 的含义

- TSM/DLR 不贡献"更会写 SQL 的模型"，而贡献**让 agent 把问题解对的语义基础设施**：LE/PE 导航（数据/API/知识在哪）、口径与冲突（L2）、场景经验（L3）、业务人员能拥有的资产（不夺权）。
- BIRD 500/500 说明"库表问数"在语义层 + agent harness 下已经可作为 baseline 能力，不再是有意思的 research 卖点（论文中作"基本盘"而非主结果）。
- 真正的价值证据是 **BizAgentBench** 这类改状态、混合资产、过程/保护约束的长程业务题；以及多形态覆盖（COB / DAB 等）。

## 与其它观点的呼应

- 反 benchmark 过拟合（DAB issue #186）：老 tuned 榜奖励的是规则花活/多口径 hedging，不是解问题；模型能力上来后只剩模型排名（见 `sop-as-asset.zh.md`、`scenario-spectrum.zh.md`）。
- "业务人员主导 / 资产积累"：如果价值只是模型写 SQL，企业只需换更强模型；语义层/资产是模型升级也带不走的组织积累。
- 论文位置：Background/Motivation 的 thesis 句（*the bottleneck is not SQL craftsmanship but semantic problem solving*），并在 Discussion 用一句点题。

## 论文英文措辞（草）

*As LLMs absorb SQL craftsmanship and prompt tricks, the differentiator is no longer how elegantly a query is written, but whether the task is solved: the right objects, populations, definitions and assets must be located and governed.*
