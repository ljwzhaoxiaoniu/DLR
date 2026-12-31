# Outline (working draft)

**Working title (A, recommended 2026-12-27).** *Three-Level Semantic Modeling for LLM Agents: Decoupled Representation, Semantic Governance, and Progressive Disclosure*

**Alternatives.** **B** *Decoupled Logic Representation for LLM Data Agents: A Unified Semantic Substrate for Heterogeneous Data Sources* · **C** *Semantic Governance for LLM Data Agents: From Data Representation to Task-Level Arbitration* · earlier working title: *Decoupled Logic Representation: Three-Level Semantic Modeling for LLM Data Agents*.

**Publication mode.** Archival preprint / provenance release (public record — not a venue submission); Phase 1 draft 2026-12-29 (verification passes dated 2026-12-27). **Venue note.** If posted, arXiv (cs.CL primary; cs.AI / cs.DB cross-list).

**Companions.** [`paper-argument-map.md`](paper-argument-map.md) — the writing contract (title, thesis, RQs, contributions, formal definitions, claim boundaries, experiment priorities); [`manuscript.md`](manuscript.md) — first full draft (Markdown, English); [`claims-evidence.md`](claims-evidence.md) — claim → evidence ledger; the claim IDs (C1–C13) cited below are defined there and are the single source of truth for numbers (**C# = claim ID, never a contribution**). [`notes/`](notes/) — design viewpoints and scenario decisions. `figures/` — figure sources/exports. `assets/charts/` — result charts. **Source-of-truth order:** `claims-evidence.md` → `paper-argument-map.md` → `outline.md` (one-way sync before freeze).

> **Update record (2026-12-29).** Synced to the Phase 1 rewrite: four RQs (Representation / Governance / Progressive Delivery / Framework Portability); experiment roles E1 birdminidev · E2 DataAgentBench · E3 CloudOpsBench · BizAgentBench native-harness case · E4 cross-framework protocol (results pending); §6 sections 6.1–6.8 as in `manuscript.md`; tables 1–7 with the DAB split into 4a/4b. Where wording differs, `claims-evidence.md` → `paper-argument-map.md` govern.

**Core thesis.**

> LLM agents in business systems need more than schema descriptions and retrieval context. They need a governed semantic substrate that separates source-level representation, domain-level consensus, and task-level procedures, while preserving explicit ownership, provenance, and conflict resolution.

**Positioning.** Not "a new data agent": the research question is upstream of schema reading and SQL generation. DLR is the representation foundation; TSM is the governance method; progressive disclosure is the delivery mechanism; the agent is the consumer.

## Shared framing (abstract & contributions)

> The semantic layer serves two roles that benchmarks usually conflate: on conflicting assets it is an adjudication layer that yields an auditable answer under the author-written rulings while leaving data, evidence, questions and gold untouched (BIRD: 426/500 gold agreement; 500/500 adjudicated agreement after 74 overturns, no independent blind audit); on clean assets it is a navigation and convention layer — the DAB arms are one-round bare, one-round sanctioned-only and a five-round tuned historical arm, and the observed differences are not treated as a causal effect; the same table-PE template spans four DBMSes.

## Abstract (draft skeleton)

LLM agents in business systems must answer questions and complete tasks over far more than clean tables: relational data, system state, API capabilities and policy documents coexist, each with its own owner, vocabulary and change rhythm. Data question answering is only the narrowest case; stateful diagnosis and integrated business operations need the same substrate to carry procedures, capabilities and actions. A working hypothesis is that a flat context assembled from schema descriptions and retrieved documents scales poorly: wording and conventions are mixed with source facts, conflicting assets have no adjudicator, and context is finite while the search space is not. We present TSM (Three-Level Semantic Modeling) and its data-source-level foundation DLR (Decoupled Logic Representation): logical entities (LE) and physical views (PE) anchored by ARCS and routed by PAS, complemented by a domain-consensus layer (L2) and a question-level SOP layer (L3). One unified template (table PE / state PE) covers four scenario classes. A scenario-package runtime serves the layers progressively through MCP tools and evaluates agents across four benchmark scenarios (conflict adjudication, multi-store navigation, stateful diagnosis, integrated mixed-asset operations), plus an E4 cross-framework portability study under a frozen semantic contract (`dsh`, Jiuwen, AgentScope; results reported after the fixed-protocol runs complete). We report per-scenario results under protocol labels and state six boundaries of the evidence: no complete layer ablation, targeted SOP refinement in some experiments, missing no-semantic-layer controls for two scenarios, no multi-round variance estimate, no benchmark designed to measure a semantic layer, and cross-framework evidence bounded to the frameworks and adapters actually run.

## Contributions (4)

> Contributions are numbered **1–4** (not C1–C4) to avoid collision with claim IDs C1–C13. Formal definitions and per-contribution "must not claim" bounds are in [`paper-argument-map.md`](paper-argument-map.md) §3–§4.

1. **Three-Level Semantic Modeling (TSM)** — L1 data-source level (`dlr`) / L2 domain-consensus level (`consensus`) / L3 task-SOP level (`sop`), with admission criteria, knowledge ownership, conflict precedence (`disputes > L3 > L2 > source literal`), and progressive disclosure.
2. **Decoupled Logic Representation (DLR)** — LE/PE decoupling, ARCS projection anchors, PAS semantic routing, PE-as-view-contract; **one unified template (`dlr-v2`) with two PE kinds — table PE and state PE** (`dlr-state` = state-PE profile read alias; `dlr` v1 = legacy). **Core highlight: PE = a non-materialized projection of physical tables** — ⟨T, A, R, C, S⟩ (table space incl. homogeneous table families · anchor · row space incl. unwind · columns · semantics), with public projection to LE. See `notes/pe-projection.zh.md`, `notes/unified-template-plan.zh.md`.
3. **Progressive Semantic Delivery Architecture** — MCP-based semantic service interface + Scenario Package mechanism; layers delivered progressively (recall → PE mapping → L2/L3 lookup) with a profile-dependent tool surface and a thin adapter contract. Framework-specific work is confined to the adapter; the upstream loop is unedited. Cross-framework consumption is the E4 empirical question, not an assumed architectural property.
4. **Cross-Scenario and Cross-Framework Empirical Study** — four heterogeneous scenarios answering different questions: conflict adjudication (birdminidev), data navigation (DataAgentBench), stateful fault diagnosis (CloudOpsBench), integrated mixed-asset long-horizon operations (BizAgentBench, native harness); plus E4, a three-scenario three-framework portability study under a frozen semantic contract; performance, cost, and applicability boundaries; benchmark-governance findings (DataAgentBench #186).
   *Benchmark-incentive position → one Discussion paragraph, not a separate contribution.*

## Section outline

1. **Introduction** — data / knowledge / API gaps; why flat schema-dump + retrieval context scales poorly; working hypothesis, not an established causal claim; **four research questions** — RQ1 unified navigable logical representation over heterogeneous sources (DLR) · RQ2 governance of knowledge levels, ownership, precedence, correction and audit (TSM) · RQ3 progressive delivery through a layered, profile-dependent tool face · RQ4 cross-framework portability under a frozen semantic contract (E4); contributions.
2. **Related work** — text-to-SQL / NL2SQL; OBDA / declarative mapping; semantic layers and metrics layers; KG / ontology grounding; retrieval-augmented agents; tool protocols (MCP); agent evaluation.
3. **Three-Level Semantic Modeling (TSM)** (C1) — L1/L2/L3 by owner and change rhythm; admission criteria (four-question classification; L3 on-demand admission, two admitted cases); layered ownership; progressive disclosure; cross-layer conflict precedence (`disputes > L3 > L2 > source literal`; `disputes` = recorded adjudication / governance mechanism, **not a fourth layer**); the **knowledge governance model** — Layer · Owner · Scope · Source · Admission · Version · Precedence · Audit, each grounded in current artifacts (status table in `paper-argument-map.md` §4.1). **Mark implementation status per attribute in the main text** (implemented / partial / design principle): `Owner` = design principle, `Version` = external snapshots (git / freeze refs), `Audit` = no independent review yet — do not over-formalize.
4. **Decoupled Logic Representation (DLR)** (C2) — LE/PE; ARCS (A anchor · R row space incl. unwind · C columns · S semantics) + table space T; PAS relations; view contract & public attributes; row-level unwind; grounded attributes (column · field · observation · derived) and public/private/unmapped visibility; **one unified template `dlr-v2` with two PE kinds: table PE (`physical_table_id`) / state PE (`resource`)** (`dlr-state` = state-PE profile, `dlr` v1 = legacy). Worked example in §4.5. Design principles from `notes/`: `pe-projection` · `le-flat-multi-pe` · `grounded-le-attributes` · `business-readable-view`.
5. **System Architecture** (C3, C4) — TSM Core Service (LanceDB + graph + embeddings); MCP server tools (tool surface by profile: table/mixed 8, state 3; v1 `dlr` 7; DAB trims `execute_sql` → 7); adapter contract + AGENTS operating layer; scenario package contract; evaluation harness. Cross-framework consumption is tested by E4 (§6.5), not assumed.
6. **Experimental Evaluation** (heaviest section — detailed plan below) — 6.1 Setup · 6.2 E1 birdminidev adjudication / E2 DataAgentBench navigation and controlled arms · 6.3 E3 CloudOpsBench stateful diagnosis · 6.4 BizAgentBench native-harness integrated operations · 6.5 E4 cross-framework portability · 6.6 Efficiency & cost · 6.7 Modeling effort · 6.8 Boundaries and deferred work.
7. **Discussion** — when semantic layers help; model-capability confounds; layered attribution (COB is L3-SOP-heavy: gains mainly from SOP + AGENTS layer, not evidence of L1/L2 value); benchmark incentive position: compliance is necessary, not sufficient — (i) no upstream-loop modification, adapter cost reported rather than claimed as zero intrusion, (ii) fewer, business-friendly prompts; generalization is what a semantic layer pursues (otherwise a stovepipe agent suffices); COB and BizAgentBench as positive guidance, DataAgentBench as cautionary case (`notes/benchmark-incentives.zh.md`), including the benchmark leakage/hedging observations (issue #186); call for semantic-layer benchmarks; outlook pointers (`governance-ownership`, `sop-as-asset`, `one-base-many-harnesses-rsi`, `l1l2-core-l3-light-trace`).
8. **Limitations & Ethics** — the six limitations (see `paper-argument-map.md` §7): (1) no complete layer ablation; (2) targeted SOP refinement in some experiments; (3) missing no-semantic-layer controls for COB and Biz; (4) no multi-round variance estimate; (5) no benchmark designed for semantic layers; (6) E4 evidence bounded to frameworks/adapters actually run. Plus failure modes, leakage, reproducibility.
9. **Conclusion** — answer RQ1–RQ4 with boundaries.

**Appendices (planned)** — scenario package details (layer counts, tool surfaces); reproduction / trace bundles per scenario; design notes not in the main text (`governance-ownership`, `sop-as-asset`, `one-base-many-harnesses-rsi`, `knowledge-rag`).

## §6 Experimental Evaluation — detailed plan

**Experiment roles at a glance.** Each experiment answers a different question — not four repeats of "TSM works" (claim boundaries in `paper-argument-map.md` §4.4).

| Exp | Scenario (PE kind) | Question | Headline evidence |
|---|---|---|---|
| E1 | birdminidev (table PE) | Can semantics arbitrate? | 426/500 gold agreement + 74 author-written adjudicated overturns (13 types, 31 of 74 named) = 500/500 adjudicated agreement; assets untouched; no blind audit |
| E2 | DataAgentBench (table PE) | How do the bare and sanctioned-only arms compare in the controlled one-round setting? | 4a: bare 0.7000 · 38/54 vs clean 0.7567 · 43/54 (1 round each); 4b: archived five-round tuned 0.9792 · 265/270, historical trace not a controlled pair; observed differences, not causal |
| E3 | CloudOpsBench (state PE) | Can class-level SOP support stateful reasoning? | JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734; after SOP revision + targeted re-runs |
| Biz | BizAgentBench (state PE + capabilities) | Can the system support integrated operations in a native harness? | 35/50 → 42/50 → 45/50 (90%) · G45/P48/F50 · IF 4%; excluded from E4 |
| E4 | bird / DAB / COB × dsh / Jiuwen / AgentScope | Is the frozen semantic contract consumable across frameworks? | Protocol fixed; results, compliance records, footprint and adapter cost pending the fixed-protocol runs |

*Macro Pass@1 = stratified mean over the 12 DataAgentBench datasets; raw pass = trial pass count (not equal to the macro score).*

### 6.1 Setup

- **Scenarios (Table 1).** birdminidev — table QA, one semantic store, 11 SQLite databases, 500 queries · DataAgentBench — multi-store SQL, 12 datasets / 54 queries / 9 domains / 4 DBMSes (SQLite, DuckDB, PostgreSQL, MongoDB) · CloudOpsBench — K8s RCA, 754 cases, 2 systems, 12 families / 57 fault types, state/JSON observation surfaces · BizAgentBench — mixed assets (data + API + knowledge) with state change, 50 long-horizon tasks (Operations Desk 30 + PSP 20).
- **Protocol labels.** sanctioned-only / tuned / assisted — never mixed in one number.
- **Model & harness.** DeepSeek-V4.1-Flash via dsh; same harness across scenarios; the semantic layer attaches only through MCP (no harness-code intrusion).
- **Metric definitions per scenario** — see `docs/eval.zh.md` §五 and the scenario READMEs.
- **Unified-build reporting protocol (2026-12-25).** After the `dlr-v2` consolidation, each reported scenario gets ONE fresh round on the unified build (single-round score, no 3/5-round averaging — multi-round means add nothing to the claim), reported side by side with the pre-migration archived result; single-round numbers carry a no-variance-estimate label. All four scenarios are done (see 6.8).

### 6.2 Table QA: E1 birdminidev / E2 DataAgentBench (table PE; `dlr-v2`)

birdminidev + DataAgentBench form one evidence line (table PE). **E1 (bird)** answers *Can semantics arbitrate?* (semantic conflict adjudication, single-store scale); **E2 (DAB)** answers *How do the bare and sanctioned-only arms compare in the controlled one-round setting?* (multi-store generality + the controlled bare arm); the five-round tuned trace is a separate historical arm. Shared positioning: L1/L2 = clean rearrangement of the source; L3 SOP = fixing wrong answers and evidence.

#### 6.2.1 E1 — birdminidev: semantic conflict adjudication without touching the assets (C5)

- **Claim sentence.** "We ask whether an agent can give the correct answer when the question, its evidence, the underlying database and the gold reference disagree — without modifying any of the four."
- **Formalization.** Conflict quadruple (Q, E, D, G) = question, evidence (hints), database (actual data), gold. Conflict typology: **13 types** (the unified-build round added type/dimension mismatch, q1404), grouped into families — **gold/reference defects** (counting object, text-as-number, SQL precedence, join fan-out, time-series aggregation, denominator ambiguity, sign/direction, half condition, boolean inversion, ties, type/dimension mismatch), **evidence defect** (evidence-vs-gold mismatch), **data-source gap** (missing partition / sample window). **Coverage: the typology names 31 of the 74 final-ledger overturns (q416 named twice → 32 assignments); 43 carry only the ledger tag + L3 anchor; Ties and evidence-versus-gold mismatch name no final-ledger question.** Family assignment is paper-level grouping; types and named question ids are in `scenarios/birdminidev/DETAIL.md` (缺陷类型学) and the audit trail `docs/paper/bird-adjudication-audit.md` (Appendix A).
- **Invariant.** Q, E, D, G stay original (no edits to data, evidence, question or gold) — the semantic layer is an external adjudication substrate, not a data repair.
- **Mechanism.** Explicit cross-layer precedence `disputes > L3 > L2 > source literal`; L1 states source facts (lets the agent see "doc says <10, table says <100"), L2 domain conventions, L3 SOP = question-level rulings (one section per conflict question: caliber + required output form; ledger tag in `sop.md`: `dataset issue` 72 of 74, `hard question` only for q27/q1124; answer following a ruling recorded as overturned); admission discipline — only conflicting / failing questions get a section.
- **Dual ledger (do not merge).**
  - Ledger A — gold agreement: PASS 426/500 (85.2%), UNCERTAIN 15, FAIL 59.
  - Ledger B — adjudicated agreement with author-written rulings: 426 + 74 overturns (14.8%) = 500/500 in the closed ledger, 0 wrong / 0 pending; 74/74 anchored to its L3 ruling and question id (ledger tag: dataset issue 72 / hard question only 2; 31 named under a conflict type); conformity to rulings, not independently verified accuracy.
- **Unified-build verification (2026-12-25).** Single round 500 q on `dlr-v2` (L1/L2 unchanged): 485/500 (✅ 412 + 🔁 73, ❌ 6, ⚠️ 9) → 3 grader-artifact fixes (no model call) → 488/500 → 10 new + 2 amended L3 SOP sections + second pass on the 12 affected questions (≤2 passes/question) → 12/12 correct → **426 + 74 = 500/500, same tally** (flip set swaps one question: q1501 → ✅, q1404 → 🔁 new type/dimension mismatch). Trace: `scenarios/birdminidev/results/bird_unified_traces.tar.gz`; old v1 three-level + archived traces: `results/bird_v1_three_level_traces.tar.gz`.
- **Efficiency.** 6.1 steps · 9.3 tool calls · 69.5k tokens/query (median 60.5k).
- **Why no bare-model arm.** With defective gold, a gold-scored bare arm scores against a broken reference (correct answers marked wrong) — the claim is "correct answer under conflict", not "lift over bare" (the controlled bare arm is E2).
- **Limitations to state.** Rulings are author-written (mitigated by: published in `sop.md`, typed, assets untouched, per-question auditable); in enterprise deployment business owners author rulings (ties to SOP-as-asset); multi-round variance for bird not measured.

#### 6.2.2 E2 — DataAgentBench: controlled one-round comparison + scale-out generality (C9b; also C8, C9, C10)

- **Claim sentence.** "With clean assets and an identical model and harness, how do the bare and sanctioned-only arms compare, and how far does the same table-PE template generalize across heterogeneous stores?"
- **Arms (Table 4a controlled one-round; Table 4b archived tuned trace; chart `assets/charts/dataagentbench.svg`).**
  - **bare control** — same model + same dsh harness + dab-tools + official `db_description` / hints, **no semantic layer**: macro **0.7000** · raw **38/54** (70.4%); 1 round × 54, all valid.
  - **sanctioned-only clean base** — clean three-level, 1 round: macro **0.7567** · raw **43/54** (79.6%) ≈ published same-model untuned baselines 0.7530 (#176 FinDA, 5 runs) / 74.2% (#144 data-agent).
  - **full three-level TSM** — L1 + L2 + `sop_base` + 54-section SOP, archived 5 rounds (53/54 each round): macro **0.9792** · raw **265/270** (98.1%); reported in 4b as a historical trace, not a controlled pair with 4a; bare-to-tuned difference 0.2792 (+27.9 pp) is observed, not causal.
  - **historical tuned arm** — base macro 0.8052 / tuned macro 0.9792; rejected under DAB §2.2 (PR #179/#180) — labelled historical only.
- **Generality.** The same template spans SQLite / DuckDB / PostgreSQL / MongoDB (`databases` map, `source.{table_id, db_name, db_type}` + dialect `query_hint`, attribute `binding: column | field`).
- **Three findings to highlight.** (1) Reorganizing schema information alone yields limited gain (sanctioned-only clean base macro 0.7567 vs bare 0.7000, both 1 round; ≈ same-model untuned baselines 0.7530 / 74.2%); (2) domain consensus and business conventions may add value; (3) task-level SOP can further improve particular questions — (2) and (3) are **not layer-isolated** (clean base and tuned are independent modeling sets; no ablation).
- **Boundary.** When rules allow only restating the official descriptions, the semantic layer collapses to the bare baseline (macro 0.7567 ≈ 0.7000–0.753) → the gain comes from modeling conventions + arbitration, not schema transcription.
- **Incremental design (paper-only analysis, labelled).** Base + L3 SOP only for the failing / unstable questions; stably-scoring questions get no per-question SOP (per-question SOP is tuned, no longer accepted by DAB).
- **Governance observations (Table 5).** PR #178 traces: 130/270 review concerns, 102 passed; 105/237 passing multi-submit; PANCANCER q1 5/5 revised after review; issue #186 (verified 2026-12-27).
- **Caveats.** The +27.9 pp gap is an **observed score difference, not a strict causal effect** (bare 1 round vs full 5 archived rounds; clean base and tuned are independent modeling sets); bare and clean base are 1 round; full is 5 archived rounds. C9b verified 2026-12-27 via `eval/summarize.mjs` (bare macro 0.69995 · raw 38/54; clean base 0.75668 · raw 43/54; tuned 0.97917 · raw 265/270); public baselines verified via issue #186 §1.

### 6.3 E3 — CloudOpsBench (K8s RCA, 754 cases; state PE) (C6)

*Question: Can SOP support stateful reasoning?*

- **Setting.** K8s RCA, 754 cases, 2 systems (boutique / trainticket); unified template `dlr-v2` **state PE**; state-profile tool surface (3 tools); deterministic scoring (CA / FA / JRA; MC / EOC / ECR / EE).
- **Highlights.** State PE representational capability for non-relational observation surfaces; L3 SOP (class-level, 5 sections over 754 cases) supports fault classification and resolution paths; complex evidence chains and closure verification (MC / EOC / ECR / EE). Results are after SOP revision + targeted re-runs (labelled).
- **Unified-build single round (2026-12-26, frozen knowledge).** Coverage 754/754; 754 × 1 round, 171.6M tokens (~3.6 h at 5 concurrency; 227.6k tokens/case; cache-read 73.5%).
  - raw: JRA 731/754 (96.95%) · CA 747 · FA 732 · ECR-closed 733 (97.2%); process MC 0.9909 · EOC 0.9647 · ECR 0.9721.
  - after an L3 SOP scheduling-branch revision (per-blocker classification incl. `node_affinity_mismatch` / `pod_anti_affinity_conflict`; baseline-master `unschedulable` line no longer decisive; closure reads with namespace) + second pass on 13 failures (+7 regression anchors, zero regression) + third pass on 6 closure cases:
  - **final: JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%); process MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974 · 16.1 steps.**
- **Pre-migration archived 190-round ledger.** JRA 753/754 (99.9%) · CA 753 · FA 754 · ECR-closed 740 (98.1%); process MC 0.9956 · EOC 0.9801 · ECR 0.9814 · EE 0.2977; 16.1 steps · 232.5k tokens/case · cache-read 74%.
- **External reference (prose, not a controlled table).** Six-metric comparison vs the strongest of 10 public bare-model baselines (verified 2026-12-27 from `Dataset/Cloud-OpsBench/README.md`: 10 models × 2 systems, weighted 550/204 best-of-10 — CA 0.829 · FA 0.754 · JRA 0.725 · MC 0.708 · EOC 0.659 · ECR 0.382; different backbone — not a same-model ablation).
- **Attribution caveat.** L3-SOP-heavy end of the seesaw: gains mainly from SOP + AGENTS operating layer; L1/L2 contribution limited; cite as evidence that L3 SOP can carry long-chain agentic RCA, not as L1/L2 value (no layer ablation).
- **Trace.** `scenarios/cloudopsbench/results/cob_unified_traces.tar.gz`.

### 6.4 BizAgentBench (mixed asset ops, 50 long-horizon tasks; native-harness case) (C7)

*Question: Can the system support integrated operations?*

- **Setting.** Mixed assets (data + API + knowledge) with state change; unified template `dlr-v2` state PE + capabilities; official knowledge tools (`search_knowledge` / `read_document`, 789 documents, 621 searchable) replaced by `dlr_l1/l2/l3` (assisted setting); deterministic G/P/F verifier (strict = G∧P∧F, IF = 1−P∧F); 404 collections / 3,121 records / 601 capabilities.
- **Unified-build single-store final ledger (2026-12-26).** **strict 45/50 (90%) · G45 · P48 · F50 · P∧F 48 · IF 4%**.
- **Protocol (strict cases never re-run; L1/L2 unchanged).**
  1. initial 50 × 1 round: 35/50 (70%; G36/P45/F47, IF 10%);
  2. revise 13 L3 SOP sections + 2 AGENTS tool-discipline rules + targeted second pass on 15 non-strict cases (7 flips: 015, 018, 023, 028, 031, 043, 048) → merged 42/50 (84%);
  3. refine L3 SOP + targeted third pass on the remaining 8 (3 flips: 011, 014, 025) → merged **45/50 (90%)**.
- **Remaining 5 non-strict (all G-dimension).** 006, 012, 022, 032, 050.
- **Comparison.** Pre-migration best-of-runs 44/50 (88%; G44/P48/F49, IF 4%); same-model paper baseline strict 43.3% (arXiv:2610.20424 — verified 2026-12-27 from the paper HTML table: DeepSeek-V4.1-Flash G 46.7 / P 92.0 / F 96.7 / IF 9.3 / strict 43.3; 3 runs per task); **not** a 3/5-round mean; **not** one-shot generalization on an independent test set (result of targeted L3/AGENTS refinement on non-strict cases only).
- **Efficiency.** 253.8 steps · 205.4 tool calls · 10.42M tokens/task (mean).
- **Trace.** `scenarios/bizagentbench/results/biz_unified_traces.tar.gz` (49 MB; 50 + 15 + 8 runs, per-pass knowledge snapshots, `final_ledger.csv`, `ledger_all_runs.csv`); protocol in `notes/bizagentbench-flagship.zh.md`.

### 6.5 E4 — Cross-framework portability (protocol fixed; results pending)

*Placeholder — the full plan is `manuscript.md` §6.5.*

- **Matrix.** birdminidev / DataAgentBench / CloudOpsBench × `dsh` (existing original-framework results; not a matched control) · Jiuwen (planned full single run) · AgentScope (planned full single run); BizAgentBench stays on its native harness and is excluded from the matrix.
- **Frozen.** Representation, governance structure and assets held fixed; allowed changes limited to thin framework adapters, MCP/tool registration and parameter/return conversion; two controls: presentation equivalence and semantic-consumption compliance.
- **Metrics (six categories, per scenario, not a three-scenario average).** Task performance · runtime reliability · reasoning footprint · semantic compliance · integration cost · intervention.
- **Status.** Protocol fixed before the runs; no score, compliance rate or adapter-cost number is reported until the Jiuwen and AgentScope traces are archived.

### 6.6 Efficiency & cost (Table 6)

Columns: steps · tool calls · tokens · cache-read, per scenario.

| Scenario | Steps | Tool calls | Tokens | Notes |
|---|---:|---:|---:|---|
| birdminidev | 6.1 | 9.3 | 69.5k / query (median 60.5k) | ledger mean |
| CloudOpsBench | 16.1 | 16.1* | 227.6k / case (median 183.7k); cache-read 73% | dedupe-take-latest ledger (`results/STATS.md`); unified single round cache-read 73.5% |
| BizAgentBench | 253.8 | 205.4 | 10.42M / task | unified-build ledger, mean |
| DataAgentBench — bare (r1) | 17.98 | 23.44 | 461.3k / query (median 285.7k); cache-read 91.9% | trace ndjson, 54 runs |
| DataAgentBench — clean base (r1) | 18.69 | 28.02 | 638.6k / query (median 480.1k); cache-read 92.8% | trace ndjson, 54 runs |
| DataAgentBench — full three-level (r1–r5) | 11.63 | 16.44 | 333.3k / query (median 209.7k); cache-read 91.7% | trace ndjson, pooled 270 runs |

\* Upstream Cloud-OpsBench defines `Steps` as total tool invocations (no separate LLM-step count). DataAgentBench cost fields are derived from trace `*_dlr.ndjson` (`status.usage.totalTokens` summed over steps; `step_start` events = steps; `tool_call` events = tool calls; 1 round per arm unless noted). COB tokens/cache-read from `scenarios/cloudopsbench/results/STATS.md`.

### 6.7 Modeling effort (Table 7)

*Placeholder — the full table is `manuscript.md` §6.7, Table 7 (frozen unified-build artifacts).*

- **Dimensions.** L1 source (files · lines) · L2 consensus entries · L3 SOP (sections · lines) · `AGENTS.md` lines · source intrusion (none in all four) · harness intrusion · agent-behavior adaptation · integration surface · post-round knowledge fitting.
- **Caliber.** Author person-hours were not logged; asset size is a static scale proxy, not a person-hour estimate. Runtime cost is Table 6 (§6.6); this section reports the static modeling-effort and intrusion surface.
- **Fit of L3 sections to workloads.** Reported along five dimensions (coverage, specificity, knowledge density, refinement history, asset stability), not a single sections-per-question ratio; E4 checks asset stability.

### 6.8 Boundaries and deferred work

- **Unified-build single rounds — DONE for all four scenarios:** bird 500/500 = 426 + 74; COB 744/754 = 98.67% after SOP revision + targeted re-runs; Biz 45/50 = 90% after targeted SOP passes; DAB bare 0.7000 vs full 0.9792. Archived results remain labelled as pre-migration.
- **Same-harness no-semantic-layer control:** DONE for DAB (bare 0.7000 → full 0.9792); **still missing for COB and Biz**.
- **bird bare arm:** none by design — gold-scored bare comparison is ill-posed on defective gold.
- **Multi-round variance:** not pursued for unified-build single rounds (explicitly labelled "single round, no variance estimate").
- **External baselines (verified 2026-12-27):** BizAgentBench paper main table (arXiv:2610.20424 HTML: same-model DeepSeek-V4.1-Flash G 46.7 / P 92.0 / F 96.7 / IF 9.3 / strict 43.3; 3 runs per task); COB upstream README 10 bare-model baselines (weighted 550/204 best: CA 0.829 · FA 0.754 · JRA 0.725 · MC 0.708 · EOC 0.659 · ECR 0.382); DAB public untuned baselines (#176 0.7530, #144 74.2%) via issue #186 §1.

## Archival-release scope and deferred work

**Done before freeze (2026-12-27)**
1. DataAgentBench round count re-verified with `eval/summarize.mjs`: bare r1 (54) · clean base r1 (54) · tuned r1–r5 (270; 53/54 each round); macro Pass@1 and raw counts separated everywhere (C9b).
2. `verify` claims closed: C3 (source), C9 / C10 / C11 (issue #186), C9b (`eval/summarize.mjs`) — no `verify` rows remain. External baselines verified (Biz arXiv HTML; COB upstream README; DAB issue #186).
3. Efficiency-table gaps filled: DAB cost fields from trace ndjson; COB tool calls = upstream `Steps` 16.1.
4. Targeted re-runs labelled in every experiment card (bird fix12; COB 13 + 7 anchors → 6; Biz 15 → 8).

**E4 status.** The cross-framework protocol, frozen list, controls and metrics are fixed in manuscript §6.5; the Jiuwen and AgentScope full single runs are not yet executed. The manuscript states the protocol and an explicit results placeholder; no score, compliance rate or success claim is made until those runs complete and traces are archived.

**Deferred to Future Work — NOT run for the archival release (state as future work only)**
- DataAgentBench matched-round bare / full rerun on a frozen configuration;
- complete L1 / L2 / L3 ablation;
- COB / Biz same-model, same-harness no-semantic-layer control;
- independent blind audit of the 74 bird rulings;
- a fifth benchmark; large-scale cross-model comparison; extensive repeats on all four scenarios.

## Scope & framing decisions (2026-12-24 → 2026-12-27)

- **Experiments first; reasoning condensed** (user, 2026-12-24: "这样论文的内容就太多了 说理的东西多 实验的部分有点儿偏少了。").
  - §6 is the heaviest section (E1 bird, E2 DAB, E3 COB, Biz native case, E4 protocol + efficiency + boundaries); headline numbers come from the scenario packages and `claims-evidence.md`.
  - `notes/` viewpoints are not promoted wholesale to the main text:
    - design sections (§3–§5): `pe-projection` · `le-flat-multi-pe` · `grounded-le-attributes` · `l1l2-core-l3-light-trace` (admission) · `business-readable-view` (business-friendly prompts);
    - Discussion short paragraphs: `benchmark-incentives` · `scenario-spectrum` (setup) · `from-sql-to-problem-solving` (motivation);
    - Discussion/Outlook one-liners or appendix: `governance-ownership` · `sop-as-asset` · `one-base-many-harnesses-rsi` · `knowledge-rag`.
  - Contributions 5 → 4 (benchmark stance is not a standalone contribution).
- **Roles of the four scenarios.**
  - **birdminidev (E1, table PE, §6.2.1)** = single-store scale + conflict adjudication ("correct answer under conflict"); L1/L2 = clean rearrangement of the source, L3 SOP = rulings for wrong answers and evidence.
  - **DataAgentBench (E2, table PE, §6.2.2)** = multi-store generality + controlled one-round bare arm (Table 4a) + benchmark-governance observations; the five-round tuned arm (Table 4b) is an archived historical trace, not a matched control.
  - **CloudOpsBench (E3, state PE, §6.3)** = shape completeness + layer weight follows the workload seesaw (L3-heavy, evidence-chain scoring). Gains mainly from L3 SOP + AGENTS layer — not evidence of L1/L2 value.
  - **BizAgentBench (native-harness case, §6.4; not in the E4 matrix)** = the most comprehensive problem (data + API + knowledge + state change + deterministic G/P/F); flagship evidence.
  - **E4 (protocol, §6.5)** = cross-framework portability on birdminidev / DataAgentBench / CloudOpsBench × `dsh` (existing original-framework results) / Jiuwen / AgentScope (planned full single runs); protocol fixed, results pending.
- **Unified-build reporting protocol (2026-12-25).** One fresh round per scenario on the unified build; no 3/5-round averaging; report side by side with the pre-migration archived result; single-round numbers carry a no-variance-estimate label. All four done (see 6.8).
- **Layered attribution.** L1/L2 value is carried by birdminidev + DAB (navigation + conventions); SOP's role = fixing wrong answers / evidence (bird 74 flips, COB SOP clauses, DAB per-question notes); no formal layer ablation — say so.
- **Archival release (2026-12-27).** Archival preprint / provenance release (public record, not a venue submission); no new experiments; deferred items go to Future Work; freeze after a one-way sync (claims-evidence → paper-argument-map → outline).

## Figures & tables (planned)

- **Fig. 1** — TSM three levels + data flow.
- **Fig. 2** — DLR LE/PE + ARCS/PAS + progressive-disclosure tool path.
- **Fig. 3** — TSM Core Service / DSH architecture.
- **Fig. 4** — BIRD conflict adjudication: conflict quadruple (Q, E, D, G) with precedence, and the dual ledger (gold agreement 426/500; 74/74 rulings anchored; closed ledger 500/500 under author-written rulings).
- **Table 1** — scenario matrix (sources, layers, tools, scale).
- **Table 2** — main results per scenario (protocol labels: sanctioned-only / tuned / assisted; unified-build single round + archived). Row labels state: rounds and macro/raw caliber, targeted re-runs/rule revisions, and whether a same-config baseline or ablation exists.
- **Table 3** — BIRD conflict typology: **13** conflict types in three families with named final-ledger overturns and count `n` (31 of the 74 named; q416 in two types; two types have no final-ledger member; 43 overturns untyped). Per-question ledger tag, `sop.md` line anchor and ruling expected are in `bird-adjudication-audit.md`.
- **Table 4a** — DAB controlled one-round comparison: bare 0.7000 · 38/54 vs sanctioned-only clean 0.7567 · 43/54 (1 round each).
- **Table 4b** — DAB archived five-round tuned trace: 0.9792 · 265/270 + published same-model untuned refs (0.7530, 74.2%); historical arm, not a controlled pair with 4a.
- **Table 5** — DAB governance observations (hedging trace statistics, issue #186).
- **Table 6** — efficiency: steps / tool calls / tokens / cache-read per scenario (DAB cost from trace ndjson; COB tool calls = upstream `Steps`).
- **Table 7** — modeling effort and integration intrusion (frozen unified-build artifacts).
- CloudOpsBench six-metric external baselines (CA 0.829 · FA 0.754 · JRA 0.725 · MC 0.708 · EOC 0.659 · ECR 0.382; different backbone) are a prose reference, not a controlled table.

Existing result charts: `assets/charts/bird-minidev.svg`, `cloudopsbench-2026-12-26.svg` (+ `cloudopsbench-six-metrics.svg`, `cloudopsbench-six-vs-best.svg`, `cloudopsbench-six-field.svg`, `cloudopsbench-families.svg`), `bizagentbench.svg` (+ `bizagentbench-five-field.svg`, `bizagentbench-five-vs-best.svg`), `dataagentbench.svg`.

## Open items

- [x] §3–§4 written in `manuscript.md` from `paper-argument-map.md` §4 (implementation status marked per governance attribute; review passes applied 2026-12-27).
- [x] §6.1–6.8 drafted in `manuscript.md` from the claim ledger (experiment-role labels; Tables 2/6/7 footnotes carry macro vs raw, single-round / targeted-rerun, adjudication labels; Phase 1 review pass 2026-12-29).
- [x] Bird 74-ruling audit trail documented (`docs/paper/bird-adjudication-audit.md`; generator `docs/paper/scripts/gen-bird-audit.mjs`): qid, scenario, source verdict, ledger tag (`DETAIL.md`), typology type where assigned (31 of 74), `sop.md` line anchor, ruling expected, archive round; independent blind audit stays Future Work.
- [x] Discussion position written (§7.4: compliance is necessary, not sufficient → ① no upstream-loop modification, adapter cost reported rather than claimed as zero intrusion ② fewer, business-friendly prompts; COB + Biz positive guidance, DAB cautionary; call for semantic-layer benchmarks).
- [x] Gap stated explicitly in Discussion & Limitations (no benchmark is designed to measure a semantic layer; COB / Biz are task-level benchmarks; no layer ablation).
- [x] DAB section scope: compressed (clean base + governance observations + brief incremental plan).
- [x] Reference list / `refs.bib` created (14 entries; OBDA and METRICS are Phase 1 stubs to verify before publication; trace bundle paths + Biz SHA256 checked 2026-12-27).
- [ ] Final author list, affiliations and acknowledgements (author input required); Figures 1–4 artwork.
- [x] Writing order followed: §3 TSM → §4 DLR → §6 Experimental Evaluation → §5 System Architecture → §7–§8 → §1–§2 + Abstract; full draft `manuscript.md` frozen 2026-12-27.
- [ ] Deferred experiments (see "Archival-release scope and deferred work") stay Future Work — no run without a plan and confirmation.
- [x] Unified template implementation (`dlr-v2`, phases 0–5; all four scenario YAMLs migrated; unified-build single rounds done 2026-12-25 / 26).
- [x] Flagship evidence = BizAgentBench, unified-build final ledger 45/50 (90%) (label: single-run final ledger with targeted L3 refinement, not a 5-round mean).
- [x] Verified 2026-12-27: C3 (source), C9 / C10 / C11 (issue #186), C9b (`eval/summarize.mjs`); external baselines (arXiv:2610.20424 HTML; Cloud-OpsBench README; issue #186) — no `verify` rows remain.
- [x] DAB counts re-verified (macro vs raw separated); efficiency table filled (DAB from trace ndjson; COB tool calls = upstream `Steps`).
