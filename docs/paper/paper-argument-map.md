# Paper argument map

> **Status.** Archival preprint / provenance release — frozen 2026-12-27 (public record; not a venue submission). Consolidates the 2026-12-27 reviews of `outline.md` + `claims-evidence.md` into one writing contract.
> **Companions.** [`outline.md`](outline.md) — section plan, experiment numbers, figures/tables. [`claims-evidence.md`](claims-evidence.md) — claim ledger; **`C#` always denotes a claim ID there, never a contribution.** [`notes/`](notes/) — decision notes.
> **Source of truth.** Numbers: `claims-evidence.md` → this map → `outline.md` (one-way sync before freeze; any numeric edit starts at the ledger).
> **Rule.** Every claim in the manuscript traces to a claim ID; every contribution below names what it must *not* claim.

## 1. Title and core thesis

**Working title (A, recommended and adopted for drafting).**
*Three-Level Semantic Modeling for LLM Agents: Decoupled Representation, Semantic Governance, and Progressive Disclosure*

Alternatives: **B** *Decoupled Logic Representation for LLM Data Agents: A Unified Semantic Substrate for Heterogeneous Data Sources* · **C** *Semantic Governance for LLM Data Agents: From Data Representation to Task-Level Arbitration* · earlier working title: *Decoupled Logic Representation: Three-Level Semantic Modeling for LLM Data Agents*.

**Core thesis.**

> LLM agents in business systems need more than schema descriptions and retrieval context. They need a governed semantic substrate that separates source-level representation, domain-level consensus, and task-level procedures, while preserving explicit ownership, provenance, and conflict resolution.

**Positioning.** The paper is not "a new data agent". The research question sits upstream of schema reading and SQL generation: how should heterogeneous sources (tables, states, APIs, documents) be represented for LLM agents; how should source facts, domain consensus and task procedures be separated; where do ownership and conflict resolution live; how is the substrate delivered to different agents? DLR is the representation foundation; TSM is the governance method; progressive disclosure is the delivery mechanism; the agent is the consumer.

**Argument chain.**

```
Heterogeneous data sources (tables · states · APIs · documents · knowledge)
        │  DLR — data-source representation (LE / PE / ARCS / PAS)
        ▼
TSM — three-level semantic governance (L1 source · L2 consensus · L3 SOP)
        │  progressive disclosure (MCP · scenario packages · agent interface)
        ▼
LLM agents over data, systems and business operations (navigation · reasoning · arbitration · execution)
```

## 2. Research questions

| RQ | Question | Answered by |
|---|---|---|
| **RQ1** | How can heterogeneous physical data resources be given a unified, navigable, traceable logical representation? | §4 DLR — LE/PE, ARCS, PAS, unified `dlr-v2` template (table PE / state PE), worked example |
| **RQ2** | How should semantic knowledge from different sources, owners and change rhythms be managed, and how are ownership, precedence, correction and audit handled? | §3 TSM — L1/L2/L3, admission criteria, ownership, conflict precedence, governance model (§4.1 below) |
| **RQ3** | How can the semantic assets be delivered to an agent with low intrusion through a layered, profile-dependent tool face? | §5 delivery architecture — MCP service, scenario packages, profiles, progressive disclosure |
| **RQ4** | Under fixed semantic representation, governance structure and assets, can the same substrate be consumed by different generic agent frameworks without rebuilding the model? | §6 E4 — frozen-contract, single-run cross-framework study (`dsh`, Jiuwen, AgentScope); results reported after the fixed-protocol runs complete |

## 3. Contributions (4)

| # | Contribution | Section | What it claims | What it must NOT claim |
|---|---|---|---|---|
| **1** | **Three-Level Semantic Modeling (TSM)** | §3 | L1 data-source level (`dlr`), L2 domain-consensus level (`consensus`), L3 task-SOP level (`sop`); admission criteria, knowledge ownership, conflict precedence, progressive disclosure | Not a universal ontology; no claim that three levels are empirically necessary; no general claim that L3 "always helps" |
| **2** | **Decoupled Logic Representation (DLR)** | §4 | LE/PE decoupling; ARCS projection (anchor, row space incl. `unwind`, columns, semantics, plus table space T); PAS semantic routing; grounded attributes; PE as a non-materialized view contract; one unified template (`dlr-v2`) with Table PE and State PE | Not an ontology language or knowledge-graph product; not "one table = one entity"; not a general schema standard; coverage claim limited to the four scenario classes tested |
| **3** | **Progressive Semantic Delivery Architecture** | §5 | MCP semantic service interface + Scenario Package contract; layers delivered progressively (recall → PE mapping → L2/L3 lookup); profile-dependent tool surface; thin adapter contract per framework | Framework-specific work is confined to a thin adapter; upstream loop/pipeline unedited. Cross-framework consumption is the empirical question of E4 (RQ4), not an assumed architectural property; cross-model claims remain out of scope |
| **4** | **Cross-Scenario and Cross-Framework Empirical Study** | §6 | Four heterogeneous scenarios: conflict adjudication (E1), navigation (E2), stateful diagnosis (E3), integrated mixed-asset operations (Biz native-harness case); plus E4 — three scenarios × three frameworks under a frozen semantic contract, reporting task outcomes, compliance, footprint and adapter cost | Not a leaderboard/SOTA claim; no causal-effect claim from non-matched rounds; no layer-ablation claim; no statistical-significance claim; E4 portability bounded to the frameworks/adapters actually run; BizAgentBench excluded from E4 |

*Benchmark-incentive position → one Discussion paragraph, not a separate contribution.*

## 4. Formal definitions

### 4.1 TSM (§3)

- **Layers.** `L1 = dlr` (data-source level: business objects, surfaces, anchors, relations, capabilities — *what the source has and how to navigate it*); `L2 = consensus` (domain consensus: question-wording ↔ terms, conventions, non-workflow scenario knowledge, built on L1); `L3 = sop` (business-logic level: question-class playbooks, exceptions, traps, closure discipline). Each semantic item `k` has attributes `ℓ(k) ∈ {L1, L2, L3}`, owner, scope, source, admission basis, version, precedence, audit record (governance model below).
- **System scope.** schema-level semantics only (structure, value domains, granularity, terminology, playbooks); instance-level knowledge is outside the system (computed on demand or fetched via an external MCP endpoint).
- **Admission.** classify by usage, in order: instance-level row fact → outside the system; fact about the data source itself → L1; question-wording ↔ term mapping or convention that holds only with the scenario's business context (non-workflow) → L2; playbook / exception / trap for a kind of question → L3. L3 admission is on demand, limited to two admitted cases: ① dataset defect, ② the question cannot be settled without the section; a section is re-run after every edit.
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
| **Admission** | why it may sit on this layer | **Convention** — four-question classification (`docs/02-concept.md` §2); L3 on-demand admission; type tags in `sop.md` |
| **Version** | version + effective time | **External** — git commits, L1/L2 freeze references (Biz: `l1l2-4eafa301`), per-pass knowledge snapshots in trace bundles, rebuilt indexes; no per-entry version field |
| **Precedence** | conflict priority | **Implemented as instructions** — `AGENTS.md` operating layer + `dlr_search_sop` exact-match priority; documented in `docs/02-concept.md` §7 |
| **Audit** | modification / ruling record | **Partial** — per-question ledgers (`questions.csv`, `DETAIL.md`), complete trace bundles, ruling text published in `sop.md` with type tags; 74-ruling audit trail in `docs/paper/bird-adjudication-audit.md`; **no independent audit yet** (open: independent blind review of the 74 bird rulings) |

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
- **Adapter contract** — the semantic layer attaches over MCP (or a thin local HTTP bridge where a native harness has no MCP client); framework-specific work is confined to a thin adapter (registration, call wrapping, parameter/return conversion, compatibility config), and the upstream loop/pipeline is unedited. Whether the same contract is consumable across frameworks is tested by E4, not assumed.

### 4.4 Empirical study (§6) — experiment roles and claim boundaries

| Exp | Scenario / PE kind | Question it answers | Headline evidence | Required labels |
|---|---|---|---|---|
| **E1** | birdminidev — table PE | **Can semantics arbitrate?** (semantic conflict adjudication) | gold agreement 426/500 (85.2%; UNCERTAIN 15, FAIL 59); 74/74 overturns carry a ledger tag (dataset issue 72 / hard question 2) and an L3 anchor; 31 named under a Table 3 conflict type; closed ledger reads 500/500 under author-written rulings. | 500/500 is conformity to author-written rulings, not independent model accuracy; no blind audit; the 13-type typology is inductive and names 31 of 74 (43 untyped; 2 types have no final-ledger member); question, evidence, data and gold untouched; unified-build single round + targeted second pass on 12 questions; no bare-model arm by design |
| **E2** | DataAgentBench — table PE | **How do the bare and sanctioned-only arms compare in the controlled one-round setting?** (navigation + controlled arms) | Table 4a (1 round each): bare 0.7000 · 38/54 vs clean base 0.7567 · 43/54. Table 4b: archived five-round tuned trace 0.9792 · 265/270, historical set, not a controlled pair with 4a | bare vs clean-base one-round difference does **not** establish a reliable improvement (dataset-level paired analysis required; not iid Bernoulli); tuned arm is a five-round historical arm; bare-to-tuned 0.2792 (+27.9 pp) pairs 4a with 4b and is an observed difference, not a causal effect; no layer ablation; C9b verified via `eval/summarize.mjs` |
| **E3** | CloudOpsBench — state PE | **Can class-level SOP support stateful diagnosis?** | Round 1 JRA 731/754; after SOP revision (round 2: 13 failures + 7 anchors; round 3: 6 closure cases) final JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%) | after L3 SOP revision + targeted re-runs; L3-heavy — **do not attribute to L1/L2**, to a bare-agent improvement, or to one-shot generalization; pre-migration archived 753/754 labelled separately; public bare baselines are a non-comparable external reference |
| **Biz** | BizAgentBench — state PE + capabilities | **Can the system support integrated operations under a native harness?** | initial 35/50 (70%) → 42/50 (84%) → final **45/50 (90%)**, G45 / P48 / F50, IF 4% | result of targeted L3 + AGENTS refinement on non-strict cases only; **not one-shot generalization on an independent test set**; not a 5-round mean; retained in native harness, excluded from E4 |
| **E4** | bird / DAB / COB × `dsh` / Jiuwen / AgentScope | **Can the frozen semantic contract be consumed across frameworks?** | Protocol fixed before runs; new-framework single-run results, compliance, footprint and adapter cost to be filled after the runs complete | RQ4 evidence; no pre-claim that runs succeed or scores are comparable; claim bounded to the frameworks/adapters actually run; Biz excluded |

**What each experiment can and cannot prove**

- **E1 (birdminidev).**
  - *Proves*: with question / evidence / database / gold in conflict and all four left original, a three-level precedence plus question-level L3 rulings yields an auditable answer under the current rulings for every case; every one of the 74 overturns is pinned to an L3 section anchor, a ledger tag (`dataset issue` / `hard question`) and its ruling expected value in the audit trail; 31 of the 74 are named under a Table 3 conflict type.
  - *Does not prove*: lift over a bare model (no bare arm by design — gold-scored bare comparison is ill-posed on defective gold); independently correct rulings (author-written, no blind audit); generalization beyond bird's conflict typology.
  - *To strengthen*: independent review + temporal-order record of the 74 rulings.
- **E2 (DataAgentBench).**
  - *Proves*: the same table-PE template spans SQLite / DuckDB / PostgreSQL / MongoDB; the sanctioned-only base sits near the same-model untuned baseline (macro 0.7567 vs 0.7000 / 0.7530 / 74.2%), with the one-round difference not established as reliable; the tuned three-level arm (macro 0.9792, five archived rounds) is a separate historical modeling set.
  - *Does not prove*: a strict causal effect (1 vs 5 rounds; independent modeling sets; no dataset-level paired analysis); layer-level attribution (no ablation); that per-question SOP is allowed under current DAB rules (it is tuned-only, paper analysis labelled).
  - *To strengthen*: frozen-configuration, matched-round bare / full comparison with dataset as the analysis unit.
- **E3 (CloudOpsBench).**
  - *Proves*: state PE represents non-relational observation surfaces in the same vocabulary; a small number of class-level L3 sections (5 over 754 cases) plus the AGENTS operating layer can support long-chain stateful diagnosis with evidence-chain and closure scoring, under the reported revision and re-run protocol.
  - *Does not prove*: L1/L2 value (L3-SOP-heavy end of the seesaw; no same-harness bare control; no layer ablation); improvement over a bare agent; one-shot generalization for the SOP-revised cases (targeted second/third passes are labelled).
- **Biz (BizAgentBench).**
  - *Proves*: one semantic substrate (state PE + capabilities) can replace a document knowledge tool (789 documents → bridge aliases `dlr_l1/l2/l3`) in mixed data + API + knowledge + state-changing long-horizon operations; the refinement loop (initial 35/50 → targeted L3/AGENTS revision → 45/50) works with strict cases never re-run and L1/L2 unchanged.
  - *Does not prove*: one-shot generalization on an independent test set (result is after targeted refinement); a 5-round mean or variance estimate; L1/L2 independence (no ablation); same-harness no-semantic-layer control (missing).
- **E4 (cross-framework portability).**
  - *Proves (once runs complete)*: under the frozen semantic contract, whether each framework completes the full task set, honors the consumption contract, and what adapter cost it incurs; score differences are interpreted only together with compliance records.
  - *Does not prove*: that every agent framework can consume the substrate; a framework-optimized leaderboard comparison; any causal semantic-layer gain. At Phase 1 only the protocol, frozen list, controls and metrics are fixed; results are pending.

## 5. Claim → evidence map

Claim IDs from `claims-evidence.md` (current status after the 2026-12-27 verification pass):

| Claim | Used by | Status |
|---|---|---|
| C1 — TSM three levels, admission, ownership | Contribution 1 · §3 | stable |
| C2 — DLR LE/PE, ARCS, PAS, unified `dlr-v2` template | Contribution 2 · §4 | stable |
| C3 — MCP tool surface by profile (table/mixed 8, state 3, v1 7, DAB 7) | Contribution 3 · §5 | **stable** (verified 2026-12-27 from source) |
| C4 — scenario package contract | §5 | stable |
| C5 — birdminidev conflict adjudication ledger (426 + 74 = 500/500 adjudicated agreement) | E1 · §6.2 | stable (label: adjudicated agreement, author-written rulings, no blind audit; no bare arm) |
| C5b — bird unified-build migration verification (recall parity; 8 tools) | §4 / E1 · §6.2 | stable |
| C6 — CloudOpsBench unified-build ledger (744/754) | E3 · §6.3 | stable (label: L3-heavy; after SOP revision + targeted re-runs); external baselines verified 2026-12-27 from upstream README |
| C7 — BizAgentBench unified-build ledger (45/50) | Biz · §6.4 | stable (label: targeted refinement, not 5-round mean); paper baseline 43.3% verified 2026-12-27 from arXiv:2610.20424 HTML |
| C8 — DAB historical tuned arm (macro 0.8052 / 0.9792; rejected §2.2) | E2 · §6.2 | label (historical only) |
| C9 — DAB sanctioned-only clean base (macro 0.7567 · raw 43/54; public baselines 0.7530 / 74.2%) | E2 · §6.2 | **stable** (verified 2026-12-27 via issue #186 §1 + `eval/summarize.mjs`) |
| C9b — DAB controlled arms (bare macro 0.7000 · raw 38/54; clean base macro 0.7567 · raw 43/54; full macro 0.9792 · raw 265/270) | E2 · §6.2 | **stable** (verified 2026-12-27 via `eval/summarize.mjs`); label: bare/clean one round, full five rounds; bare-vs-clean difference not established reliable; tuned arm not compared statistically |
| C10 — PR #178 trace analysis (130/270 concerns, 102 passed, 105/237 multi-submit) | E2 / §7 | **stable** (verified 2026-12-27 via issue #186 §2) |
| C11 — related-work issues (padding 103/104; under-specified gold #107 etc.) | §2 / §7 | **stable** (verified 2026-12-27 via issue #186 §2) |
| C13 — E4 cross-framework portability protocol (frozen contract; bird/DAB/COB × dsh/Jiuwen/AgentScope; compliance + footprint + adapter cost) | RQ4 · §6.5 | **protocol fixed, results pending**; no pre-claim of success or score comparability; claim bounded to frameworks/adapters actually run |

## 6. Experiments and literature to supplement

### 6.1 Archival-release scope and deferred work

**Done before freeze (2026-12-27)**
1. DataAgentBench round count re-verified with `eval/summarize.mjs`: bare r1 (54 trials) · clean base r1 (54) · tuned r1–r5 (270; 53/54 each round); **macro Pass@1 and raw pass counts reported separately** (C9b).
2. `verify` statuses closed: C3 (source), C9 / C10 / C11 (issue #186), C9b (`eval/summarize.mjs`) — no `verify` rows remain. External baselines verified: Biz paper baseline strict 43.3% (arXiv:2610.20424 HTML; DeepSeek-V4.1-Flash G 46.7 / P 92.0 / F 96.7 / IF 9.3, 3 runs per task); COB 10 upstream bare models (upstream README; weighted 550/204 best: CA .829 · FA .754 · JRA .725 · MC .708 · EOC .659 · ECR .382; different backbone); DAB public baselines #176 0.7530 / #144 74.2% (issue #186 §1).
3. Efficiency-table gaps filled: DataAgentBench cost fields derived from trace ndjson (`status.usage.totalTokens`; `step_start` / `tool_call` event counts; bare r1, clean base r1, tuned r1–r5 pooled 270); COB tool calls = upstream `Steps` 16.1 (upstream defines `Steps` as total tool invocations; no separate LLM-step count).
4. Targeted re-runs labelled in every experiment card (bird fix12; COB 13 + 7 anchors → 6; Biz 15 → 8; none presented as one-shot).

**E4 status (RQ4).** The cross-framework protocol, frozen list, controls and metrics are fixed in §6.5; the Jiuwen and AgentScope full single runs are not yet executed. The manuscript states the protocol and an explicit results placeholder; no score, compliance rate or success claim is made until those runs complete and their traces are archived.

**Deferred to Future Work — NOT run for the archival release (state as future work, do not imply results)**
- DataAgentBench matched-round bare / full rerun on a frozen configuration;
- complete L1 / L2 / L3 ablation;
- COB / Biz same-model, same-harness no-semantic-layer control;
- independent blind audit of the 74 bird rulings;
- a fifth benchmark; large-scale cross-model comparison; extensive repeats on all tested scenarios.

### 6.2 Literature to collect

- Text-to-SQL / NL2SQL and schema linking (Spider, BIRD, RAT-SQL, DAIL-SQL …);
- semantic layers / metrics layers, data virtualization, data mesh (domain ownership, federated governance);
- knowledge graphs and ontologies (RDF/OWL, GraphRAG), retrieval-augmented generation;
- tool protocols (MCP), LLM agent harnesses and data agents;
- agent evaluation and benchmark governance (DataAgentBench issue #186; CloudOpsBench; BizAgentBench arXiv:2610.20424; DataAgentBench arXiv:2603.20576; BIRD mini-dev);
- organizational learning / knowledge management (tacit–explicit, SECI), end-user development, playbooks / SOP governance.

## 7. Limitations (six to state explicitly in §7/§8)

1. **No complete layer ablation.** L1, L2 and L3 contributions cannot be separated quantitatively.
2. **Targeted SOP refinement in some experiments.** Final scores are not one-shot generalization on a frozen configuration (bird L3 sections, COB SOP revision, Biz L3/AGENTS refinement).
3. **Missing no-semantic-layer controls for some scenarios.** COB and Biz mainly demonstrate system capability and applicability; only DAB has a bare control.
4. **No multi-round variance estimate.** Unified-build results are single-round (or merged latest-per-question), with no statistical significance claim.
5. **No benchmark designed for semantic layers.** Existing benchmarks give task-level indirect evidence only; COB / Biz are task-level benchmarks, not clean measurements of semantic-layer value.
6. **E4 evidence is bounded to the frameworks and adapters actually run.** Only `dsh` has existing original-framework results; Jiuwen and AgentScope runs are pending at this stage; no claim of universal framework consumption, and cross-model comparison remains out of scope.

## 8. Section-level core conclusions and overclaim guardrails

| § | Core conclusion | Must not overclaim |
|---|---|---|
| 1 Introduction | LLM agents in business systems need a governed semantic substrate; 4 RQs; 4 contributions | Not a new data agent; no leaderboard framing; cross-framework consumption is an E4 question, not an assumed architectural property |
| 2 Related work | TSM/DLR differ from schema linking, OBDA / R2RML, metrics layers, KG / ontology, RAG and tool protocols in that they govern ownership, provenance and conflict across levels | Not "first semantic layer"; no claim of a complete survey; semantic layer ≠ knowledge graph; R2RML/OBDA are declarative mappings, not direct counterparts |
| 3 TSM | Three levels by owner and change rhythm; admission criteria; `disputes > L3 > L2 > source literal`; governance model attributes | No empirical claim that three levels are necessary; `disputes` is not a fourth layer; attributes not yet implemented are design principles; admission is on demand, not a token-count threshold |
| 4 DLR | PE = non-materialized projection `(T, A, R, C, S)`; LE–PE 1:N; PAS routing; grounded attributes; unified `dlr-v2` with table / state PE; worked example | Not an ontology language, KG or schema standard; no claim beyond the scenario classes tested |
| 5 System Architecture | MCP delivery by profile; scenario packages; AGENTS operating layer; progressive disclosure path; thin adapter contract | Framework-specific work is confined to the adapter; upstream loop unedited; E4 tests whether the contract generalizes across frameworks; cross-model out of scope; no engineering-performance claims |
| 6 Experimental Evaluation | E1 adjudication, E2 navigation/arms, E3 stateful diagnosis, Biz native-harness integrated operations, E4 cross-framework portability; cost and boundaries | 500/500 is adjudicated agreement; COB/Biz results after targeted refinement; DAB gaps observed, not causal; single round, no variance estimate; no layer ablation; no COB/Biz bare control; E4 results pending until fixed-protocol runs complete |
| 7 Discussion | When semantic layers help; layer weight follows the workload (L1/L2 core vs L3-heavy); benchmark incentives: compliance is necessary, not sufficient (no upstream-loop modification; fewer, business-friendly prompts); call for semantic-layer benchmarks | No causal attribution beyond the design; do not present the study as a leaderboard comparison; future-work items stay framed as outlook |
| 8 Limitations and Ethics | The six limitations (§7 above); leakage, variance, reproducibility, cost | No statistical significance claims; no claim of independent-ruling audit; E4 bounded to frameworks/adapters run |
| 9 Conclusion | Answer RQ1–RQ4 with boundaries | No new claims or numbers not in §6 / the claim ledger |

## 9. Writing order

1. §3 TSM — fix the three-level governance model, admission, ownership, conflict precedence.
2. §4 DLR — formally define LE/PE, ARCS, PAS, Table/State PE unified template.
3. §6 Experiments — setup, protocols, results, limits, then the unified results tables.
4. §5 System Architecture — describe the implemented architecture; do not let implementation details drive the method definitions.
5. §7–§8 Discussion and Limitations — explain why scenarios differ; state what cannot be claimed yet.
6. §1–§2 and Abstract — write last, once the RQs, contributions and results are stable.

## 10. Open checklist

- [x] DAB counts re-verified (`eval/summarize.mjs`); C9b verified; macro vs raw separated everywhere.
- [x] Efficiency-table cost fields filled (DAB from trace ndjson; COB tool calls = upstream `Steps`).
- [x] External baselines verified (arXiv:2610.20424 HTML; Cloud-OpsBench README; issue #186).
- [x] Full draft `manuscript.md` (Phase 1 rewrite 2026-12-29): §3, §4, §5, §6, §7–§8 review passes applied; Figures 1–4 placeholders in place; author/acknowledgement placeholders awaiting author input.
- [x] §3–§4 drafted in `manuscript.md` (implementation status marked per governance attribute; §4 review edits applied 2026-12-27).
- [x] §6 drafted in `manuscript.md` from the claim ledger (Tables 2/6/7 carry macro/raw and rerun labels; guardrails applied; §6 review edits applied 2026-12-27; E4 protocol fixed, results pending).
- [x] Bird 74-ruling audit trail documented (`docs/paper/bird-adjudication-audit.md`; generator `docs/paper/scripts/gen-bird-audit.mjs`): type family, `sop.md` anchor, ruling expected, archive round; independent blind audit stays Future Work.
- [x] `refs.bib` created (14 entries; OBDA and METRICS are Phase 1 stubs to verify before publication; benchmark identities verified from repo/arXiv metadata; library entries to re-verify against publisher records); trace bundle paths + Biz SHA256 checked 2026-12-27.
- [ ] Deferred experiments (§6.1) stay Future Work — no run without a plan and confirmation.
- [ ] Author list, affiliations and acknowledgements (author input required); Fig. 1–4 artwork.
