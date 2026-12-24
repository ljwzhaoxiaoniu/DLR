# 词汇对照：LE/PE 与 LA/PA（图里为什么有两对）

> 来源：2026-12-24 讨论（"LA/PA 和咱们的 LE/PE 有什么区别啊"）。

- **LE / PE 是两侧主体**（DLR 对外的概念）：
  - **LE**（Logical Entity，逻辑实体）= 可指认的业务对象；
  - **PE**（Physical Entity，物理实体）= 物理面 / 视图投影（表、collection、观测面；ARCS：A 锚 / R 行空间 / C 列选择 / S 语义）。
- **LA / PA 是挂在它们下面的属性节点**（图 / 下钻层的实现细节，不是独立的范式概念）：
  - **LA**（LogicalAttribute）= LE 的 **public 面**属性（业务名；同一 LE 下多张 PE 的同名 public 去重为一条）；
  - **PA**（PhysicalAttribute）= PE 上的字段 / 列（`column_id` + `data_type`；每张 PE 自己一份，含 private）。
- **关系**：PE 的某个属性标 `public` → 投影成 LE 的 public 面（LA；进 LE 向量 / 召回，也是 `PAS.A` 的落脚点）；未标 → private（下钻可见，不生成 LA）。`arcs_c` = `{LE}.{public 属性名}`（LA）→ 物理列（PA）的翻译表。
- **图 / 向量**：`LogicalEntity -HAS_LOGICAL_ATTRIBUTE-> LogicalAttribute`；`PhysicalEntity -HAS_PHYSICAL_ATTRIBUTE-> PhysicalAttribute`；`PhysicalEntity -INHERITS-> LogicalEntity`；`LogicalEntity -PAS_RELATED_TO-> LogicalEntity`。向量表 `entities` 四类行（LE / PE / attribute / PAS），**只有 LE 进召回**。
- **工具面**：`get_le_attrs` 给 LE 的 public 属性（LA）；`get_pe_mapping` 给 PE 锚 + attributes（PA 的列 / 字段路径）。
- **特例**：`dlr-state`（COB / Biz）现状不建 LA/PA（字段写在面的 `S` / 读法模板里）；统一模板计划里改为 state PE 的 public attributes 走同一 LA/PA 投影（见 `unified-template-plan.zh.md`）。
- **两个易错点**：
  1. LA 不是 "PA + public 标记" 的 1:1 拷贝——LA **按 LE 聚合去重**（1 LA ↔ N PA 可）；PA 的落点不一定是物理列（`column` / `field` / `observation` / `derived`，见 `grounded-le-attributes.zh.md`）；
  2. 对外论文只用 **LE/PE** 讲范式；LA/PA 只在实现 / 图 schema 处出现。
