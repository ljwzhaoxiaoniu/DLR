# 论文工作台 —— TSM / DLR（arXiv）

**TSM（三级语义建模）** 与 **DLR（Decoupled Logic Representation）** arXiv 稿件的写作目录。

状态：留痕版 / 预印本归档 —— 2026-12-27 冻结；2026-12-29 修订（措辞、run provenance、§6.6 建模工作量记账；成绩数字未变），公开发布留痕，非投稿。

## 目录

| 路径 | 用途 |
|---|---|
| [outline.md](outline.md) | 工作大纲：题目、摘要、贡献、章节、计划图表 |
| [paper-argument-map.md](paper-argument-map.md) | 论文论证地图：题目与核心论点、研究问题、贡献与形式化定义、实验证明边界、待补实验与文献 |
| [manuscript.md](manuscript.md) | 正文初稿（Markdown，英文）：摘要、§1–§9、Table 1–8、图位 — 按论证地图写 |
| [claims-evidence.md](claims-evidence.md) | 主张 → 证据台账；每个数字主张必须指向场景结果或留档产物 |
| `figures/` | 图表源文件与导出（SVG/PDF）；见 `figures/README.md` |
| [refs.bib](refs.bib) | 正文引用 key 的 BibTeX 条目（见 Appendix B） |

## 规矩

- 正文英文；规划/笔记可双语。
- 每个上报数字都必须能从场景包或已提交/归档产物复现——不手抄“最好一轮”的数字。
- 如实标注实验设置：sanctioned 输入 vs tuned / 超 hint 知识必须区分（参见 `ucbepic/DataAgentBench#186`）。
- 术语保持一致：L1 = `dlr`（数据源级）、L2 = `consensus`（领域共识级）、L3 = `sop`（业务逻辑级）。
