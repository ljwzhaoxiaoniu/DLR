# 不夺权：语义层与企业组织治理（讨论点 / 是否入论文待定）

> 用户 2026-12-24："其实这样设计 Semantic 符合原来企业/组织架构的发展规律；导航建对了，但是没有夺权——数据是谁的谁治理，知识是谁的谁治理，API 是谁的谁治理；说白了，当前场景的 LE 归谁，它项目的数据、API、知识的 owner 就还是他。"

## 核心主张

- **导航正确 ≠ 集权**：语义层只叠加"对象 + 锚点 + 口径 + 导航"，**不改变数据、知识、API 的所有权与管理权**。
- **资产治理原地不动**：
  - 数据（表/库）归原数据 owner 治理；
  - 知识（文档/知识库/检索服务）归原知识 owner 治理（RAG 内部怎么实现仍归它）；
  - API/动作（能力端点）归原 API owner 治理；
  - 当前场景的 LE 归谁，该项目的三类资产 owner 就还是谁。
- **符合组织发展规律**：企业本来就是按 domain / 部门 / 项目划分 ownership（data mesh 式的 domain ownership + federated governance）；语义层如果是"重建一个中心化数据/知识库/API 网关"就会夺权、推不动。DLR 的 schema-level、非物化 PE、挂在 LE 上的 capability / knowledge endpoint 都只是"指过去"，不是"搬过来"。

## 与设计机制的对应

| 机制 | 为什么"不夺权" |
|---|---|
| PE 是 **非物化投影**，不是 ETL/新表 | 数据留在原库，原表 owner 继续治理 |
| capabilities 只是 LE 上的 **锚 + guard + source**，指向原 API | API 仍由原系统提供与治理 |
| knowledge endpoint 挂 LE 下，RAG 仍可自主实现（含 GraphRAG） | 知识内部语义/检索归原知识 owner |
| **分层确权**：L1 数据源级 / L2 场景共识 / L3 题级 SOP | 每层有明确 owner/准入，语义层不越级替别人定义 |
| schema 级、**零实例值** | 语义层不持有/不复制业务数据 |

## 论文怎么放（建议）

- **位置**：放在 Discussion / Design principles（不作为核心实验主张），标题可用 *Navigation without centralization: a semantic layer that preserves ownership*。
- **写法**：避免"夺权"这类政治词进入正文（英文可用 *does not centralize ownership / preserves source authority / federated governance*），用架构事实支撑：非物化投影、capability 指向、RAG 边界、分层确权、零实例值。
- **相关工作/概念**：data mesh 的 domain ownership + federated computational governance、data virtualization/federation、semantic layer / metrics layer 治理、separation of concerns；说明本文的语义层把"导航"与"资产治理"解耦。
- **价值**：这是部署可行性的 argue——为什么企业愿意采纳：不迁移、不夺权、谁的数据谁负责；语义层只做"导航正确"。
- **风险**：审稿人可能视为观点而非证据；需与架构设计章节（PE 投影、capabilities、knowledge endpoint、分层确权）一一对应，并放在 limitations/discussion 而非 abstract/claim。
