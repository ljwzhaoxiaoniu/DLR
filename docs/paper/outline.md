# Outline (working draft)

**Working title.** *Decoupled Logic Representation: Three-Level Semantic Modeling for LLM Data Agents*

**Target venue.** arXiv (cs.CL primary; cs.AI / cs.DB cross-list). Status: draft.

## Abstract (draft skeleton)

LLM data agents must bridge natural-language questions and heterogeneous structured sources. We argue the bottleneck is not only model capability or SQL generation but the absence of a governed semantic layer between data sources and agent prompts. We present TSM (Three-Level Semantic Modeling) and its data-source-level foundation DLR (Decoupled Logic Representation): logical entities (LE) and physical views (PE) anchored by ARCS and routed by PAS, complemented by a domain-consensus layer (L2) and a question-level SOP layer (L3). A scenario-package runtime serves the layers progressively through MCP tools and evaluates agents across multiple benchmarks. We report results and negative findings on benchmark leakage/hedging, and discuss when a semantic layer does and does not add value over a strong backbone model.

## Contributions (to finalize)

1. **Three-level semantic modeling (TSM)** with explicit admission criteria and layer ownership (L1 `dlr` / L2 `consensus` / L3 `sop`).
2. **DLR**: LE/PE decoupling, ARCS projection anchors, PAS semantic routing, PE-as-view-contract; **one unified template with two PE kinds — table PE and state PE** (`dlr-v2` unified schema; `dlr-state` is its state-PE profile; `dlr` v1 legacy) — **one mapping covering four fundamentally different benchmark classes** (unification plan: `notes/unified-template-plan.zh.md`). **Core highlight: PE = a non-materialized projection of physical tables (A/R/C/S; row space incl. unwind; public projection to LE).** See `notes/pe-projection.zh.md`.
3. **Progressive-disclosure, harness-agnostic interface**: MCP tool surface + scenario packages + status/eval harness; one semantic substrate across harnesses and models.
4. **Empirical study across four scenarios** with labelled protocols (sanctioned-only / tuned / assisted), efficiency/cost, and benchmark-governance findings (DataAgentBench #186).
   (Benchmark-incentive position → one Discussion paragraph, **not** a separate contribution.)

## Sections

1. **Introduction** — data/knowledge/API gaps; why prompts + schema dumps are insufficient; contributions.
2. **Related work** — text-to-SQL / NL2SQL, semantic layers and metrics layers, KG/ontology grounding, retrieval-augmented agents, tool protocols (MCP), agent evaluation.
3. **TSM: Three-Level Semantic Modeling** — levels, admission criteria, layered ownership, progressive disclosure, cross-layer conflict precedence.
4. **DLR: data-source-level modeling** — LE/PE, ARCS (A/R/S anchors), PAS relations, view contract & public attributes, row-level unwind, **one unified template (`dlr-v2`) with two PE kinds: table PE / state PE** (current `mapping_type` values: `dlr-v2` unified, `dlr-state` state-PE profile, `dlr` v1 legacy).
5. **System** — TSM Core Service (LanceDB + graph + embeddings), MCP server tools, DSH-based agent layer, scenario package contract, evaluation harness.
6. **Experiments** (main weight of the paper — expand)
   - 6.1 **Setup** — four scenarios (Table 1) + protocols and metric definitions per scenario; model (DeepSeek-V4.1-Flash) and harness (dsh); settings labels: sanctioned-only / tuned / assisted. **Unified-build result protocol (2026-12-25): after the `dlr-v2` consolidation, each reported scenario gets ONE fresh round on the unified build (single-round score, no 3/5-round averaging — multi-round means add nothing to the claim), reported side by side with the pre-migration archived result; single-round numbers carry a no-variance-estimate label. Planned: COB 754 cases × 1 round (~9–10 h, ≈175M tokens) vs archived JRA 753/754; bird 500 queries × 1 round (~3–5 h, ≈37M tokens) vs archived 500/500; Biz 50 × 1 round (long-horizon, costly — last / optional); DAB already done (bare 1 round 0.7000 vs full 0.9792 archived). COB smoke 2 cases already JRA 1.0 (boutique/admission/1, trainticket/runtime/1).**
   - 6.2 **E1a birdminidev — conflict adjudication without touching the assets (table QA, single store, 500 queries; unified template `dlr-v2` table PE)** — **framing: conflicting question / evidence (hints) / database (actual data) / gold, with NONE of the four modified** (data, evidence, question and gold stay original). Mechanism: the three-level precedence makes the conflict explicit and decidable — L1 states the source's actual facts (tables, columns, value domains), L2 carries domain conventions, L3 SOP arbitrates the question-level conflict (`disputes > L3 > L2 > source literal`); each defective question gets one L3 section stating the caliber to answer by, tagged `dataset issue` for the grader. Results: coverage 500/500; gold agreement PASS 426/500 (85.2%; UNCERTAIN 15, FAIL 59); SOP-adjudicated flips **🔁 74** (14.8%, dataset defects; 12-type typology: counting object, text-as-number, SQL precedence, join fan-out, time-series aggregation, denominator ambiguity, sign/direction, half condition, data gap/sample window, boolean inversion, evidence-vs-gold mismatch, ties) → **500/500 adjudicated correct**, 0 wrong / 0 pending; efficiency 6 steps · 10 tool calls · 73.3k tokens/query (median 55.9k). **No bare-model comparison here by design**: when gold itself is defective, a gold-scored bare arm would score against the broken reference — the claim is "correct answer under conflict", not "lift over bare". E1a + E1b (6.5) share one positioning (table QA): L1/L2 = clean rearrangement of the source; L3 SOP = fixing wrong answers and evidence.
   - 6.3 **E2 cloudopsbench (K8s RCA, 754 cases; unified template `dlr-v2` state PE)** — coverage 754/754; JRA 753/754 (99.9%) · CA 753 · FA 754 · ECR-closed 740 (98.1%); process MC 0.9956 · EOC 0.9801 · ECR 0.9814 · EE 0.2977; 16.1 steps · 232.5k tokens/case · cache-read 74%; six-metric comparison vs strongest of 10 public bare-model baselines (upstream README; different backbone — not a same-model ablation) (Table 3). **Attribution caveat: L3-SOP-heavy end of the seesaw — gains mainly from SOP + AGENTS operating layer; L1/L2 contribution limited; cite as evidence that L3 SOP can carry long-chain agentic RCA, not as L1/L2 value (no layer ablation).**
   - 6.4 **E3 bizagentbench (mixed asset ops, 50 long-horizon tasks, flagship; unified template `dlr-v2` state PE + capabilities)** — official knowledge tools replaced by `dlr_l1/l2/l3` (assisted setting); per-case best-of-runs ledger (not a 5-round mean): strict 44/50 (88%), G44/P48/F49, IF 4%; same-model paper baseline strict 43.3%; **clean 5-round trial pending** (fixed v35 store, L1/L2 freeze `l1l2-4eafa301`, full 50-section sop) — protocol in `notes/bizagentbench-flagship.zh.md`.
   - 6.5 **E1b dataagentbench (multi-store SQL, 54 queries; unified template `dlr-v2` table PE)** — **same positioning as E1a, DAB adds scale-out + the controlled two-arm comparison**: **bare control (same model + same dsh harness + dab-tools + official `db_description`/hints, NO semantic layer; 1 round × 54, all valid): macro 0.7000 (38/54)** vs **full three-level TSM (L1 + L2 + `sop_base` + 54-section SOP, archived 5 rounds): 0.9792 (265/270) → +0.2792 macro (+27.9 pp)** (Figure: `assets/charts/dataagentbench.svg`); sanctioned-only clean base 1 round macro 0.7567 (43/54) ≈ same-model public baselines 0.7530 (#176) / 74.2% (#144); incremental design: **base + L3 SOP only for the failing / unstable questions — stably-scoring questions get no per-question SOP** (per-question SOP is tuned, no longer accepted by DAB; paper-only analysis, labelled); historical tuned arm 0.9792 vs base 0.8052 (closed under DAB §2.2; historical label only); governance observations on PR #178 traces (130/270 review concerns, 102 passed; 105/237 passing multi-submit) (Table 4). L1/L2 value is carried by birdminidev + DAB; SOP's role = fixing wrong answers / evidence.
   - 6.6 **Efficiency & cost** — per-scenario steps / tool calls / tokens / cache-read (Table 5).
   - 6.7 **Missing experiments (decide before writing)** — unified-build single rounds for COB/bird (and optionally Biz) per the 6.1 protocol (archived results remain labelled as pre-migration); same-harness no-semantic-layer control for COB/Biz (DAB bare control **done**: 0.7000 → 0.9792; bird has no bare arm **by design** — gold-scored bare comparison is ill-posed on defective gold); multi-round variance not pursued for unified-build single rounds (explicitly labelled); verified external baselines.

### E1 writing plan — Table QA as two complementary questions (2026-12-25)

**E1a (birdminidev) — conflict adjudication without mutating assets.**
- *Claim sentence*: "We ask whether an agent can give the correct answer when the question, its evidence, the underlying database and the gold reference disagree — without modifying any of the four."
- *Formalization*: conflict quadruple (Q, E, D, G) = question, evidence (hints), database (actual data), gold. Conflict typology: 12 types grouped into families — **gold/reference defects** (counting object, text-as-number, SQL precedence, join fan-out, time-series aggregation, denominator ambiguity, sign/direction, half condition, boolean inversion, ties), **evidence defect** (evidence-vs-gold mismatch), **data-source gap** (missing partition / sample window). Family assignment is our paper-level grouping; the 12 types and example question ids are in `scenarios/birdminidev/DETAIL.md` (缺陷类型学).
- *Invariant*: Q, E, D, G stay original (no edits to data, evidence, question or gold) — the semantic layer is an external adjudication substrate, not a data repair.
- *Mechanism*: explicit cross-layer precedence `disputes > L3 > L2 > source literal`; L1 states source facts (lets the agent see "doc says <10, table says <100"), L2 domain conventions, L3 SOP = question-level rulings (one section per conflict question, caliber + required output form, tagged `dataset issue` for the grader); admission discipline: only conflicting / failing questions get a section.
- *Dual ledger (do not merge)*: ledger A = gold agreement: PASS 426/500 (85.2%), UNCERTAIN 15, FAIL 59. Ledger B = adjudicated correctness: **426 + 74 overturns (14.8%) = 500/500 correct, 0 wrong / 0 pending**; every overturn anchored to its L3 ruling, type and question id.
- *Why no bare-model arm*: with defective gold, a gold-scored bare arm scores against a broken reference (correct answers are marked wrong) — the claim is "correct answer under conflict", not "lift over bare".
- *Limitations to state*: rulings are author-written (mitigated by: published in `sop.md`, typed, assets untouched, per-question auditable); in enterprise deployment business owners author rulings (ties to SOP-as-asset); multi-round variance for bird not measured (numbers are latest-per-question snapshots on the final archived round).

**E1b (DataAgentBench) — controlled gain + scale-out generality.**
- *Claim sentence*: "With clean assets and an identical model and harness, we measure how much the three-level semantic layer adds over the bare model, and how far the same table-PE template generalizes across heterogeneous stores."
- Two-arm numbers (Figure `assets/charts/dataagentbench.svg`, Table 7): bare control 0.7000 (38/54, 1 round, all valid) → full three-level 0.9792 (265/270, 5 archived rounds) = +0.2792 (+27.9 pp); sanctioned-only clean base 0.7567 (43/54, 1 round) ≈ published same-model untuned baselines 0.7530 (#176) / 74.2% (#144); template spans SQLite / DuckDB / PostgreSQL / MongoDB (multi-database `databases` map, `source.{table_id, db_name, db_type}` + dialect `query_hint`, attribute `binding: column | field`).
- Boundary: when rules allow only restating the official descriptions, the semantic layer collapses to the bare baseline (0.7567 ≈ 0.7000–0.753) → the gain comes from modeling conventions + arbitration, not schema transcription; governance observations issue #186.

**Shared framing sentence (abstract/contributions)**: *The semantic layer serves two roles that benchmarks usually conflate: on conflicting assets it is an adjudication layer that yields correct answers while leaving data, evidence, questions and gold untouched (BIRD: 500/500, 74 dataset-defect overturns); on clean assets it is a navigation and convention layer whose contribution we isolate with a controlled two-arm comparison (DAB: bare 0.700 → full three-level 0.979) and whose template spans four DBMSes.*

7. **Discussion** — when semantic layers help; model-capability confounds; layered attribution (COB is L3-SOP-heavy: gains mainly from SOP + AGENTS layer, not evidence of L1/L2 value); benchmark incentive design: under compliance, zero harness-code intrusion + fewer, business-friendly prompts (generalization is the point of a semantic layer; otherwise a stovepipe agent suffices), with CloudOpsBench and BizAgentBench as positive guidance and DataAgentBench as a cautionary case (`notes/benchmark-incentives.zh.md`).
8. **Limitations & Ethics** — failure modes, leakage, variance, reproducibility.
9. **Conclusion**.

## Figures / tables (planned)

- Fig. 1 — TSM three levels + data flow.
- Fig. 2 — DLR LE/PE + ARCS/PAS + progressive disclosure tool path.
- Fig. 3 — TSM Core Service / DSH architecture.
- Fig. 4 — BIRD conflict adjudication: conflict quadruple (Q, E, D, G) with precedence, and the dual ledger (426 gold-consistent + 74 adjudicated overturns = 500/500).
- Table 1 — scenario matrix (sources, layers, tools, scale).
- Table 2 — main results per scenario (protocol labels: best / latest / clean).
- Table 3 — CloudOpsBench six-metric comparison vs strongest bare-model baselines (different-backbone caveat).
- Table 4 — DataAgentBench study: clean vs tuned vs baseline; hedging trace statistics.
- Table 5 — efficiency: steps / tool calls / tokens / cache-read per scenario.
- Table 6 — BIRD conflict typology: 12 defect types → conflict family, example question ids, ruling anchor (`sop.md` section).
- Table 7 — DataAgentBench controlled two-arm: bare 0.7000 (1 round) / sanctioned-only clean 0.7567 (1 round) / full three-level 0.9792 (5 rounds) + published same-model untuned refs (0.7530, 74.2%); chart `assets/charts/dataagentbench.svg`.

## 说理 vs 实验：取舍（2026-12-24 用户反馈）

用户："这样论文的内容就太多了 说理的东西多 实验的部分有点儿偏少了。"

- **实验为主**：§6 展开为全文最重的一节（E1–E4 + 效率 + 缺失实验清单）；主结果数字以场景包留档为准。
- **说理收敛**：`notes/` 的 13 篇观点笔记不逐条进主文——主文只保留支撑方法设计的几条，其余压成 Discussion 一两句、进 Appendix，或不写：
  - 进主文设计节（§3–5）：`pe-projection` · `le-flat-multi-pe` · `grounded-le-attributes` · `l1l2-core-l3-light-trace`（准入）· `business-readable-view`（业务亲和提示词）；
  - 进 Discussion（短段落）：`benchmark-incentives`（立场一句 + 缺口一句）· `scenario-spectrum`（setup 铺垫）· `from-sql-to-problem-solving`（动机）；
  - Discussion/Outlook 一两句或 Appendix：`governance-ownership` · `sop-as-asset` · `one-base-many-harnesses-rsi` · `knowledge-rag`。
- 贡献 5 → 4 条（benchmark 立场不单列为贡献）。
- **四场景角色（2026-12-24）**：bird + DAB = 同一模式（L1/L2 干净的原始信息重排；L3 SOP = 对错误的补充）；COB = 形态完备 + 层重随 workload 跷跷板（`dlr-state`，L3-heavy 证据链判分）；Biz = 更综合的问题（数据 + API + 知识 + 改状态 + 确定性 G/P/F，旗舰）。详见 `notes/scenario-spectrum.zh.md` §四场景叙事分工（其中 COB 观点为拟定、待确认）。

## Open items

- **Flagship evidence = BizAgentBench** (`notes/bizagentbench-flagship.zh.md`): semantic model replaces a document KB; best-of-round 44/50 (88%) currently, **clean 5-round trial planned (not yet run)** before citing a headline number.
- Decide scope of DAB section (clean baseline + #186 observations; avoid overclaiming) — **keep it compressed; incremental on the clean base: add L3 only for failing / unstable questions, no per-question SOP for stably-scoring ones** (user 2026-12-24; see `notes/scenario-spectrum.zh.md` 分层归因).
- State the benchmark-incentive position in Discussion (`notes/benchmark-incentives.zh.md`): compliance is necessary, not sufficient — first encourage zero intrusion into harness code, second fewer, business-friendly prompts; generalization is what semantic layers pursue. COB and BizAgentBench as positive examples.
- Call for semantic-layer benchmarks (`notes/benchmark-incentives.zh.md` §现实): no existing benchmark is designed to measure a semantic layer; COB/BizAgentBench are task-level benchmarks and the closest positive guidance, not clean measurements of semantic-layer value — state this gap explicitly in Discussion & Limitations.
- **Unified template implementation** (`notes/unified-template-plan.zh.md`): absorb `dlr-state` (and optionally v1 `dlr`) into the unified `dlr-v2` template in code — phases 0–5, small commits; core contribution claim.
- Collect verified baselines and per-scenario protocols.
- Reference list / `refs.bib`.
