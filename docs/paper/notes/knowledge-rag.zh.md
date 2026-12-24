# LE ↔ GraphRAG / RAG 的关系（用户口述整理）

> 用户 2026-12-24：有了 LE，GraphRAG 里的**节点**就有了；LE 下面有哪些 RAG endpoint 就天然形成了，解决了"知识没有 schema"的问题；跟明细数据有关的是 RAG 自己要解决的，跟 LE 没有关系；导航只管"知识在哪里"，RAG 自己可能还是个 GraphRAG，这个语义不管。

## 主张

1. **LE 就是知识侧的结构锚**：GraphRAG 的节点不再是凭空抽出来的实体，而是 TSM 的 LE（业务对象）——节点有了统一定义与口径，天然带 schema。
2. **知识 endpoint 挂在 LE 下**：每个 LE 携带它可用的知识来源/检索端点（文档集合、知识服务、检索 API），就像 L1 里 capabilities 挂载在 LE 上（带 anchor / guard / source）。**"哪些知识属于哪个业务对象"是显式声明的**，而不是让 embedding 去猜。
3. **解决了"知识没有 schema"**：企业的 789 份文档、各类 wiki/FAQ/政策库原本是无 schema 的文本堆；挂到 LE（及 L2 共识）下之后，知识进入了有结构、可导航的语义空间。语义层只负责导航（知识在哪里、该调哪个 endpoint），不负责知识内部的长什么样。
4. **明细数据/检索细节归 RAG**：chunk、索引、召回、重排、摘要、多跳检索、甚至内部仍是 GraphRAG——都是 RAG 自己的实现选择，LE/TSM 不关心、不替代、也不重做。
5. **分层边界**：语义层提供"onto what / where"（对象 + endpoint + 口径），RAG 提供"within"（拿到 endpoint 之后怎么找细节）。

## 与既有论点的关系

- "语义是数据、API、知识 的导航"里的**知识**这一维，落点就是 **LE → knowledge endpoint**；
- L1 的 capabilities 已经导航"数据/动作"（数据源面 + 能力面）；给 LE 补上 knowledge 面（或知识 endpoint 列表）后，数据/API/知识 三类资产在同一个 LE 锚下统一；
- L2（共识）回答冲突/解释，L3（SOP）回答题级打法——都不改 RAG 的内部语义；知识细节仍由 RAG 自己负责。

## 论文写法（一句话）

**TSM/DLR gives enterprise knowledge a schema anchor: LEs are the graph nodes and the knowledge endpoints hang under them; the semantic layer navigates to the right endpoint, while retrieval inside the endpoint remains the job of RAG (GraphRAG or otherwise).**
