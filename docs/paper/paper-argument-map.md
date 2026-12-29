# Paper argument map

> **Status.** Archival preprint / provenance release — frozen 2026-12-27 (public record; not a venue submission). Consolidates the 2026-12-27 reviews of `outline.md` + `claims-evidence.md` into one writing contract.
> **Companions.** [`outline.md`](outline.md) — section plan, experiment numbers, figures/tables. [`claims-evidence.md`](claims-evidence.md) — claim ledger; **`C#` always denotes a claim ID there, never a contribution.** [`notes/`](notes/) — decision notes.
> **Source of truth.** Numbers: `claims-evidence.md` → this map → `outline.md` (one-way sync before freeze; any numeric edit starts at the ledger).
> **Rule.** Every claim in the manuscript traces to a claim ID; every contribution below names what it must *not* claim.

## 1. Title and core thesis

**Working title (A, recommended and adopted for drafting).**
*Three-Level Semantic Modeling for LLM Data Agents: Decoupled Representation, Semantic Governance, and Progressive Disclosure*

Alternatives: **B** *Decoupled Logic Representation for LLM Data Agents: A Unified Semantic Substrate for Heterogeneous Data Sources* · **C** *Semantic Governance for LLM Data Agents: From Data Representation to Task-Level Arbitration* · earlier working title: *Decoupled Logic Representation: Three-Level Semantic Modeling for LLM Data Agents*.

**Core thesis.**

> LLM data agents need more than schema descriptions and retrieval context. They need a governed semantic substrate that separates source-level representation, domain-level consensus, and task-level procedures, while preserving explicit ownership, provenance, and conflict resolution.

**Positioning.** The paper is not "a new data agent". The research question sits upstream of schema reading and SQL generation: how should heterogeneous sources (tables, states, APIs, documents) be represented for LLM agents; how should source facts, domain consensus and task procedures be separated; where do ownership and conflict resolution live; how is the substrate delivered to different agents? DLR is the representation foundation; TSM is the governance method; progressive disclosure is the delivery mechanism; the agent is the consumer.

**Argument chain.**

```
Heterogeneous data sources (tables · states · APIs · documents · knowledge)
        │  DLR — data-source representation (LE / PE / ARCS / PAS)
        ▼
TSM — three-level semantic governance (L1 source · L2 consensus · L3 SOP)
        │  progressive disclosure (MCP · scenario packages · agent interface)
        ▼
LLM data agents (navigation · reasoning · arbitration · execution)
```

## 2. Research questions

| RQ | Question | Answered by |
|---|---|---|
| **RQ1** | How can heterogeneous physical data resources be given a unified, reusable logical representation? | §4 DLR — LE/PE, ARCS, PAS, unified `dlr-v2` template (table PE / state PE) |
| **RQ2** | How should semantic knowledge be organized across levels, and how are ownership and conflict managed? | §3 TSM — L1/L2/L3, admission criteria, ownership, conflict precedence, governance model (§4.1 below) |
| **RQ3** | What can this semantic infrastructure do across different data-agent tasks, and where are its boundaries? | §6 experiments (E1a / E1b / E2 / E3) + efficiency; boundaries stated in §6.7, §7–§8 |

## 3. Contributions (4)

| # | Contribution | Section | What it claims | What it must NOT claim |
|---|---|---|---|---|
| **1** | **Three-Level Semantic Modeling (TSM)** | §3 | L1 data-source level (`dlr`), L2 domain-consensus level (`consensus`), L3 task-SOP level (`sop`); admission criteria, knowledge ownership, conflict precedence, progressive disclosure | Not a universal ontology; no claim that three levels are empirically necessary; no general claim that L3 "always helps" |
| **2** | **Decoupled Logic Representation (DLR)** | §4 | LE/PE decoupling; ARCS projection (anchor, row space incl. `unwind`, columns, semantics, plus table space T); PAS semantic routing; grounded attributes; PE as a non-materialized view contract; one unified template (`dlr-v2`) with Table PE and State PE | Not an ontology language or knowledge-graph product; not "one table = one entity"; not a general schema standard; coverage claim limited to the four scenario classes tested |
| **3** | **Progressive Semantic Delivery Architecture** | §5 | MCP semantic service interface + Scenario Package contract; layers delivered progressively (recall → PE mapping → L2/L3 lookup); profile-dependent tool surface; harness-agnostic by construction | **Cross-harness portability is an architectural claim, not an empirically validated one** — no controlled cross-harness experiment; the same holds for cross-model claims |
| **4** | **Cross-Scenario Empirical Study** | §6 | Four heterogeneous scenarios, one question each: conflict arbitration (E1a), navigation (E1b), stateful diagnosis (E2), integrated mixed-asset operations (E3); performance, cost, applicability boundaries | Not a leaderboard/SOTA claim; no causal-effect claim from non-matched rounds; no layer-ablation claim; no statistical-significance claim |

*Benchmark-incentive position → one Discussion paragraph, not a separate contribution.*

## 4. Formal definitions

### 4.1 TSM (§3)

- **Layers.** `L1 = dlr` (data-source level: business objects, surfaces, anchors, relations, capabilities — *what the source has and how to navigate it*); `L2 = consensus` (domain consensus: question-wording ↔ terms, conventions, non-workflow scenario knowledge, built on L1); `L3 = sop` (business-logic level: question-class playbooks, exceptions, traps, closure discipline). Each semantic item `k` has attributes `ℓ(k) ∈ {L1, L2, L3}`, owner, scope, source, admission basis, version, precedence, audit record (governance model below).
- **System scope.** schema-level semantics only (structure, value domains, granularity, terminology, playbooks); instance-level knowledge is outside the system (computed on demand or fetched via an external MCP endpoint).
- **Admission.** classify by usage, in order: instance-level row fact → outside the system; fact about the data source itself → L1; question-wording ↔ term mapping or convention that holds only with the scenario's business context (non-workflow) → L2; playbook / exception / trap for a kind of question → L3. L3 admission is on demand — three tiers: ① dataset defect, ② wrong without the section, ③ >150k tokens (15W) without the section (an admission heuristic, not a hard per-question constraint); a section is re-run after every edit.
- **Conflict precedence.** `disputes > L3 > L2 > source literal` (concept doc §7: `disputes > sop > consensus > literal`). A strictly matching L3 section is the highest authority for that question.
- **`disputes` is a governance mechanism, not a fourth layer.** A dispute is a recorded adjudication: in birdminidev it is a question-level L3 ruling tagged `dataset issue` (published in `sop.md`, with type tag and per-question ledger); the runtime precedence is carried by the AGENTS operating layer plus `dlr_search_sop` exact match. Do not label it "L4".
- **Progressive disclosure.** The three layers are fetched in parallel, not piped; the agent pulls only what the current step needs: L1 recall → PE mapping (anchor / columns / source) → L2 / L3 lookup (question-scoped).
- **Knowledge governance model** — proposed attribute set for §3 (every attribute must have a concrete implementation or an explicit design-principle status; do not add attributes without one). **In the manuscript, mark the implementation status for each attribute** (implemented / partial / design principle): `Owner` is a design principle, `Version` relies on external snapshots (git / freeze refs), `Audit` has no independent review yet — do not present them as implemented:

| Attribute | Meaning | Where it lives today (status) |
|---|---|---|
| **Layer** | which level | **Implemented** — separate source trees (`sources/configs/DLR/`, `sources/consensus/`, `sources/sop.md`), separate build indexes/vector tables, separate MCP tools per layer |
| **Owner** | who maintains it | **Design principle** (`notes/governance-ownership.zh.md`; ownership lines in `docs/02-concept.md` §3) — no per-entry owner field yet |
| **Scope** | where it applies | **Partial** — L1 is scenario-package scoped; L2 entries carry `source_qids` (bird 91 entries) or `system` (COB 15, Biz 146/191), dataset split by file (DAB 12 files); L3 scope = verbatim question title (bird) / symptom-wording class (COB, 5 sections) / problem-class title (Biz), enforced by exact-match retrieval |
| **Source** | provenance / evidence anchor | **Partial** — L1 PE grounding: `physical_table_id` / `resource` + attribute `binding` ∈ {column, field, observation, derived}; L2: COB `anchors` + `basis` + `source_cases`, bird `source_qids`, DAB/Biz none; L3: bird type tag (`数据集问题` / `建模冲突` / `难题` / `其他`), COB `Systems`, Biz `Type` / `Class` / `Source` / `Note`; not uniform across scenarios |
| **Admission** | why it may sit on this layer | **Convention** — four-question classification (`docs/02-concept.md` §2); L3 three-tier admission; type tags in `sop.md` |
| **Version** | version + effective time | **External** — git commits, L1/L2 freeze references (Biz: `l1l2-4eafa301`), per-pass knowledge snapshots in trace bundles, rebuilt indexes; no per-entry version field |
| **Precedence** | conflict priority | **Implemented as instructions** — `AGENTS.md` operating layer + `dlr_search_sop` exact-match priority; documented in `docs/02-concept.md` §7 |
| **Audit** | modification / ruling record | **Partial** — per-question ledgers (`questions.csv`, `DETAIL.md`), complete trace bundles, ruling text published in `sop.md` with type tags; **no independent audit yet** (open: independent review + temporal-order record for the 74 bird rulings) |

### 4.2 DLR (§4)

- **LE (logical entity)** — a pointable business object; scenario-scoped and flat (no universal mega-ontology). **PE (physical entity)** — a non-materialized projection of a physical source: `π = (T, A, R, C, S)`:
  - **T** table space — one physical table, or a parameterized family of homogeneous tables (e.g. `<ticker>` over 2,753 tables in DAB stockmarket);
  - **A** anchor — join / filter key; also the WHERE key at fetch time (the pruning anchor);
  - **R** row space — row filtering, or `unwind` expansion of a multi-slot FK into rows (a set definition, not a wide-table trim);
  - **C** columns — the columns the view promises (its public face, keyed by `{LE}.{public attribute}`);
  - **S** semantics — what those columns mean in business terms / how to read them.
- **LE–PE relation.** An LE is a 1:N container of PEs; **ARCS connects PE ↔ physical table, not PE ↔ LE**; one physical table may project to several PEs / LEs (`le-flat-multi-pe`).
- **PAS** — connects LE ↔ LE at the level of public attributes: predicate (direction / verb / cardinality), addressing coordinate A, semantic note S. Any cross-LE association must be walkable (closure).
- **Visibility & grounding.** `public: true` projects onto the LE public face (deduplicated across PEs → LA) and is the recall surface / `PAS.A` target; private = visible only inside the PE; unmapped = out of the model (drill-down fallback). Attribute grounding ∈ {`column`, `field`, `observation`, `derived`} — a traceable source, not necessarily a physical column; no free-floating ontology.
- **Unified template `dlr-v2`** — one schema, two PE kinds: **table PE** (`physical_table_id`) and **state PE** (`resource`); the profile (table / state / mixed) is derived from PE kinds and decides the tool surface; `dlr-state` is a read alias, `dlr` v1 is legacy. Evidence: all four scenario packages migrated (recall parity checked — see C5b, `notes/unified-template-plan.zh.md`).

### 4.3 Delivery architecture (§5)

- **TSM Core Service** — vectors (LanceDB `entities` rows: `logical_entity` / `entity` / `attribute` / `pas_relation`), graph (LE / LA / PE / PA / PAS; in-memory default, Neo4j-compatible), embeddings (bge-small-zh-v1.5 for bird/COB; bge-base-en-v1.5 for Biz and DAB), build / verify / grade.
- **MCP tool surface by profile** — table/mixed 8 tools (`dlr_semantic_query`, `dlr_search_consensus`, `dlr_search_sop`, `get_pe_mapping`, `get_full_data_info`, `get_le_attrs`, `get_pas_relation`, `execute_sql`); state 3 tools (`state_model_query`, `dlr_search_consensus`, `dlr_search_sop`); v1 `dlr` 7 (no `get_pas_relation`); DAB trims `execute_sql` → 7 (verified 2026-12-27, C3).
- **Scenario Package** — `sources/{configs/DLR, consensus, sop.md}` + `eval/` + `fixtures/` + `results/` (C4).
- **AGENTS operating layer** — runtime discipline (priority, tool discipline, submit contract); the authority binding for L3.
- **Progressive disclosure path** — LE recall → `get_pe_mapping` (mandatory second hop: anchor, modeled columns, source) → data / actions; `get_full_data_info` as the only drill-down, with a modeling-gap feedback.
- **Harness-agnostic** — the semantic layer attaches only over MCP; no harness-code intrusion (architectural claim, not yet validated by a controlled cross-harness experiment).

### 4.4 Empirical study (§6) — experiment roles and claim boundaries

| Exp | Scenario / PE kind | Question it answers | Headline evidence | Required labels |
|---|---|---|---|---|
| **E1a** | birdminidev — table PE | **Can semantics arbitrate?** (semantic conflict adjudication) | gold agreement 426/500 (85.2%) + 74 adjudicated overturns (14.8%, 13 conflict types) = **500/500 adjudicated correct**; assets untouched | 500/500 is **post-adjudication correctness**, not plain independent model accuracy; rulings are author-written; unified-build single round + targeted second pass on 12 questions |
| **E1b** | DataAgentBench — table PE | **Can semantics improve navigation?** | macro Pass@1: bare 0.7000 · raw 38/54 (1 round) → sanctioned-only clean base 0.7567 · raw 43/54 (1 round) → full three-level 0.9792 · raw 265/270 (5 archived rounds); **+27.9 pp** observed | +27.9 pp is an **observed score difference, not a strict causal effect** (1 round vs 5 rounds; clean base and tuned are independent modeling sets); no layer ablation; C9b verified via `eval/summarize.mjs` (2026-12-27) |
| **E2** | CloudOpsBench — state PE | **Can SOP support stateful reasoning?** | JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%) | after L3 SOP revision + targeted re-runs; L3-heavy — **do not attribute to L1/L2**; pre-migration archived 753/754 labelled separately |
| **E3** | BizAgentBench — state PE + capabilities | **Can the system support integrated operations?** | initial 35/50 (70%) → 42/50 (84%) → final **45/50 (90%)**, G45 / P48 / F50, IF 4% | result of targeted L3 + AGENTS refinement on non-strict cases only; **not one-shot generalization on an independent test set**; not a 5-round mean |

**What each experiment can and cannot prove**

- **E1a (birdminidev).**
  - *Proves*: with question / evidence / database / gold in conflict and all four left original, a three-level precedence plus question-level L3 rulings yields an auditable correct answer for every case; every one of the 74 overturns is pinned to an L3 section with a conflict type.
  - *Does not prove*: lift over a bare model (no bare arm by design — gold-scored bare comparison is ill-posed on defective gold); model-independent accuracy (500/500 is post-adjudication); generalization beyond bird's conflict typology.
  - *To strengthen*: independent review + temporal-order record of the 74 rulings.
- **E1b (DataAgentBench).**
  - *Proves*: under the same model and harness, a full three-level semantic layer scores far above a no-semantic-layer bare control (macro 0.7000 → 0.9792, raw 38/54 → 265/270; observed gap +27.9 pp); the same table-PE template spans SQLite / DuckDB / PostgreSQL / MongoDB; a sanctioned-only semantic layer is approximately at the same-model untuned baseline (macro 0.7567 ≈ 0.7530 / 74.2%) → the gain comes from modeling conventions + arbitration, not schema transcription; three findings to highlight: (1) reorganizing schema information alone yields limited gain, (2) domain consensus and business conventions may add value, (3) task-level SOP further improves particular questions.
  - *Does not prove*: a strict causal effect (1 vs 5 rounds; independent modeling sets); layer-level attribution (no ablation); that per-question SOP is allowed under current DAB rules (it is tuned-only, paper analysis labelled).
  - *To strengthen (highest priority new experiment)*: frozen-configuration, matched-round bare / full comparison.
- **E2 (CloudOpsBench).**
  - *Proves*: state PE represents non-relational observation surfaces in the same vocabulary; L3 SOP (class-level, 5 sections over 754 cases) plus the AGENTS operating layer can carry long-chain stateful diagnosis with evidence-chain and closure scoring; results after SOP revision and targeted re-runs are documented.
  - *Does not prove*: L1/L2 value (L3-SOP-heavy end of the seesaw; no same-harness bare control; no layer ablation); one-shot generalization for the SOP-revised cases (targeted second/third passes are labelled).
- **E3 (BizAgentBench).**
  - *Proves*: one semantic substrate (state PE + capabilities) can replace a document knowledge tool (789 documents → `dlr_l1/l2/l3`) in mixed data + API + knowledge + state-changing long-horizon operations; the refinement loop (initial 35/50 → targeted L3/AGENTS revision → 45/50) works with strict cases never re-run and L1/L2 unchanged.
  - *Does not prove*: one-shot generalization on an independent test set (result is after targeted refinement); a 5-round mean or variance estimate; L1/L2 independence (no ablation); same-harness no-semantic-layer control (missing).

## 5. Claim → evidence map

Claim IDs from `claims-evidence.md` (current status after the 2026-12-27 verification pass):

| Claim | Used by | Status |
|---|---|---|
| C1 — TSM three levels, admission, ownership | Contribution 1 · §3 | stable |
| C2 — DLR LE/PE, ARCS, PAS, unified `dlr-v2` template | Contribution 2 · §4 | stable |
| C3 — MCP tool surface by profile (table/mixed 8, state 3, v1 7, DAB 7) | Contribution 3 · §5 | **stable** (verified 2026-12-27 from source) |
| C4 — scenario package contract | §5 | stable |
| C5 — birdminidev conflict adjudication ledger (426 + 74 = 500/500) | E1a · §6.2 | stable (label: post-adjudication; no bare arm) |
| C5b — bird unified-build migration verification (recall parity; 8 tools) | §4 / E1a · §6.2 | stable |
| C6 — CloudOpsBench unified-build ledger (744/754) | E2 · §6.3 | stable (label: L3-heavy; after SOP revision + targeted re-runs); external baselines verified 2026-12-27 from upstream README |
| C7 — BizAgentBench unified-build ledger (45/50) | E3 · §6.4 | stable (label: targeted refinement, not 5-round mean); paper baseline 43.3% verified 2026-12-27 from arXiv:2610.20424 HTML |
| C8 — DAB historical tuned arm (macro 0.8052 / 0.9792; rejected §2.2) | E1b · §6.2 | label (historical only) |
| C9 — DAB sanctioned-only clean base (macro 0.7567 · raw 43/54; public baselines 0.7530 / 74.2%) | E1b · §6.2 | **stable** (verified 2026-12-27 via issue #186 §1 + `eval/summarize.mjs`) |
| C9b — DAB controlled two-arm (bare macro 0.7000 · raw 38/54; clean base macro 0.7567 · raw 43/54; full macro 0.9792 · raw 265/270) | E1b · §6.2 | **stable** (verified 2026-12-27 via `eval/summarize.mjs`); label: bare 1 round vs full 5 rounds, observed difference not causal |
| C10 — PR #178 trace analysis (130/270 concerns, 102 passed, 105/237 multi-submit) | E1b / §7 | **stable** (verified 2026-12-27 via issue #186 §2) |
| C11 — related-work issues (padding 103/104; under-specified gold #107 etc.) | §2 / §7 | **stable** (verified 2026-12-27 via issue #186 §2) |

## 6. Experiments and literature to supplement

### 6.1 Archival-release scope and deferred work

**Done before freeze (2026-12-27)**
1. DataAgentBench round count re-verified with `eval/summarize.mjs`: bare r1 (54 trials) · clean base r1 (54) · tuned r1–r5 (270; 53/54 each round); **macro Pass@1 and raw pass counts reported separately** (C9b).
2. `verify` statuses closed: C3 (source), C9 / C10 / C11 (issue #186), C9b (`eval/summarize.mjs`) — no `verify` rows remain. External baselines verified: Biz paper baseline strict 43.3% (arXiv:2610.20424 HTML; DeepSeek-V4.1-Flash G 46.7 / P 92.0 / F 96.7 / IF 9.3, 3 runs per task); COB 10 upstream bare models (upstream README; weighted 550/204 best: CA .829 · FA .754 · JRA .725 · MC .708 · EOC .659 · ECR .382; different backbone); DAB public baselines #176 0.7530 / #144 74.2% (issue #186 §1).
3. Table 5 gaps filled: DataAgentBench cost fields derived from trace ndjson (`status.usage.totalTokens`; `step_start` / `tool_call` event counts; bare r1, clean base r1, tuned r1–r5 pooled 270); COB tool calls = upstream `Steps` 16.1 (upstream defines `Steps` as total tool invocations; no separate LLM-step count).
4. Targeted re-runs labelled in every experiment card (bird fix12; COB 13 + 7 anchors → 6; Biz 15 → 8; none presented as one-shot).

**Deferred to Future Work — NOT run for the archival release (state as future work, do not imply results)**
- E4 / AgentScope cross-harness experiment;
- DataAgentBench matched-round bare / full rerun on a frozen configuration;
- complete L1 / L2 / L3 ablation;
- COB / Biz same-model, same-harness no-semantic-layer control;
- independent blind audit of the 74 bird rulings;
- a fifth benchmark; large-scale cross-model comparison; extensive repeats on all four scenarios.

### 6.2 Literature to collect

- Text-to-SQL / NL2SQL and schema linking (Spider, BIRD, RAT-SQL, DAIL-SQL …);
- semantic layers / metrics layers, data virtualization, data mesh (domain ownership, federated governance);
- knowledge graphs and ontologies (RDF/OWL, GraphRAG), retrieval-augmented generation;
- tool protocols (MCP), LLM agent harnesses and data agents;
- agent evaluation and benchmark governance (DataAgentBench issue #186; CloudOpsBench; BizAgentBench arXiv:2610.20424; DataAgentBench arXiv:2603.20576; BIRD mini-dev);
- organizational learning / knowledge management (tacit–explicit, SECI), end-user development, playbooks / SOP governance.

## 7. Limitations (five to state explicitly in §8)

1. **No complete layer ablation.** L1, L2 and L3 contributions cannot be separated quantitatively.
2. **Targeted SOP refinement in some experiments.** Final scores are not one-shot generalization on a frozen configuration (bird L3 sections, COB SOP revision, Biz L3/AGENTS refinement).
3. **Missing no-semantic-layer controls for some scenarios.** COB and Biz mainly demonstrate system capability and applicability; only DAB has a bare control.
4. **No multi-round variance estimate.** Unified-build results are single-round (or merged latest-per-question), with no statistical significance claim.
5. **No benchmark designed for semantic layers.** Existing benchmarks give task-level indirect evidence only; COB / Biz are task-level benchmarks, not clean measurements of semantic-layer value.

## 8. Section-level core conclusions and overclaim guardrails

| § | Core conclusion | Must not overclaim |
|---|---|---|
| 1 Introduction | LLM data agents need a governed semantic substrate; 3 RQs; 4 contributions | Not a new data agent; no leaderboard framing; no claim of cross-harness empirical validation |
| 2 Related work | TSM/DLR differ from schema linking, semantic layers / metrics layers, KG / ontology, RAG and tool protocols in that they govern ownership, provenance and conflict across levels | Not "first semantic layer"; no claim of a complete survey; semantic layer ≠ knowledge graph |
| 3 TSM | Three levels by owner and change rhythm; admission criteria; `disputes > L3 > L2 > source literal`; governance model attributes | No empirical claim that three levels are necessary; `disputes` is not a fourth layer; attributes not yet implemented are design principles |
| 4 DLR | PE = non-materialized projection `(T, A, R, C, S)`; LE–PE 1:N; PAS routing; grounded attributes; unified `dlr-v2` with table / state PE | Not an ontology language, KG or schema standard; no claim beyond the four scenario classes |
| 5 System Architecture | MCP delivery by profile; scenario packages; AGENTS operating layer; progressive disclosure path | Cross-harness / cross-model portability is architectural, not empirically validated; no engineering-performance claims |
| 6 Experimental Evaluation | Four scenarios answer four different questions (arbitrate / navigate / stateful reasoning / integrated operations); cost and boundaries | 500/500 is post-adjudication; COB/Biz results are after targeted refinement; DAB gap is observed, not causal; single round, no variance estimate; no layer ablation; no COB/Biz bare control |
| 7 Discussion | When semantic layers help; layer weight follows the workload (L1/L2 core vs L3-heavy); benchmark incentives: compliance is necessary, not sufficient (zero harness intrusion; fewer, business-friendly prompts); call for semantic-layer benchmarks | No causal attribution beyond the design; do not present the study as a leaderboard comparison; future-work items stay framed as outlook |
| 8 Limitations and Ethics | The five limitations (§7 above); leakage, variance, reproducibility, cost | No statistical significance claims; no claim of independent-ruling audit |
| 9 Conclusion | Answer RQ1–RQ3 with boundaries | No new claims or numbers not in §6 / the claim ledger |

## 9. Writing order

1. §3 TSM — fix the three-level governance model, admission, ownership, conflict precedence.
2. §4 DLR — formally define LE/PE, ARCS, PAS, Table/State PE unified template.
3. §6 Experiments — setup, protocols, results, limits, then the unified results tables.
4. §5 System Architecture — describe the implemented architecture; do not let implementation details drive the method definitions.
5. §7–§8 Discussion and Limitations — explain why scenarios differ; state what cannot be claimed yet.
6. §1–§2 and Abstract — write last, once the RQs, contributions and results are stable.

## 10. Open checklist

- [x] DAB counts re-verified (`eval/summarize.mjs`); C9b verified; macro vs raw separated everywhere.
- [x] Table 5 cost fields filled (DAB from trace ndjson; COB tool calls = upstream `Steps`).
- [x] External baselines verified (arXiv:2610.20424 HTML; Cloud-OpsBench README; issue #186).
- [x] Full draft `manuscript.md` (frozen 2026-12-27): §3, §4, §5, §6, §7–§8 review passes applied; Figures 1–4 placeholders in place; author/acknowledgement placeholders awaiting author input.
- [x] §3–§4 drafted in `manuscript.md` (implementation status marked per governance attribute; §4 review edits applied 2026-12-27).
- [x] §6 drafted in `manuscript.md` from the claim ledger (Tables 2/7 carry macro/raw and rerun labels; guardrails applied; §6 review edits applied 2026-12-27).
- [ ] Bird 74-ruling audit trail (type / anchor in `sop.md` / time order) documented from ledger + `sop.md`; independent blind audit stays Future Work.
- [x] `refs.bib` created (12 entries; benchmark identities verified from repo/arXiv metadata; library entries to re-verify against publisher records); trace bundle paths + Biz SHA256 checked 2026-12-27.
- [ ] Deferred experiments (§6.1) stay Future Work — no run without a plan and confirmation.
- [ ] Author list, affiliations and acknowledgements (author input required); Fig. 1–4 artwork.
