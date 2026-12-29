# Three-Level Semantic Modeling for LLM Data Agents: Decoupled Representation, Semantic Governance, and Progressive Disclosure

*Archival preprint / provenance release, frozen 2026-12-27; revised 2026-12-29 (editorial: §3.1 anchoring wording, §5.3/§6.1 harness scope and run provenance, §6.6 modeling-effort accounting; no result numbers changed). Numbers follow `claims-evidence.md`; scope boundaries follow `paper-argument-map.md`. Bracketed citation keys refer to `refs.bib`.*

**Authors and affiliations.** [To be completed by the authors before publication.]
**Acknowledgements.** [To be completed by the authors before publication.]

## Abstract

LLM data agents must bridge natural-language questions and heterogeneous structured sources. We argue that the bottleneck is not only model capability or SQL generation but the absence of a governed semantic layer between data sources and agent prompts. We present Three-Level Semantic Modeling (TSM) and its data-source-level foundation, Decoupled Logic Representation (DLR). TSM separates three levels of semantic knowledge by owner and change rhythm — a data-source level (L1, `dlr`), a domain-consensus level (L2, `consensus`), and a task-SOP level (L3, `sop`) — with explicit admission criteria, ownership, progressive disclosure, and a cross-layer conflict precedence (`disputes > L3 > L2 > source literal`). DLR represents an L1 source as logical entities (LE) and non-materialized physical-entity views (PE) defined by ARCS projections over a table space and routed by PAS relations; one unified template (`dlr-v2`) covers table and state PEs. A scenario-package runtime serves the layers progressively through MCP tools. We report four protocol-labelled case results, not a leaderboard. birdminidev gold agreement is 426/500 (85.2%); 500/500 counts only after 74 author-written L3 overturns. DataAgentBench macro Pass@1 0.9792 is a tuned five-round historical arm; the one-round bare control is 0.7000 and the sanctioned-only base is 0.7567. CloudOpsBench JRA 744/754 (98.67%) is after an L3 SOP revision and targeted re-runs, and is not evidence for L1/L2. BizAgentBench strict 45/50 (90%) is an assisted setting after targeted refinement of non-strict cases (35/50 → 42/50 → 45/50), not one-shot generalization. Five boundaries remain: no complete layer ablation, targeted SOP refinement in some experiments, missing no-semantic-layer controls for two scenarios, no multi-round variance estimate, and no benchmark designed to measure a semantic layer.

## 1 Introduction

LLM data agents are asked to answer questions and complete tasks over data that is rarely a single clean database: relational tables, state snapshots, APIs, and policy documents coexist, each with its own ownership, vocabulary and failure modes. Current agents typically receive a flat context assembled from schema descriptions and retrieved documents, then generate SQL or tool calls. That approach scales poorly in three ways. First, the same wording may mean different things across sources, and conventions that hold in one scenario are mixed with facts about the data source itself. Second, the assets are often inconsistent — a question, its hint, the underlying data and the reference answer may disagree — and nothing in the prompt says who has the right to adjudicate. Third, context is finite while search space is not: without a semantic layer there is no principled way to decide what to expose at each step.

We argue that the research question sits upstream of schema reading and SQL generation: how should heterogeneous sources be represented for LLM agents, how should domain knowledge be separated from source facts and task procedures, and how should the resulting substrate be governed and delivered? We answer with a two-part design. **Three-Level Semantic Modeling (TSM)** organizes scenario knowledge into a data-source level (L1, `dlr`), a domain-consensus level (L2, `consensus`) and a business-logic / task-SOP level (L3, `sop`), with explicit admission criteria, ownership, conflict precedence and progressive disclosure. **Decoupled Logic Representation (DLR)** is a concrete L1 representation in which business objects (logical entities, LE) are decoupled from their physical realization: each physical entity (PE) is a non-materialized projection of a physical source defined by ARCS — an anchor (A), a row space (R, including multi-slot `unwind`), a column selection (C), a semantic annotation (S) — plus a table space (T) that may be a single table or a parameterized family of tables. PAS relations route between LEs at the level of public attributes.

The semantic substrate is exposed through an MCP tool surface [MCP], delivered as self-contained scenario packages, and consumed by an agent harness whose runtime discipline (`AGENTS.md`) binds the authority order of the layers. DLR is the representation foundation, TSM is the governance method, progressive disclosure is the delivery mechanism, and the agent is the consumer.

This paper is organized around three research questions:

- **RQ1.** How can heterogeneous physical data resources be given a unified, reusable logical representation?
- **RQ2.** How should semantic knowledge be organized across levels, and how are ownership and conflict managed?
- **RQ3.** What can this semantic infrastructure do across different data-agent tasks, and where are its boundaries?

**Contributions.** (1) **Three-Level Semantic Modeling (TSM)**: L1/L2/L3 with admission criteria, knowledge ownership, conflict precedence and progressive disclosure. (2) **Decoupled Logic Representation (DLR)**: LE/PE decoupling, ARCS projection (including `unwind` and table space), PAS routing, grounded attributes and PE-as-view-contract, in one unified template (`dlr-v2`) with table PE and state PE. (3) **Progressive Semantic Delivery Architecture**: an MCP semantic service interface and a scenario-package contract delivering layers progressively with a profile-dependent tool surface; cross-harness portability is an architectural property, not an empirical claim of this paper. (4) **A cross-scenario empirical study**: four heterogeneous scenarios, each answering a different question — whether semantics can arbitrate (birdminidev), improve navigation (DataAgentBench), support stateful reasoning (CloudOpsBench), and support integrated mixed-asset operations (BizAgentBench) — with explicitly labelled protocols and stated evidence boundaries.

This is an archival preprint / provenance release (frozen 2026-12-27). We report existing results with their labels and do not claim statistical significance or causal attribution where the design does not support them; Section 8 states the five principal limitations.

## 2 Related Work

**Text-to-SQL and schema linking.** A large body of work maps natural-language questions to SQL over relational schemas, from early cross-domain benchmarks [SPIDER] to large-scale, evidence-grounded evaluation [BIRD], and to relation-aware schema encoders [RAT-SQL] and in-context methods [DAIL-SQL]. These systems assume a question and a schema (plus optional evidence) are the inputs and focus on query construction. Our concern is upstream: what semantic representation should exist between the source and the prompt, and how should conflicting evidence, data and reference answers be adjudicated without editing any of them.

**Semantic layers and metrics layers.** BI-oriented semantic layers and metrics layers define business concepts, dimensions and measures over warehouses. DLR shares the view-based spirit — a PE is a view, not materialized — but targets agent execution rather than reporting: a PE carries an anchor (the WHERE / join key), a row space (including row-level `unwind` of multi-slot foreign keys), a table space, and a view contract, and an LE is a scenario-scoped business object whose public attributes are grounded on one or more PEs.

**Knowledge graphs and ontologies.** RDF/OWL ontologies and knowledge graphs provide formal vocabularies and relations. TSM deliberately rejects a universal, nested mega-ontology: LEs are flat and scenario-scoped, and every attribute is grounded on a traceable source (`column`, `field`, `observation`, or `derived`) rather than being freely declared. The question is not expressive power but whether business staff can read, review and own the model.

**Retrieval-augmented generation and GraphRAG.** RAG [RAG] and graph-based variants [GRAPHRAG] retrieve text context for a query. In our design, a LE is the natural schema anchor for knowledge: knowledge endpoints (document collections, retrieval services) hang under LEs, so the semantic layer navigates to the right endpoint, while retrieval inside an endpoint (including GraphRAG internals) remains the job of the retrieval system. L2 consensus is not a document store and is not called a knowledge base; it holds scenario-level, non-workflow conventions built on L1.

**Tool protocols and agent harnesses.** The Model Context Protocol [MCP] provides a standard tool surface. Our delivery layer attaches the semantic service through MCP, or — where a native harness has no MCP client (BizAgentBench) — through a thin local HTTP bridge onto the same service; upstream harness code is not edited. The semantic asset is kept independent of any particular harness or backbone model. Cross-harness and cross-model portability is an architectural claim; this paper does not report a controlled cross-harness experiment.

**Agent evaluation and benchmark governance.** External benchmarks evaluate end-to-end task success: DataAgentBench [DAB] for multi-database analysis, Cloud-OpsBench [COB] for agentic root-cause analysis, and BizAgentBench [BIZ] for long-horizon business operations. Our study reuses these benchmarks as scenario environments and adds governance observations (Section 6.2.2). No existing benchmark is designed to measure a semantic layer: current boards either rank backbone models plus generic harnesses or reward benchmark-specific overfitting.

**Organizational knowledge and governance.** The ownership model of TSM is aligned with domain ownership and federated governance in data mesh [DATAMESH] and with the tacit-to-explicit knowledge-creation cycle in organizational learning [SECI]. We use these as design principles and outlook; the evaluation is task-level and does not measure organizational outcomes.

## 3 Three-Level Semantic Modeling

This section answers RQ2: how semantic knowledge is organized across levels and how ownership and conflict are managed.

### 3.1 The three levels

TSM sorts what it takes to answer a question by **who maintains it and when it changes**. The levels are ownership lines, not three document types.

| Level | Key | Answers | Maintained by | Change rhythm |
|---|---|---|---|---|
| Data-source level (L1) | `dlr` | What this domain has and how to navigate it: business objects, surfaces, anchors, relations, capabilities | the data side | with the schema / data sources |
| Domain-consensus level (L2) | `consensus` | How a question's wording is computed or filtered: term-to-value mappings, conventions, background | domain business staff | with the business's conventions |
| Business-logic level (L3) | `sop` | How this kind of question is settled: playbooks, exceptions, traps, closure discipline | business staff | with the process / playbook |

The three levels are anchored **in parallel** as authority lines over the same scenario: none is a preprocessing step for another, and the conflict precedence (Section 3.3) applies across all three. Consumption is progressive rather than simultaneous (Section 3.5): the agent recalls candidate objects at L1 first and retrieves L2 or L3 when the current step needs a convention, a procedure or a ruling; a cross-level conflict is resolved by consulting the levels involved under the precedence order. TSM is **schema-level only**: instance-level facts (concrete row values, per-snapshot state, concrete entity lists) are outside the semantic system and are computed on demand or fetched through external tools.

### 3.2 Admission criteria

A piece of knowledge is assigned by asking, in order:

1. Is it a fact about some specific row or batch of data? Then it is outside the system.
2. Is it a fact about the data source itself (value domains, granularity, sample windows, join keys)? Then it belongs to **L1**.
3. Is it a mapping from question wording to model terms, or a convention that holds only with the scenario's business context (and is not a workflow)? Then it belongs to **L2**.
4. Is it a playbook, exception or trap for a kind of question? Then it belongs to **L3**.

L3 admission is on demand and limited to three tiers: (1) a dataset defect, (2) the question is wrong without the section, or (3) the question costs more than 150k tokens without the section (an admission heuristic, not a hard per-question constraint). A section is re-run after every edit. Section shapes follow the workload: a single-query task receives a settlement clause; a diagnosis task receives a decision tree; a long-horizon operation receives an operational playbook.

### 3.3 Ownership and conflict precedence

On conflict, the cross-layer precedence is

`disputes > L3 > L2 > source literal`

A strictly matching L3 section is the highest authority for its question; L2 conventions outrank the source literal; L1 states the source's actual structure. **`disputes` is a governance mechanism, not a fourth layer.** A dispute is a recorded adjudication: in birdminidev, a question-level ruling is published as an L3 section tagged `dataset issue`, with a conflict type and a per-question ledger entry. The runtime precedence is carried by the agent's operating layer (`AGENTS.md`) together with exact-match retrieval of L3 sections (`dlr_search_sop`). Write-back is auditable through external snapshots rather than a per-entry version field: the ruling is published in `sop.md` with its type tag and required output form, the per-question ledger records the resulting verdict, and each re-run archives the knowledge snapshot, so a change to a ruling can be traced to the snapshot on which the verdict was made.

### 3.4 A knowledge governance model

We describe a semantic item by eight attributes. The manuscript marks the implementation status of each attribute explicitly; not all are full schema fields today.

| Attribute | Meaning | Status in the current implementation |
|---|---|---|
| Layer | which level | **Implemented** — separate source trees, build indexes and MCP tools for L1/L2/L3 |
| Owner | who maintains it | **Design principle** — ownership lines are documented; no per-entry owner field yet |
| Scope | where it applies | **Partial** — L1 is scenario-package scoped; L2 entries carry `source_qids` or `system` fields and per-file splits; L3 scope is the verbatim question title, symptom-wording class or problem-class title, enforced by exact-match retrieval |
| Source | provenance / evidence anchor | **Partial** — L1 points at its physical anchor (`physical_table_id` / `resource`); L2 provenance fields exist in some scenarios (`source_qids`, `anchors`, `basis`, `source_cases`) but not all; L3 metadata is scenario-specific (type tags, systems, source), not uniform |
| Admission | why it may sit on this layer | **Convention** — the four-question classification and the L3 three-tier admission; type tags in `sop.md` |
| Version | version and effective time | **External** — git commits, L1/L2 freeze references, per-pass knowledge snapshots in trace bundles, rebuilt indexes; no per-entry version field |
| Precedence | conflict priority | **Implemented as instructions** — `AGENTS.md` and exact-match retrieval; documented in the concept specification |
| Audit | modification / ruling record | **Partial** — per-question ledgers, complete trace bundles, ruling text with type tags; no independent audit yet |

We present these attributes as an organizing model, **not** as fully implemented machinery: `Owner` is a design principle, `Version` relies on external snapshots, and `Audit` has no independent review yet.

### 3.5 Progressive disclosure

Progressive disclosure is the consumption contract of the semantic layer. The agent recalls candidate business objects at L1, resolves the physical surface only through the PE mapping, and retrieves L2 or L3 content when the current step needs it. L1 recall never exposes physical table or column names; physical access is unlocked by the PE mapping. L3 is retrieved per question: only the section that restates the question is returned, so a section's cost is paid only on the question it addresses. The concrete tools and the two-hop protocol are given in Section 5.2.

> **[Figure 1 about here]** — TSM three levels and data flow (see `figures/`).

## 4 Decoupled Logic Representation

This section answers RQ1: how heterogeneous physical resources are given a unified, reusable logical representation.

### 4.1 Logical entities and physical entities

A **logical entity (LE)** is a pointable business object with an independent lifecycle (an account, a player, a service, a case). LEs are scenario-scoped and flat: we do not build a universal, nested ontology. A **physical entity (PE)** is the surface through which an LE is realized. The relation is one-to-many: an LE is a container of PEs, and one physical table may be projected to several PEs and several LEs, each with its own projection.

A PE is **a view, not materialized**. It is defined by the tuple

`PE = ⟨T, A, R, C, S⟩`

*Notation:* we write the table space `T` explicitly into the tuple so that a single table and a parameterized family of tables are distinguished uniformly; ARCS names the four view-defining parts (Anchor, Row space, Columns, Semantics), and `T` is the dimension over which they are projected.

- **T — table space.** The physical table, or a parameterized family of homogeneous tables (for example, one PE over 2,753 per-ticker tables, with the anchor symbol parameterizing the table name).
- **A — anchor.** The join / filter key, and at fetch time the WHERE key: the agent retrieves the few rows carrying the anchor value rather than the whole table.
- **R — row space.** A row filter, or an `unwind` expansion that turns a multi-slot foreign key (e.g., 22 starting-slot columns) into one row per slot. This is a set definition, not a wide-table trim.
- **C — columns.** The columns the view promises; keys are `{LE}.{public attribute name}`, values are physical columns or field paths.
- **S — semantics.** What those columns mean in business terms and how to read them.

**ARCS connects PE to the physical table — not PE to LE.**

### 4.2 PAS: semantic routing between entities

A **PAS** relation connects two LEs at the level of public attributes. It carries a predicate (direction, verb, cardinality), an addressing coordinate (the attribute where the route lands, on one side or on a bridge PE) and a semantic note. The model declares that an association exists and where it starts; the path is the agent's to find. Any cross-LE association must be walkable (closure).

### 4.3 Visibility, grounding, and the view contract

**Visibility.** `public: true` promotes a PE attribute onto the LE's public face: it enters recall and is an addressing target for PAS. Private attributes remain visible when the agent drills into a PE. Unmapped columns are outside the model. The publication rule is explicit: only an attribute marked `public: true` is promoted. This gives a closed-world view contract: the PE mapping returns only the modeled columns, and columns outside the view are reachable only through a controlled drill-down path that requires a modeling-gap feedback in the answer. The MCP tools that realize this path are described in Section 5.2.

**Grounding.** Every attribute has a traceable source: `column` (a physical column), `field` (a non-relational field path), `observation` (a readable field of an observation surface, tied to a reading template), or `derived` (a derivation rule, e.g., an `unwind` slot). An attribute does not have to be a physical column, but it must be grounded; there is no free-floating ontology. Each public attribute must be held by at least one PE under its LE.

### 4.4 One unified template with two PE kinds

All four scenarios are modeled with one schema, `mapping_type: dlr-v2`:

- **Table PE** — `physical_table_id` names a table or a parameterized table family; attributes bind to `column` or `field`.
- **State PE** — `resource` names an observation surface (deployments, pods, logs, endpoints, or a business world's record surface); attributes bind to `observation` through a reading template.

The scenario **profile** (table / state / mixed) is derived from the kinds of PEs present and determines the tool surface; it is no longer a separate template. `dlr-state` is a read alias for the state profile, and the earlier `dlr` template is legacy. Migration of all four scenario packages to `dlr-v2` was checked for recall parity before results were recorded (for birdminidev, all 500 questions retained identical top-5 LE recall).

> **[Figure 2 about here]** — DLR LE/PE with ARCS/PAS and the progressive-disclosure tool path (see `figures/`).

### 4.5 Design principles from the case studies

Three principles recur across the scenario packages:

- **PE as projection** — physical shape (wide slot columns, thousands of homogeneous tables, fragmented dimension tables) is folded into one business-facing relation surface; a small fragment table attaches to its main LE as an extra PE rather than becoming its own object.
- **Flat LEs** — the model covers the current scenario's business objects, not an abstract universe.
- **Business-readable view** — LEs, PEs, capabilities and knowledge endpoints use business vocabulary, so the same source is readable by business staff and executable by the service.

## 5 System Architecture

### 5.1 TSM Core Service

The TSM Core Service stores each scenario's semantic model in two indexes. A vector store (LanceDB) holds four kinds of rows — `logical_entity`, `entity` (PE), `attribute` and `pas_relation` — and serves L1 recall; for table profiles, `attribute` rows include PA bindings; for state profiles they are observation fields. A graph store — in-memory by default, Neo4j-compatible — holds LE, LA (public LE attributes, deduplicated across PEs), PE, PA (PE attributes) and PAS nodes/edges, and serves the structural queries. L2 consensus and L3 SOP are built into their own retrievable indexes. The service provides build, verify and grade commands; each scenario package ships its sources, so the same pipeline builds all four scenarios. The MCP tools that expose these indexes are specified once in Section 5.2.

### 5.2 MCP tool surface

The semantic service exposes tools through MCP. **This subsection is the single source of truth for tool names, counts and parameters; other sections refer to it.** The tool surface depends on the scenario profile (verified counts, claim C3):

- **Table / mixed profiles — 8 tools**: `dlr_semantic_query` (L1 recall), `dlr_search_consensus` (L2), `dlr_search_sop` (L3, exact-match question retrieval), `get_pe_mapping` (the mandatory second hop: source, modeled columns, anchor, read hints), `get_full_data_info` (drill-down), `get_le_attrs` (public LE attributes), `get_pas_relation` (LE-to-LE routing) and `execute_sql` (read-only query execution, guarded by a timeout). A scenario manifest may trim tools: DataAgentBench removes `execute_sql` (execution goes through the benchmark's own data-plane tools), giving 7 tools.
- **State profile — 3 tools**: `state_model_query` (L1 model slice: objects, surfaces with reading templates, relations), `dlr_search_consensus`, `dlr_search_sop`.
- The legacy `dlr` template has 7 tools.

The tool surface realizes the consumption contract of Section 3.5: L1 recall never exposes physical table names or paths; the agent must pass through `get_pe_mapping` to obtain the source pointer and the modeled view.

### 5.3 Scenario packages and the agent layer

A **scenario package** contains everything needed to build and evaluate one semantic layer: `sources/configs/DLR/*.yaml` (L1), `sources/consensus/*.jsonl` (L2), `sources/sop.md` (L3, with an optional generic `sop_base.md`), an `eval/` directory with the evaluation adapter, `fixtures/` with reference fixtures, and `results/` with run archives. One scenario manifest declares the package and any tool exclusions.

On the agent side, the semantic service is attached without editing the agent loop or tool pipeline. birdminidev, DataAgentBench and CloudOpsBench run on the project's harness (`dsh`, the DeepSeek agent harness used in this study), which consumes the service over MCP and loads the scenario package. BizAgentBench keeps its native benchmark harness and environment: a thin external runner adapter swaps its two knowledge-tool callbacks (`search_knowledge`, `read_document`) for the three semantic tools and appends a retrieval note to the environment policy, leaving the benchmark's record and action tools, customer simulator and verifier untouched (Section 6.4). In all four scenarios the runtime discipline is carried by an operating layer (`AGENTS.md`) that states the tool table, the layer precedence, the two-hop rule, evidence requirements and the drill-down feedback contract. This is what binds the authority of L3: without an operating layer the precedence order exists only on paper.

We emphasize the scope of this claim: the architecture is harness-agnostic and model-agnostic by construction; three scenarios have been run on `dsh` and BizAgentBench on its native harness. **We do not report a controlled cross-harness experiment in this paper**; cross-harness portability remains an architectural claim.

### 5.4 Evaluation harness

Each scenario keeps a per-question ledger (`questions.csv` and a summary) and a complete trace bundle: the three-level knowledge snapshot, raw run logs, grading outputs and, where applicable, a `final_ledger.csv`. The ledger dedupe takes the latest pass per question; targeted re-runs are recorded as separate batches. This makes every number in Section 6 auditable. Appendix A lists the artifacts.

> **[Figure 3 about here]** — TSM Core Service and agent harness architecture (see `figures/`).

## 6 Experimental Evaluation

### 6.1 Setup

**Scenarios.** Table 1 summarizes the four scenarios. All four run the same backbone model (DeepSeek-V4.1-Flash); birdminidev, DataAgentBench and CloudOpsBench run on `dsh`, while BizAgentBench runs on its native benchmark harness, with the semantic service attached as described in Section 5.3.

**Table 1 — Scenario matrix.**

| Scenario (benchmark) | Source form / PE kind | Scale | L1 / L2 / L3 sources | Tool surface | Role and label |
|---|---|---|---|---|---|
| birdminidev [BIRD] | relational tables (SQLite), table PE | 11 databases, 500 queries | 11 L1 YAML · 91 L2 entries · 190 L3 sections (13 conflict types; 74 `dataset issue` overturns) | table profile, 8 tools | Conflict adjudication; gold-agreement ledger and adjudicated ledger; single round + targeted second pass |
| DataAgentBench [DAB] | multi-store SQL (SQLite / DuckDB / PostgreSQL / MongoDB), table PE | 12 datasets, 54 queries, 9 domains | 12 L1 YAML · 35 L2 entries · generic `sop_base` + 54 per-question L3 sections (tuned set) | 7 tools (`execute_sql` trimmed; execution via the benchmark's data plane) | Bare control / sanctioned-only clean base / tuned full three-level; 1 round vs 5 archived rounds |
| CloudOpsBench [COB] | state / observation surfaces (JSON), state PE | 754 cases, 2 systems, 12 families, 57 fault types | 2 L1 YAML · 15 L2 entries · 5 L3 sections | state profile, 3 semantic tools + upstream data-plane tools | Stateful diagnosis; unified-build single round + targeted re-runs; L3-heavy |
| BizAgentBench [BIZ] | mixed assets: data + API capabilities + documents; state PE + capabilities | 50 long-horizon tasks (30 Operations Desk + 20 PSP); 404 collections / 3,121 records / 601 capabilities / 789 documents | 3 L1 YAML · 191 L2 entries · 50 L3 sections | state profile, 3 tools (`dlr_l1/l2/l3` replace `search_knowledge` / `read_document`) | Integrated operations (flagship); assisted setting; unified-build single store + targeted L3/AGENTS refinement |

**Protocol labels.** We use three labels and never mix them in one number: *sanctioned-only* (knowledge is built strictly from the benchmark's sanctioned inputs), *tuned* (per-question or task-specific semantic content) and *assisted* (official knowledge tools replaced by the semantic tools). The DataAgentBench arms carry these labels explicitly; BizAgentBench is an assisted setting; birdminidev's L3 rulings and CloudOpsBench's SOP are labelled where they apply.

**Run provenance.** The frozen unified-build runs were produced from 2026-12-20 to 2026-12-26. The three `dsh` scenarios ran on `dsh` 0.3.0-rc.4; BizAgentBench ran on its native benchmark harness. Embedding indexes use `BAAI/bge-small-zh-v1.5` for birdminidev and CloudOpsBench and `BAAI/bge-base-en-v1.5` for DataAgentBench and BizAgentBench. Per-run dates, knowledge snapshots and SHA-256 hashes are archived in the trace bundles (Appendix A).

**Metrics.** birdminidev is graded on answer agreement with the gold reference; for defective questions, an L3 ruling calibrated to the true reading yields an *overturned* verdict tagged `dataset issue`. DataAgentBench is scored by each query's upstream validator: Pass@1 is a stratified macro mean over the 12 datasets; we also report the raw trial pass count, which is not the same quantity (e.g., 43/54 = 79.6% raw vs macro 0.7567). CloudOpsBench uses the upstream scorer: outcome CA (component accuracy), FA (fault-type accuracy) and JRA (joint RCA accuracy, both correct); process MC (milestone coverage), EOC (evidence-order consistency), ECR (evidence closure rate) and EE (evidence efficiency). BizAgentBench uses deterministic G (goal), P (process) and F (protection) checks; strict success requires G∧P∧F, and intermediate failure IF = ¬(P∧F).

**Unified-build reporting protocol.** After the `dlr-v2` consolidation, each scenario was run once on the unified build (single-round score; no 3- or 5-round averaging), and results are reported beside the pre-migration archived result. Unified-build single-round numbers carry no variance estimate. Targeted re-runs on failing questions are reported as such; strict responses are never re-run.

**Table 2 — Main results per scenario.**

| Scenario | Headline result | Evidence label |
|---|---|---|
| birdminidev | Gold agreement 426/500 (85.2%; UNCERTAIN 15; FAIL 59). Adjudicated ledger 500/500 only with 74 author-written L3 overturns (14.8%; 13 conflict types). Not plain accuracy. | Post-adjudication correctness; question, evidence, data and gold untouched; unified-build single round + targeted second pass on 12 questions; no bare-model arm by design |
| DataAgentBench | Tuned historical arm, not a causal effect. Full three-level macro Pass@1 0.9792 (5 archived rounds; raw 265/270) against bare 0.7000 (1 round; raw 38/54) and sanctioned-only 0.7567 (1 round; raw 43/54); observed difference +0.2792 (+27.9 pp). | Bare and clean base are 1 round; full is 5 archived rounds; clean base and tuned are independent modeling sets; no layer ablation |
| CloudOpsBench | After L3 SOP revision and targeted re-runs; not an L1/L2 result. JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%); process MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974; 16.1 steps. | L3-heavy end — gains mainly from SOP + AGENTS operating layer; no layer ablation; pre-migration archived 190-round ledger (JRA 753/754) labelled separately |
| BizAgentBench | Assisted setting; targeted refinement; not one-shot. Strict 45/50 (90%) · G45 · P48 · F50 · P∧F 48 · IF 4%, merged from 35/50 → 42/50 → 45/50 on non-strict cases only. | Strict cases never re-run; L1/L2 unchanged; not a 3/5-round mean; not one-shot generalization |

### 6.2 E1 — Table QA: two complementary questions

birdminidev and DataAgentBench form one evidence line on table PE. E1a asks whether semantics can arbitrate conflicting assets; E1b asks how much a semantic layer adds over a bare model and how far the template generalizes.

#### 6.2.1 E1a — birdminidev: semantic conflict adjudication

**Question.** Can an agent give the correct answer when the question, its evidence, the underlying database and the gold reference disagree — without modifying any of the four?

**Formalization.** We treat each affected question as a conflict quadruple (Q, E, D, G): question, evidence (hints), database (actual data), and gold reference. The 74 conflicts fall into 13 types (Table 6), grouped at the paper level into three families: gold/reference defects (counting object, text-as-number, SQL precedence, join fan-out, time-series aggregation, denominator ambiguity, sign/direction, half condition, boolean inversion, ties, type/dimension mismatch), an evidence defect (evidence-versus-gold mismatch), and a data-source gap (missing partition or sample window). The family grouping is ours; per-question ids and rulings are in the scenario's detail ledger.

**Invariant.** Q, E, D and G stay original. No data, evidence, question or gold is edited; the semantic layer is an external adjudication substrate, not a data repair.

**Mechanism.** The cross-layer precedence (`disputes > L3 > L2 > source literal`) makes the conflict explicit and decidable. L1 states the source's actual facts, so the agent can see where a hint and the data disagree; L2 carries domain conventions; L3 provides one question-level ruling per conflict question, stating the caliber and the required output form. Admission is on demand: only conflicting or failing questions receive a section. Each ruling is tagged `dataset issue` in `sop.md`; the grader uses the tag to score an answer under the ruling as an *overturned* verdict rather than against a broken gold.

**Dual ledger (do not merge).** Ledger A reports agreement with the original gold: PASS 426/500 (85.2%), UNCERTAIN 15, FAIL 59. Ledger B reports adjudicated correctness: 426 + 74 overturns (14.8%) = **500/500**, 0 wrong, 0 pending. Every one of the 74 overturns is anchored to its L3 ruling, conflict type and question id.

> **[Figure 4 about here]** — birdminidev conflict adjudication: the conflict quadruple (Q, E, D, G) with precedence and the dual ledger (426 gold-consistent + 74 adjudicated overturns = 500/500) (see `figures/`).

**Table 6 — birdminidev conflict typology (13 types in three families).**

| Family | Conflict type | Example question ids |
|---|---|---|
| Gold/reference defect | Counting object | q352, q416, q1037, … |
| | Text-as-number | q115, q847, … |
| | SQL precedence | q1247, q1265 |
| | Join fan-out | q263, q371 |
| | Time-series aggregation | q1094, q1115, … |
| | Denominator ambiguity | q94, q95, … |
| | Sign / direction | q819, q829, … |
| | Half condition | q137, q192, … |
| | Boolean inversion | q1205 |
| | Ties | q1389 |
| | Type / dimension mismatch | q1404 |
| Evidence defect | Evidence-versus-gold mismatch | q474, … |
| Data-source gap | Missing partition / sample window | q906, q944, q1500, q1501 |

*Example ids are illustrative; the complete per-question mapping and ruling anchors are in the scenario's ledger. Family assignment is a paper-level grouping and does not change any per-question ruling.*

**Unified-build verification (2026-12-25).** A single unified-build round over all 500 questions (L1/L2 unchanged) produced 485/500 (412 correct + 73 overturned, 6 wrong, 9 uncertain). Three grader-artifact fixes — without any model call — raised this to 488/500. Ten new and two amended L3 sections were then written and the 12 affected questions were run a second time (at most two passes per question); after this adjudication-rule completion pass, all 12 were correct. The resulting ledger remains 426 gold-consistent + 74 adjudicated overturns = 500/500, unchanged from the archived result; one question moved between ledgers (q1501 became gold-consistent, q1404 became a new dataset-issue overturn of the type/dimension-mismatch type). This pass verifies the adjudication rules after completion and is reported separately from the original gold-agreement count (Ledger A, PASS 426/500).

**Efficiency.** Mean 6.1 steps, 9.3 tool calls and 69.5k tokens per question (median 60.5k).

**Why no bare-model arm.** With defective gold, a gold-scored bare arm would be scored against a broken reference: correct answers would be marked wrong. The claim here is "correct answer under conflict", not "lift over a bare model"; the latter is the question of E1b.

**Limitations.** Rulings are author-written. This is mitigated by their being published in `sop.md`, typed, auditable per question, and by leaving all four assets untouched. In an enterprise deployment, business owners would author the rulings (Section 7.5). Multi-round variance for birdminidev was not measured: the unified-build result is a single round plus a targeted second pass on 12 questions.

#### 6.2.2 E1b — DataAgentBench: controlled gain and navigation

**Question.** With clean assets and an identical model and harness, how much does the three-level semantic layer add over the bare model, and how far does the same table-PE template generalize across heterogeneous stores?

**Arms (Table 7).** All arms use the same backbone model and the same harness; the semantic layer is the only knowledge-side difference.

**Table 7 — DataAgentBench arms.**

| Arm | Semantic layer | Rounds | Macro Pass@1 (stratified) | Raw trial pass count |
|---|---|---:|---:|---:|
| Bare control | none; official `db_description` + hints, `dab-tools` only | 1 × 54 | 0.7000 | 38/54 (70.4%) |
| Sanctioned-only clean base | L1 from `db_description.txt`; 35 L2 entries restating official descriptions; generic `sop_base` | 1 × 54 | 0.7567 | 43/54 (79.6%) |
| Full three-level (tuned) | L1 + L2 + `sop_base` + 54 per-question L3 sections | 5 × 54 | 0.9792 | 265/270 (98.1%) |
| Published same-model untuned refs | #176 FinDA 0.7530 (5 runs); #144 data-agent 74.2% | — | 0.7530 / 74.2% | — |

*Macro Pass@1 is the unweighted mean over the 12 datasets of each dataset's pooled pass rate; the raw trial pass count is passed trials / total trials and is not equal to the macro value (e.g., 38/54 = 70.4% raw vs 0.7000 macro). Bare and clean base are one round each; the full three-level result is five archived rounds. The sanctioned-only clean base and the tuned set are two independent modeling sets, not a controlled pair.*

**Three findings to highlight.** (1) Reorganizing schema information alone yields limited gain: the sanctioned-only clean base (macro 0.7567, raw 43/54) is close to the bare control (macro 0.7000, raw 38/54), both at one round, and sits at the level of the published same-model untuned baselines (0.7530 / 74.2%). (2) Domain consensus and business conventions may add value. (3) Task-level SOP can further improve particular questions. Findings (2) and (3) are **not layer-isolated**: the clean base and the tuned set are independent modeling sets and no ablation separates L1, L2 and L3.

**Boundary.** When rules allow only restating the official descriptions, the semantic layer collapses to the bare baseline (0.7567 ≈ 0.7000–0.753). The gain therefore comes from modeling conventions and arbitration, not from schema transcription.

**Generality.** The same table-PE template spans SQLite, DuckDB, PostgreSQL and MongoDB: a `databases` map, `source.{table_id, db_name, db_type}` with a dialect hint, and attribute `binding: column | field`.

**Incremental design (paper-only analysis, labelled).** On top of the sanctioned-only base, L3 SOP sections would be written only for questions that fail or are unstable; stably scoring questions would receive no per-question SOP. This follows the three-tier admission rule. Per-question SOP is classified as tuned and is no longer accepted by DataAgentBench; we report it as a labelled historical arm only.

**Governance observations (Table 4).** Analysis of the PR #178 traces (issue #186) shows review-driven answer hedging: 130/270 trials received an independent-review concern, 102 of those still passed, and 105 of the 237 passing trials called the return-answer tool more than once. On PANCANCER_ATLAS q1, all 5 rounds were revised after review — a first answer with named histology types only was extended with ICD-O-3 codes. Table 4 lists the statistics.

**Table 4 — DataAgentBench governance observations (issue #186).**

| Observation | Statistic |
|---|---|
| Trials receiving an independent-review concern (PR #178) | 130 / 270 |
| Concern trials that still passed | 102 |
| Passing trials calling the return-answer tool more than once | 105 / 237 |
| PANCANCER_ATLAS q1 rounds revised after review | 5 / 5 |
| Validators accepting padded answers (#160) | 103 / 104 |
| Under-specified gold issues filed | #107, #118, #119, #125, #45, #101 |

**Caveats.** The +27.9 pp macro gap is an observed score difference, not a strict causal effect: the bare arm is one round and the full arm is five archived rounds, and the clean base and the tuned set are independent modeling sets. C9b was verified by re-aggregating the result ledgers with the scenario's summarizer (rounded to four decimals: bare macro 0.7000, raw 38/54; clean base 0.7567, raw 43/54; tuned 0.9792, raw 265/270).

### 6.3 E2 — CloudOpsBench: stateful diagnosis with SOP

**Question.** Can SOP support stateful reasoning?

**Setting.** CloudOpsBench contains 754 Kubernetes root-cause-analysis cases over two systems (Online Boutique, 550; Train-Ticket, 204), 12 families and 57 fault types. All cases are frozen snapshots replayable through the benchmark's tools. Scoring is deterministic: outcome CA / FA / JRA and process MC / EOC / ECR / EE. The semantic layer is the unified template's state PE (two L1 files, 15 L2 entries, 5 L3 sections), served by the 3-tool state profile; the data plane is the benchmark's own tools.

**Results (unified-build round, 2026-12-26, frozen knowledge).** A single round over 754 cases (171.6M tokens, about 3.6 hours at 5-way concurrency; 227.6k tokens per case, cache-read 73.5%) gave JRA 731/754, CA 747, FA 732, ECR-closed 733, with process MC 0.9909, EOC 0.9647, ECR 0.9721. After an L3 SOP scheduling-branch revision — classifying by the specific placement blocker (`node_affinity_mismatch`, `pod_anti_affinity_conflict`), no longer treating the baseline master's `unschedulable` line as decisive, and requiring namespace-qualified closure reads — a second pass on 13 failures plus 7 regression anchors (zero regression) and a third pass on 6 closure cases gave the final ledger: **JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%); process MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974 · 16.1 steps**.

**Pre-migration archive (label only).** The archived 190-round pre-migration ledger recorded JRA 753/754 (99.9%), CA 753, FA 754, ECR-closed 740 (98.1%); process MC 0.9956, EOC 0.9801, ECR 0.9814, EE 0.2977; 16.1 steps, 232.5k tokens per case, cache-read 74%.

**External comparison (Table 3).** We compare six metrics with the strongest of the 10 public bare-model baselines published in the upstream README. No same-model, no-semantic-layer control is run for CloudOpsBench; this comparison is a reference point only (see Section 6.7).

**Table 3 — CloudOpsBench: six-metric comparison with the strongest published bare-model baselines.**

| Metric | This work (unified-build final ledger) | Best of 10 published bare models (weighted) |
|---|---:|---:|
| CA (Component Accuracy) | 747/754 (99.1%) | 0.829 |
| FA (Fault-type Accuracy) | 745/754 (98.8%) | 0.754 |
| JRA (Joint RCA Accuracy) | 744/754 (98.7%) | 0.725 |
| MC (Milestone Coverage) | 0.9912 | 0.708 |
| EOC (Evidence-Order Consistency) | 0.9650 | 0.659 |
| ECR (Evidence Closure Rate) | 0.9735 (closed: 734/754 = 97.4%) | 0.382 |

*Baselines are recomputed from the upstream README (10 models × 2 systems, weighted 550/204). They use different backbone models and a bare-model setting, so this is a reference comparison, not a same-model ablation; no same-model, no-semantic-layer control is available for this scenario. Our row is after the SOP revision and targeted re-runs described above.*

**Attribution caveat.** CloudOpsBench is the L3-SOP-heavy end of the seesaw: its gains come mainly from L3 SOP and the AGENTS operating layer, while L1/L2 provide the object, surface and anchor skeleton. It should be read as evidence that L3 SOP can carry long-chain agentic root-cause analysis, not as evidence of L1/L2 value; there is no layer ablation.

### 6.4 E3 — BizAgentBench: integrated operations

**Question.** Can the same semantic infrastructure support long-horizon business tasks in which data, API capabilities, knowledge and state changes interact?

**Setting.** BizAgentBench has 50 long-horizon payment-operations tasks (30 Operations Desk + 20 PSP), 404 collections, 3,121 records, 601 discoverable business tools and 789 knowledge documents. The task's verifier is deterministic: Goal (G), Process (P) and Protection (F); strict success requires G∧P∧F, and intermediate failure is IF = ¬(P∧F). We run the **assisted** setting on the benchmark's native harness: the official `search_knowledge` / `read_document` tools are replaced by the semantic tools `dlr_l1/l2/l3`; the benchmark's record and action tools, customer simulator and verifier are unchanged. The semantic layer is the unified template's state PE plus capabilities (3 L1 files, 191 L2 entries, 50 L3 sections), served by the 3-tool state profile.

**Unified-build single-store final ledger (2026-12-26).** **strict 45/50 (90%) · G 45 · P 48 · F 50 · P∧F 48 · IF 4%.**

**Protocol.** Strict cases are never re-run; L1 and L2 are unchanged. (1) An initial single round over 50 tasks gave 35/50 (70%; G36/P45/F47, IF 10%). (2) After revising 13 L3 SOP sections and 2 AGENTS tool-discipline rules, a targeted second pass on 15 non-strict cases flipped 7 (015, 018, 023, 028, 031, 043, 048), giving a merged 42/50 (84%). (3) After refining the L3 sections, a targeted third pass on the remaining 8 cases flipped 3 (011, 014, 025), giving the merged 45/50 (90%). The remaining 5 non-strict cases (all on the G dimension) are 006, 012, 022, 032 and 050.

**Comparison.** A pre-migration best-of-runs ledger recorded strict 44/50 (88%; G44/P48/F49, IF 4%). The same-model baseline in the benchmark paper is strict 43.3% (DeepSeek-V4.1-Flash: G 46.7 / P 92.0 / F 96.7 / IF 9.3 / strict 43.3; 3 runs per task). Our ledger is **not** a 3- or 5-round mean and is **not** one-shot generalization on an independent test set: it is the result of targeted L3/AGENTS refinement on non-strict cases only.

**Efficiency.** Mean 253.8 steps, 205.4 tool calls and 10.42M tokens per task.

**Trace.** The complete bundle (50 + 15 + 8 runs, per-pass knowledge snapshots, `final_ledger.csv`, `ledger_all_runs.csv`) is archived; see Appendix A.

### 6.5 Efficiency and cost

Table 5 reports steps, tool calls, tokens and cache reads per scenario. The scenarios differ by two orders of magnitude in per-task cost, reflecting their task length: a single table question costs about 70k tokens, while a long-horizon operations task costs about 10M.

**Table 5 — Efficiency and cost.**

| Scenario | Steps | Tool calls | Tokens | Notes |
|---|---:|---:|---:|---|
| birdminidev | 6.1 | 9.3 | 69.5k / query (median 60.5k) | ledger mean |
| CloudOpsBench | 16.1 | 16.1* | 227.6k / case (median 183.7k); cache-read 73% | dedupe-take-latest ledger; unified single round cache-read 73.5% |
| BizAgentBench | 253.8 | 205.4 | 10.42M / task | unified-build ledger, mean (not median); includes cache reads |
| DataAgentBench — bare (r1) | 17.98 | 23.44 | 461.3k / query (median 285.7k); cache-read 91.9% | trace ndjson, 54 runs |
| DataAgentBench — clean base (r1) | 18.69 | 28.02 | 638.6k / query (median 480.1k); cache-read 92.8% | trace ndjson, 54 runs |
| DataAgentBench — full three-level (r1–r5) | 11.63 | 16.44 | 333.3k / query (median 209.7k); cache-read 91.7% | trace ndjson, pooled 270 runs |

*\* Upstream CloudOpsBench defines `Steps` as total tool invocations (no separate LLM-step count). Token values are per-task means unless a median is given, and are totals including cache reads. DataAgentBench cost fields are derived from the trace `*_dlr.ndjson` logs (`status.usage.totalTokens` summed over steps; `step_start` events = steps; `tool_call` events = tool calls; one round per arm unless noted) and follow the usage caliber input + cache read + cache write + output. CloudOpsBench token statistics are from the scenario's `results/STATS.md`; BizAgentBench tokens are the ledger mean (not median; no per-task median is reported).*

### 6.6 Modeling effort and integration intrusion

Beyond runtime (Table 5), the cost of the approach has two dimensions: the semantic modeling effort an owner must spend, and how far the integration reaches into sources, harness code and agent behavior. Table 8 reports the static surface of the frozen unified-build artifacts. Author person-hours were not logged, so asset size is the only quantitative proxy for modeling effort reported here.

**Table 8 — Modeling effort and integration intrusion (frozen unified-build artifacts).**

| Dimension | birdminidev | DataAgentBench | CloudOpsBench | BizAgentBench |
|---|---|---|---|---|
| L1 source (files · lines) | 11 · 4,233 | 12 · 3,713 | 2 · 10,114 | 3 · 24,449 |
| L2 consensus entries | 91 | 35 | 15 | 191 |
| L3 SOP (sections · lines) | 190 · 1,634 | `sop_base` (337) + 54 · 2,716 | 5 · 106 | 50 · 1,056 |
| Operating layer `AGENTS.md` (lines) | 164 | 178 | 78 | 48 (46 before revision) |
| Source intrusion | none — question, evidence, data and gold untouched (Section 6.2.1) | none | none | none — benchmark world, record/action tools and verifier unchanged |
| Harness intrusion | none — `dsh` runs unmodified; MCP + scenario package | none — `dsh` unmodified; `execute_sql` trimmed by manifest | none — `dsh` unmodified; upstream data plane unchanged | upstream files unedited; an external runner adapter swaps the two knowledge-tool callbacks for three semantic tools and appends the retrieval note + operating layer to the environment policy |
| Agent behavior adaptation | `AGENTS.md` operating layer (prompt-level discipline) | same | same | same (appended to the environment policy) |
| Integration surface | MCP tool surface, 8 tools | 7 tools | 3 semantic tools + upstream tools | 3 semantic tools + benchmark tools (local HTTP bridge) |
| Post-round knowledge fitting | second pass on 12 questions (10 new + 2 amended L3 sections) | tuned 54-section set historical only; not accepted by the benchmark | second pass: 13 failures + 7 anchors; third pass: 6 | second pass: 15; third pass: 8 |

*Counts are from the final frozen sources (lines by `wc -l`; sections = `###` headings). All four scenarios change the semantic environment — knowledge assets, tool registration and a prompt-level operating layer — not the execution framework: no agent loop, benchmark world, simulator or verifier code is edited; the BizAgentBench adapter is a wrapper outside the upstream code. Post-round fitting passes are those already labelled in Sections 6.2–6.4 and Section 8. Runtime cost is listed separately in Table 5; low modeling effort does not imply low runtime cost (per-task tokens range from 69.5k to 10.42M).*

### 6.7 Evidence boundaries and deferred experiments

The four experiments answer different questions and do not add up to a single leaderboard; Table 2 carries the labels, and the five boundaries of the evidence are stated once in Section 8. The following experiments are deferred to future work: cross-harness experiments, matched-round reruns of DataAgentBench on a frozen configuration, a complete L1/L2/L3 ablation, a no-semantic-layer control for CloudOpsBench or BizAgentBench, an independent blind audit of the 74 birdminidev rulings, a fifth benchmark, large-scale cross-model comparison and extensive repeats on all four scenarios.

## 7 Discussion

### 7.1 Two roles of a semantic layer

The four scenarios expose two roles that benchmarks usually conflate. On **conflicting assets** (birdminidev) the semantic layer is an *adjudication layer*: the three-level precedence makes the conflict explicit and produces an auditable correct answer while leaving data, evidence, question and gold untouched (500/500 adjudicated, 74 dataset-defect overturns). On **clean assets** (DataAgentBench) it is a *navigation and convention layer*: the table-PE template carries the agent across four DBMSes, and the comparison reports an observed difference between a bare control and the full three-level layer (macro 0.7000 → 0.9792; observed score difference, not a strict causal effect — bare 1 round vs full 5 archived rounds, independent modeling sets, no layer ablation). The design in Sections 3–4 supports both roles with the same vocabulary: L1 states what the source has, L2 states conventions, L3 settles conflicts and traps, and the precedence order decides between them.

### 7.2 Where the weight sits: a layer seesaw

The four scenarios are not four proofs of one fixed layer ratio; they are points on a seesaw. Table-level question answering (birdminidev, DataAgentBench) puts the weight on L1/L2: clean rearrangement of the source plus conventions, with L3 adding fixes for wrong answers and evidence. CloudOpsBench is the opposite end: long-chain, evidence-chain-scored diagnosis where class-level L3 SOP and the operating layer carry the gains; L1/L2 provide the object, surface and anchor skeleton. BizAgentBench is the comprehensive point: data, API capabilities, documents and state changes together, with the semantic model replacing a document knowledge tool. We make no general claim that three levels are necessary; what the scenarios show is that the same three-level structure can accommodate very different distributions of knowledge.

### 7.3 Attributing gains without an ablation

Readers should be careful about what the numbers attribute. In CloudOpsBench, the L3-SOP-heavy result is not evidence of L1/L2 value. In DataAgentBench, the sum of L1+L2+L3 is measured against a bare control, but the clean base and the tuned set are independent modeling sets, and no layer ablation isolates the parts. In birdminidev, the claim is adjudicated correctness, not a lift over a bare model. These limits are deliberate and stated rather than hidden: the paper's claims are about whether the substrate can do the job and what its boundaries are, not about a causal decomposition of the layers.

### 7.4 What should benchmarks reward?

Benchmark guidance shapes what the field builds. We argue that, beyond compliance, two signals should be raised. First, **zero intrusion into harness code**: semantic layers should be attached through standard tool surfaces such as MCP, not by editing agent loops or tool pipelines. Second, **fewer, business-friendly prompts**: the evaluation should reward smaller, business-readable prompts rather than long system prompts or question-specific phrasing. Generalization is what a semantic layer is for; if every task requires bespoke tuning, a one-off stovepipe agent would serve just as well.

Current evidence points both ways. CloudOpsBench and BizAgentBench are positive examples: external benchmarks with deterministic scoring, semantic layers attached over standard tool interfaces, and knowledge that must generalize (5 SOP sections over 754 cases; 50 problem-class playbooks). DataAgentBench is the cautionary case: under sanctioned inputs alone a clean semantic layer scores the same as the plain same-model baseline, failing questions concentrate on under-specified gold spots, and trace analysis shows review-driven answer hedging (Table 4).

**Call for semantic-layer benchmarks.** No existing benchmark is designed to measure a semantic layer. Current boards either rank backbone models plus generic harnesses or reward benchmark-specific overfitting. CloudOpsBench and BizAgentBench are the closest positive guidance, but both score task success, not semantic-layer quality. A benchmark for semantic layers should hold the backbone and harness fixed, vary the semantic asset across scenarios, and score ownership, provenance and conflict handling as well as task success.

### 7.5 Outlook: ownership-preserving, trace-driven semantic assets

The design has three implications we state as outlook, not as results. (1) **Navigation without centralization.** A PE is a non-materialized projection, a capability points at an existing API, a knowledge endpoint points at an existing retrieval system, and LEs are schema-level with zero instance values. The semantic layer adds navigation, not ownership: data, knowledge and API assets remain governed by their existing owners, which is consistent with domain ownership and federated governance [DATAMESH]. (2) **SOP as an organizational asset.** L3 sections are executable, retrievable and iterable; when business staff can write, test and revise a section on the question it addresses, a governance loop forms (use, gap exposed, revision, verified re-run). We treat this as a design vision; the evaluation only demonstrates the mechanism (admission tiers, per-question isolation, targeted re-runs). (3) **A harness-agnostic substrate and trace-driven maintenance.** Because the semantic layer is attached through the MCP tool surface (or a thin bridge where a native harness has no MCP client) and the model is a consumable, the semantic asset is designed to outlive model and harness changes. Trace logs can expose gaps for verified updates, moving maintenance from hand-written files toward natural-language rule statements that are fitted, validated and versioned [SECI]. These are directions, not claims of an achieved self-improving system.

## 8 Limitations and Ethics

**Five limitations.**

1. **No complete layer ablation.** The independent contributions of L1, L2 and L3 cannot be separated quantitatively.
2. **Targeted SOP refinement in some experiments.** Final scores are not one-shot generalization on a frozen configuration: birdminidev writes L3 sections per conflict question, CloudOpsBench revised its SOP and re-ran selected cases, and BizAgentBench refined L3/AGENTS on non-strict cases.
3. **Missing no-semantic-layer controls for some scenarios.** Only DataAgentBench has a bare control; CloudOpsBench and BizAgentBench demonstrate capability and applicability rather than isolated semantic-layer value.
4. **No multi-round variance estimate.** Unified-build results are single-round or merged latest-per-question; we make no statistical-significance claim.
5. **No benchmark designed for semantic layers.** The existing benchmarks provide task-level indirect evidence only.

**Further ethical considerations.** birdminidev's rulings are author-written adjudications on dataset defects; we publish them in `sop.md`, tag them, and leave the original assets untouched, but independent review remains future work. In benchmark interactions we observed leakage-risk behaviors (multi-submission, padded answers) and report them as governance observations rather than exploiting them. All reported results are per-question auditable through ledger and trace bundles; we report single-round results with their protocols and do not copy best-of-round numbers without labels. Cost and access: the largest scenario (BizAgentBench) is long-horizon and expensive (about 10M tokens per task), which constrains repeated runs.

## 9 Conclusion

We presented TSM and DLR as a governed semantic substrate for LLM data agents. TSM organizes scenario knowledge into a data-source level, a domain-consensus level and a task-SOP level with explicit admission criteria, ownership and conflict precedence; DLR represents a data source as logical entities and non-materialized PE views over a table space, routed by PAS, in one template that covers table and state PEs. The substrate is delivered progressively over MCP through scenario packages and an operating layer.

The empirical study answers the three questions with stated boundaries. For **RQ1**, one unified template spans four heterogeneous scenario classes — relational tables, multi-store SQL, state/observation surfaces, and mixed data + API + knowledge operations — with the same vocabulary and tool discipline (with recall parity verified after migration). For **RQ2**, conflicts are adjudicated without editing data, evidence, questions or gold (birdminidev: gold agreement 426/500; adjudicated ledger 500/500 only after 74 author-written overturns). Class-level procedures are shown where one section covers many cases (CloudOpsBench: 5 sections over 754 cases). BizAgentBench uses 50 playbooks for 50 tasks and is not that kind of generalization. For **RQ3**, DataAgentBench shows an observed difference from bare macro 0.7000 (1 round) to tuned macro 0.9792 (5 archived rounds), not a causal layer effect; the boundaries in Section 8 still apply.

The paper's claim is not a leaderboard position. It is that an independent, owned and auditable semantic substrate — separating representation, consensus and procedures while preserving provenance and conflict resolution — is a useful layer between heterogeneous data and LLM agents. Future work should build matched-protocol comparisons, layer ablations, cross-harness experiments and, above all, a benchmark designed to measure semantic layers themselves.

## Appendix A — Artifacts and reproducibility

| Scenario | Final ledger / results | Trace bundle / artifacts |
|---|---|---|
| birdminidev | `scenarios/birdminidev/DETAIL.md`; unified-build rounds `results/1225_2209_unified_r1/` and `results/1226_0000_unified_r1_fix12/` | `results/bird_unified_traces.tar.gz`; legacy `results/bird_v1_three_level_traces.tar.gz` |
| DataAgentBench | `results/bare/r1`, `results/base-clean/r1`, `results/tuned/r1–r5`; summarizer `eval/summarize.mjs` | `results/dab_bare_r1_traces.tar.gz`, `results/dab_base_sanctioned_r1_traces.tar.gz`, `results/dab_tuned_5round_traces.tar.gz` |
| CloudOpsBench | `scenarios/cloudopsbench/DETAIL.md`; `results/STATS.md` | `results/cob_unified_traces.tar.gz` |
| BizAgentBench | `scenarios/bizagentbench/DETAIL.md`; `eval/ledger.json` (`unified_build_2026_12_26`) | `results/biz_unified_traces.tar.gz` (49 MB; SHA256 `5718c8ca0d41568d2b022d2c654053fbbde093a1618ae92d7c53c8a737b255ba`) |

**Environment of the frozen runs.** Backbone model DeepSeek-V4.1-Flash; `dsh` 0.3.0-rc.4 for birdminidev, DataAgentBench and CloudOpsBench; BizAgentBench on its native benchmark harness; embeddings `BAAI/bge-small-zh-v1.5` (birdminidev, CloudOpsBench) and `BAAI/bge-base-en-v1.5` (DataAgentBench, BizAgentBench).

All numbers in this draft trace to `docs/paper/claims-evidence.md` (claim IDs C1–C12), which points to the artifacts above; the scope boundaries trace to `docs/paper/paper-argument-map.md`. The archival release freezes these documents together on 2026-12-27; revised 2026-12-29 (no result numbers changed).

## Appendix B — Citation keys (`refs.bib`)

The BibTeX keys below match the bracketed labels used in the text; full entries are in `refs.bib`.

**Papers, benchmarks and books**

- `[SPIDER]` Spider: a large-scale human-labeled dataset for complex and cross-domain semantic parsing and text-to-SQL (Yu et al., EMNLP 2018).
- `[BIRD]` BIRD: a big bench for large-scale database-grounded text-to-SQL evaluation (Li et al., NeurIPS 2023 Datasets and Benchmarks; mini-dev split used here).
- `[RAT-SQL]` RAT-SQL: relation-aware schema encoding and linking for text-to-SQL parsers (Wang et al., ACL 2020).
- `[DAIL-SQL]` Text-to-SQL empowered by large language models: a benchmark evaluation (Gao et al., PVLDB 2024; arXiv:2308.15363).
- `[DAB]` Can AI agents answer your data questions? A benchmark for data agents (Ma et al., arXiv:2603.20576).
- `[COB]` Cloud-OpsBench: a reproducible benchmark for agentic root cause analysis in cloud systems (Wang et al., arXiv:2603.00468).
- `[BIZ]` BizAgentBench: unveiling hidden challenges in deploying long-horizon agents for real-world business (Zhao et al., arXiv:2610.20424).
- `[RAG]` Retrieval-augmented generation for knowledge-intensive NLP tasks (Lewis et al., NeurIPS 2020).
- `[GRAPHRAG]` From local to global: a graph RAG approach to query-focused summarization (Edge et al., arXiv:2404.16130, 2024).
- `[DATAMESH]` Dehghani, Data Mesh: Delivering Data-Driven Value at Scale (O'Reilly, 2022; original article 2019).
- `[SECI]` Nonaka and Takeuchi, The Knowledge-Creating Company (Oxford University Press, 1995).

**Specifications and documentation (not peer-reviewed papers)**

- `[MCP]` Anthropic, Model Context Protocol — specification and documentation, https://modelcontextprotocol.io (`@misc` entry in `refs.bib`).
