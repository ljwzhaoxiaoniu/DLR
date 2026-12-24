# 亲业务的视图：LE/PE 是业务人员读得懂的语义，而不是另一套概念

> 用户 2026-12-24："这个视图的设计更亲和业务方——业务人员绝对能看懂这个视图，而不是原来的 ER 关系、什么 RDF 三元组；那是给他们另一套概念。"

## 主张

- **ER / RDF 是"另一套概念"**：ER 图是表/列/外键的 IT 词汇；RDF/OWL 是 subject–predicate–object 三元组、类/属性的本体工程师词汇。业务人员要看懂，得先学一套新语言——结果语义建模还是 IT/本体工程师的活，业务只能"提需求"。
- **DLR 的 LE/PE 视图用业务词汇说话**：
  - **LE** = 业务对象（发票、汇款、争议、股票日价…）——业务人员口中的"东西"；
  - **PE** = 这个对象实际的那张记录面：列名 + `biz_name` + 一句业务含义（S）、取行规则（R）、锚点（A）；
  - **capabilities** = 对这个对象能做什么动作（anchor / guard / source）；
  - **PAS** = 两个业务对象怎么连；
  - **knowledge endpoints** = 这个对象相关的知识/文档在哪。
- **同一份 YAML，人机两读**：业务人员能读、能评、能改（尤其 L2/L3），服务端又能直接执行（视图契约/锚点/读法）。不需要"业务说一遍 → IT/本体工程师翻译成另一套模型"。
- **没有抽象本体负担**：业务对象不是悬空的 owl:Class，而是贴着真实记录面（表/列/行/锚）的视图；业务人员看到的就是自己每天用的记录与口径。

## 为什么和"业务人员主导"是一体的

- 读得懂 → 才谈得上**拥有/治理/迭代**（`governance-ownership.zh.md`、`sop-as-asset.zh.md`）；
- 业务语言 → L1 的 review 可以找业务方而不是只有 IT；L2/L3 业务可自决；
- 学术表述：*business-readable semantic layer* / *declarative business-vocabulary semantic contract*，对照 ER/relational schema、RDF/OWL ontology、knowledge graph triples 的"工程师中心"。
- 论文放 Design principles / Discussion；可引 end-user development、conceptual modeling / ontology usability、data mesh domain ownership。
