# 属性的"落地"设计：可回溯来源，不是必须物理列

> 用户 2026-12-24："LE 还有个很巧妙的设计：基本不给空中本体的机会——LE 是业务人员的，但**属性一定锚到某个字段**，通过 public 属性表达出来；无关字段又必要的时候可以是 private 属性；场景无关的完全不用映射，避免增加 agent 负担。"
>
> 用户 2026-12-24 修正："当时好像讨论过，好像**必须有物理值**是太绝对了，也有点儿问题。"

## 修正后的设计原则

- **LE 属于业务人员**（业务对象、业务词汇）；**属性要落地 = 每条属性有可回溯的来源（grounding）**，而不是"必须有物理列"。
- **三档可见性**：
  | 档位 | 在哪 | 作用 |
  |---|---|---|
  | **public** | LE 的 public 面（进 LE 向量、供召回；也是 `PAS.A` 的指认对象） | 业务上核心的、常用来过滤/连接/度量的属性——只升这些，保持 LE 面精简 |
  | **private** | PE 视图里有、LE 面不露 | 有必要但不该占业务面/召回面的字段；agent 下钻时仍可见 |
  | **不映射** | 完全不在模型里 | 场景无关/无关的字段**不用映射**，不给 agent 增加负担；需要时走 `get_full_data_info` 下探，并把建模缺口反馈回来 |
- **防"空挂"（闭环约束）**：每个 public 属性必须至少被该 LE 下某个 PE 持有；同一业务属性在多张 PE 上物化时投影去重为一条 LA。

## grounding 的几类（互斥选一）

| 类别 | 含义 | 当前实例 |
|---|---|---|
| `column` | 物理列 `db.table.col` | bird 785（其中 3 条同时 `derived: true`）、DAB 321 |
| `field` | 非关系字段路径（Mongo / JSON） | DAB 19 |
| `observation`（面内可读字段） | 依据 = 观测面 + 读法模板（如 deployments listing / `GetAppYAML` 读 `replicas`、`app_label`） | COB 1166、Biz 4715（均 name-only，无 column/field） |
| `derived` | 无独立物理列，依据是派生规则（行空间展开 / 槽位） | bird `european_football_2` 3 条（`player_id` / `side` / `slot`，`derived: true`） |
| 不建模 | 不在模型里 | 三档之外 |

现状统计（2026-12-24）：bird 785 属性全有 `column`（含 3 条 derived）；DAB 340 = 321 `column` + 19 `field`；COB 1166 / Biz 4715 全为 name-only（无 `column`/`field`）。→ "必须物理列"对 state 两场景与派生属性都不成立，太绝对。

## 为什么"可回溯来源"仍然够（不给空中本体留机会）

1. **没有空中本体**：每个属性都可回溯到一个 PE 的一个可指认项 + 依据（物理列 / 字段路径 / 观测面读法 / 派生规则）→ 不是凭空造词；
2. **业务人员可拥有**：LE 是业务对象，属性有事实依据 → 业务能读、能评审；
3. **agent 负担可控**：只把核心属性放 public（进召回面），private / 未映射分槽（与渐进式披露一致）；
4. **可验证**：每条属性必须声明 grounding 之一（非空）；每个 public 属性必须被同 LE 某个 PE 持有（结构约束）。

## 对 LA/PA 的含义

- PA 的落点不是必填 `column_id` → 概念上应为 `binding: { kind: column|field|observation|derived, ref? }`（`observation` / `derived` 可无 ref）；
- LA 不直接带物理绑定（经 PA 落地）；`arcs_c` 的值不一定是列——state 下是观测字段名 / 读法引用；
- state 并入 `dlr-v2` 时，COB / Biz 的 name-only 属性天然合法，不用伪造列名，也不用强标 `derived`。

## 论文写法

- 关键词：*grounded / traceable attributes*（来源：column · field · observation read · derivation）、*no free-floating ontology*、*public/private/unmapped visibility*、*closed-world view contract*；
- 放在 Design §（LE/PE 设计原则）并对照 RDF/OWL 的自由类/属性——不是表达力之争，而是**落地/可读/负担**的取舍；
- 与 `pe-projection.zh.md`（PE 投影）、`business-readable-view.zh.md`（亲业务）、`knowledge-rag.zh.md`（LE 即节点）一串一致。
