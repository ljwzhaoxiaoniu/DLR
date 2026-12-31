# Three-Level Semantic Modeling for LLM Agents: Decoupled Representation, Semantic Governance, and Progressive Disclosure

**Authors and affiliations.** [To be completed by the authors before publication.]
**Acknowledgements.** [To be completed by the authors before publication.]

## Abstract

LLM agents in business systems must answer questions and complete tasks over far more than clean tables: relational data, system state, API capabilities and policy documents coexist, each with its own owner, vocabulary and change rhythm. Data question answering is only the narrowest case — stateful diagnosis and integrated business operations need the same substrate to carry procedures, capabilities and actions. We study whether these sources can be served by a reusable, governed semantic substrate whose representation, governance, and delivery are decoupled from any particular agent framework. We present Three-Level Semantic Modeling (TSM), which separates source facts (L1), domain consensus (L2), and task procedures (L3) by owner and change rhythm, with admission criteria, ownership lines, a conflict precedence order, and an auditable adjudication lifecycle. Its data-source foundation, Decoupled Logic Representation (DLR), represents a source as logical entities (LE) decoupled from non-materialized physical-entity views (PE) defined by ARCS projections over a table space and routed by PAS relations; one unified template covers both table and state PEs. A scenario-package service delivers the layers progressively over an MCP tool surface, with a profile-dependent tool face and an operating-layer contract.

We evaluate the substrate across four heterogeneous scenarios with distinct roles: conflict adjudication (birdminidev), multi-store navigation (DataAgentBench), class-level SOP support for long-chain diagnosis (CloudOpsBench), and integrated mixed-asset operations under a native harness (BizAgentBench). The semantic layer plays two roles across them: an adjudication layer on conflicting assets and a navigation-and-convention layer on clean assets. The four scenarios answer different questions and are not aggregated into a single improvement figure; with no layer ablation, no layer-wise causal attribution is claimed. Three of these scenarios also serve a cross-framework portability study (E4): holding the semantic representation, governance structure, semantic assets, tool definitions, and evaluator fixed, the study protocol consumes the same substrate across three agent frameworks (`dsh`, Jiuwen, AgentScope) in a complete single run, reporting task outcomes together with semantic-consumption compliance, runtime footprint, and adapter integration cost; E4 results are reported once the fixed-protocol runs complete. BizAgentBench retains its native benchmark harness and is excluded from the cross-framework matrix.

This draft is a methodological and provenance preprint: it specifies the representation and governance contract, the unified `dlr-v2` template, the auditable ledgers, and the cross-scenario boundaries, rather than a leaderboard claim. Results are reported under explicit protocol labels, not as a leaderboard; the detailed arms, rounds, and per-scenario caveats are in Section 6. The current evidence does not establish an independent causal gain from the semantic layer: there is no complete layer ablation, targeted SOP refinement appears in some scenarios, no-semantic-layer controls are missing for two scenarios, and no multi-round variance estimate is reported. The cross-framework study tests whether the same semantic contract can be consumed across frameworks without rebuilding the semantic model; it does not compare framework-optimized task scores.

## 1 Introduction

LLM agents in business systems are asked to answer questions and complete tasks over resources that are rarely a single clean database: relational tables, state snapshots, APIs, and policy documents coexist, each with its own ownership, vocabulary and failure modes. Only part of this work is data question answering: stateful diagnosis and integrated business operations require the same substrate to carry procedures, capabilities and actions as well. Current agents typically receive a flat context assembled from schema descriptions and retrieved documents, then generate SQL or tool calls. A working hypothesis behind this work is that this approach scales poorly in three ways. First, the same wording may mean different things across sources, and conventions that hold in one scenario are mixed with facts about the data source itself. Second, the assets are often inconsistent — a question, its hint, the underlying data and the reference answer may disagree — and nothing in the prompt says who has the right to adjudicate. Third, context is finite while search space is not: without a semantic layer there is no principled way to decide what to expose at each step. These are motivations for the design below, not an established causal claim; whether a semantic layer independently improves task performance is a question the reported experiments do not settle.

The research question sits upstream of schema reading and SQL generation: can a shared semantic substrate represent heterogeneous data resources, govern different types of semantic knowledge, and be consumed across different agent frameworks without rebuilding the semantic model for each framework? We answer with a two-part design. **Three-Level Semantic Modeling (TSM)** organizes scenario knowledge into a data-source level (L1, `dlr`), a domain-consensus level (L2, `consensus`) and a business-logic / task-SOP level (L3, `sop`), with explicit admission criteria, ownership, conflict precedence and progressive disclosure. **Decoupled Logic Representation (DLR)** is a concrete L1 representation in which business objects (logical entities, LE) are decoupled from their physical realization: each physical entity (PE) is a non-materialized projection of a physical source defined by ARCS — an anchor (A), a row space (R, including multi-slot `unwind`), a column selection (C), a semantic annotation (S) — plus a table space (T) that may be a single table or a parameterized family of tables. PAS relations route between LEs at the level of public attributes.

The semantic substrate is exposed through an MCP tool surface [MCP], delivered as self-contained scenario packages, and consumed by an agent framework whose runtime discipline (`AGENTS.md`) binds the authority order of the layers. DLR is the representation foundation, TSM is the governance method, progressive disclosure is the delivery mechanism, and the agent is the consumer.

This paper is organized around four research questions, with evidence of different kinds:

- **RQ1 — Representation.** How can heterogeneous physical data resources be given a unified, navigable, traceable logical representation? (Section 4)
- **RQ2 — Semantic governance.** How should semantic knowledge from different sources, owners, and change rhythms be managed, and how are ownership, conflict precedence, correction and audit handled? (Section 3)
- **RQ3 — Progressive delivery.** How can the semantic assets be delivered to an agent with low intrusion, through a layered, profile-dependent tool face? (Section 5)
- **RQ4 — Framework portability.** Under fixed semantic representation, governance structure and semantic assets, can the same substrate be consumed by different generic agent frameworks without rebuilding the model for each? (Section 6, E4)

The four RQs carry different evidential weight: RQ1 rests on the representation schema and worked examples; RQ2 on the layered rules and adjudication/correction records; RQ3 on the service interface, profiles and layered call records; RQ4 on a fixed-contract, single-run cross-framework comparison. None of the four claims an independent causal performance gain.

**Contributions.** (1) **Three-Level Semantic Modeling (TSM)**: L1/L2/L3 with admission criteria, knowledge ownership, conflict precedence and progressive disclosure. (2) **Decoupled Logic Representation (DLR)**: LE/PE decoupling, ARCS projection (including `unwind` and parameterized table space), PAS routing, grounded attributes and PE-as-view-contract, in one unified template (`dlr-v2`) with table PE and state PE. (3) **Progressive Semantic Delivery Architecture**: an MCP semantic service interface and a scenario-package contract delivering layers progressively with a profile-dependent tool surface and an adapter contract. (4) **A cross-scenario and cross-framework empirical study**: four heterogeneous scenarios answering different questions — conflict adjudication (birdminidev), navigation (DataAgentBench), stateful diagnosis (CloudOpsBench), and integrated mixed-asset operations (BizAgentBench) — plus a three-scenario, three-framework portability study (E4) under a frozen semantic contract. The E4 protocol, frozen-asset list, compliance metrics and adapter-cost accounting are specified in Section 6; its cross-framework results are reported once the fixed-contract runs complete, and the portability claim is bounded by what those runs show.

This is an archival preprint / provenance release. We report existing results with their labels and do not claim statistical significance or causal attribution where the design does not support them; Section 8 states the principal limitations.

## 2 Related Work

**Text-to-SQL and schema linking.** A large body of work maps natural-language questions to SQL over relational schemas, from early cross-domain benchmarks [SPIDER] to large-scale, evidence-grounded evaluation [BIRD], and to relation-aware schema encoders [RAT-SQL] and in-context methods [DAIL-SQL]. These systems assume a question and a schema (plus optional evidence) are the inputs and focus on query construction. Our concern is upstream: what semantic representation should exist between the source and the prompt, and how should conflicting evidence, data and reference answers be adjudicated without editing any of them.

**OBDA and declarative mapping.** Ontology-Based Data Access (OBDA) systems such as Ontop define declarative mappings between an ontology and relational sources and rewrite a query posed over the ontology into source SQL [OBDA]. There the mapping is a declarative contract evaluated by a query-rewriting engine. DLR differs in its consumer and granularity: a PE is an agent-facing, navigable entity view carrying an anchor, a row space (including `unwind`), a parameterized table space, and a closed-world attribute contract, and the agent walks the LE/PE/PAS structure at runtime rather than a rewriter resolving a fixed ontology query. We do not place R2RML-style triple-generation mappings at the same level as entity-level views: their granularity, expansion semantics, visibility contract and relation level differ.

**Semantic layers and metrics layers.** BI-oriented semantic layers and metrics layers — e.g., the dbt Semantic Layer, Cube, LookML, and MetricFlow [METRICS] — define business concepts, dimensions and measures over warehouses, often as declarative views and data-access contracts. DLR shares the view-based spirit — a PE is a view, not materialized — but targets agent execution rather than reporting: a PE carries an anchor (the WHERE / join key), a row space (including row-level `unwind` of multi-slot foreign keys), a table space, and a view contract, and an LE is a scenario-scoped business object whose public attributes are grounded on one or more PEs. Where metrics layers center on reusable business measures, DLR additionally addresses how an agent navigates source objects, reads conventions, and consumes task procedures.

**RDF/OWL and ontologies.** RDF/OWL ontologies and knowledge graphs provide formal vocabularies and relations. TSM deliberately rejects a universal, nested mega-ontology: LEs are flat and scenario-scoped, and every attribute is grounded on a traceable source (`column`, `field`, `observation`, or `derived`) rather than being freely declared. The question is not expressive power but whether business staff can read, review and own the model; the governance structure here is scenario-level and human-readable, not a global formal ontology.

**Retrieval-augmented generation and GraphRAG.** RAG [RAG] and graph-based variants [GRAPHRAG] retrieve text context for a query. In our design, a LE is the natural schema anchor for knowledge: knowledge endpoints (document collections, retrieval services) hang under LEs, so the semantic layer navigates to the right endpoint, while retrieval inside an endpoint (including GraphRAG internals) remains the job of the retrieval system. L2 consensus is not a document store and is not called a knowledge base; it holds scenario-level, non-workflow conventions built on L1.

**Tool protocols and agent frameworks.** The Model Context Protocol [MCP] provides a standard tool surface. Our delivery layer attaches the semantic service through MCP, or — where a native harness has no MCP client (BizAgentBench) — through a thin local HTTP bridge onto the same service; upstream framework code is not edited. The semantic asset is kept independent of any particular framework or backbone model. Whether the same semantic contract can be consumed by different generic agent frameworks is the question of E4 (Section 6), rather than an assumed architectural property.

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

L3 admission is on demand and limited to two admitted cases: (1) a dataset defect, or (2) the question cannot be settled without the section. A section is re-run after every edit. Section shapes follow the workload: a single-query task receives a settlement clause; a diagnosis task receives a decision tree; a long-horizon operation receives an operational playbook.

### 3.3 Ownership and conflict precedence

On conflict, the cross-layer precedence is

`disputes > L3 > L2 > source literal`

A strictly matching L3 section is the highest authority for its question; L2 conventions outrank the source literal; L1 states the source's actual structure. **`disputes` is a governance mechanism, not a fourth layer.** A dispute is a recorded adjudication: in birdminidev, a question-level ruling is published as an L3 section tagged `dataset issue`, with a conflict type and a per-question ledger entry. The runtime precedence is carried by the agent's operating layer (`AGENTS.md`) together with exact-match retrieval of L3 sections (`dlr_search_sop`). Write-back is auditable through external snapshots rather than a per-entry version field: the ruling is published in `sop.md` with its type tag and required output form, the per-question ledger records the resulting verdict, and each re-run archives the knowledge snapshot, so a change to a ruling can be traced to the snapshot on which the verdict was made.

Three governance properties should be kept distinct. **Traceability** asks whether a rule can be traced to its source and responsible owner; **correctability** asks whether a rule can be revised, withdrawn or corrected and leaves an audit record; **adjudicated correctness** asks whether the result matches the ruling under the current adjudication rules. The precedence order is a priority mechanism for resolving conflicts; it does not by itself guarantee that a ruling is independently correct.

### 3.4 A knowledge governance model

We describe a semantic item by eight attributes. The manuscript marks the implementation status of each attribute explicitly; not all are full schema fields today.

| Attribute | Meaning | Status in the current implementation |
|---|---|---|
| Layer | which level | **Implemented** — separate source trees, build indexes and MCP tools for L1/L2/L3 |
| Owner | who maintains it | **Design principle** — ownership lines are documented; no per-entry owner field yet |
| Scope | where it applies | **Partial** — L1 is scenario-package scoped; L2 entries carry `source_qids` or `system` fields and per-file splits; L3 scope is the verbatim question title, symptom-wording class or problem-class title, enforced by exact-match retrieval |
| Source | provenance / evidence anchor | **Partial** — L1 points at its physical anchor (`physical_table_id` / `resource`); L2 provenance fields exist in some scenarios (`source_qids`, `anchors`, `basis`, `source_cases`) but not all; L3 metadata is scenario-specific (type tags, systems, source), not uniform |
| Admission | why it may sit on this layer | **Convention** — the four-question classification and the L3 on-demand admission; type tags in `sop.md` |
| Version | version and effective time | **External** — git commits, L1/L2 freeze references, per-pass knowledge snapshots in trace bundles, rebuilt indexes; no per-entry version field |
| Precedence | conflict priority | **Implemented as instructions** — `AGENTS.md` and exact-match retrieval; documented in the concept specification |
| Audit | modification / ruling record | **Partial** — per-question ledgers, complete trace bundles, ruling text with type tags, 74-ruling audit trail (Appendix A); no independent audit yet |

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

### 4.5 Complete worked example

This subsection walks a minimal DLR query chain from question to answer, using real fragments from the `european_football_2` package (birdminidev) and the `stockmarket` package (DataAgentBench). The goal is that a third party can follow the schema and tools to reconstruct the chain without access to the implementation internals.

**Question:** *"How much higher in percentage is Ariel Borysiuk's overall rating than that of Paulin Puel?"*

**Step 1 — L1 recall.** `dlr_semantic_query {question}` returns candidate LEs with their PEs and public attributes, and deliberately exposes no physical table names or paths:

```json
{"success": true, "confidence": 0.8123, "data": {"structures": [
  {"logical_entity_id": "LOGICAL.Player", "name": "Player",
   "description": "Football player — player_name, birthday, height, weight, and FIFA skill ratings tracked by date",
   "db": "european_football_2",
   "physical_entities": [
     {"physical_entity_id": "PHYSICAL.Player", "pe_name": "Player", "db": "european_football_2",
      "description": "Player basic info — name, birthday, height, weight"},
     {"physical_entity_id": "PHYSICAL.PlayerAttribute", "pe_name": "PlayerAttribute", "db": "european_football_2",
      "description": "Player FIFA attributes — overall_rating, potential, and skill ratings tracked by date"}],
   "public_attributes": [
     {"name": "player_name", "description": "player name"},
     {"name": "overall_rating", "description": "The overall rating of the player (0-100 which is calculated by FIFA)"}]},
  {"logical_entity_id": "LOGICAL.Team", "name": "Team", "...": "..."}]}}
```

*Input:* the question text. *Output:* ranked business objects. *New information:* which business objects are relevant. *Why this step is independent:* recall operates over business vocabulary and must not depend on the physical schema.

**Step 2 — select the LE.** The question compares two players' ratings, so the relevant LE is `LOGICAL.Player`.

**Step 3 — PE mapping (mandatory second hop).** `get_pe_mapping {le_id: "LOGICAL.Player", pe_id: "PHYSICAL.PlayerAttribute"}` returns the PE anchor envelope:

```json
{"physical_entity_id": "PHYSICAL.PlayerAttribute", "kind": "table", "name": "Player_Attributes",
 "le": {"id": "LOGICAL.Player", "name": "Player"},
 "A": {"cardinality": "1:N", "key": "player_api_id"},
 "R": null,
 "S": "Player FIFA attributes — overall_rating, potential, and skill ratings tracked by date",
 "attributes": [
   {"key": "PlayerID", "value": "european_football_2.Player_Attributes.player_api_id", "description": "the id of the player api"},
   {"key": "overall_rating", "value": "european_football_2.Player_Attributes.overall_rating", "description": "The overall rating of the player (0-100 which is calculated by FIFA)"},
   {"key": "RatingDate", "value": "european_football_2.Player_Attributes.date", "description": "date. e.g. 2016-02-18 00:00:00"}],
 "source": {"table_id": "european_football_2.Player_Attributes", "database_url": "sqlite:///MINIDEV_sqlite/dev_databases/european_football_2/european_football_2.sqlite",
            "db_name": "european_football_2", "db_type": "sqlite"},
 "query": {"hint": "sqlite"}}
```

*Input:* the selected LE/PE. *Output:* anchor, modeled columns, source pointer and dialect hint. *New information:* where the view physically reads from, within the closed column contract. *Why this step is independent:* recall must not reveal physical columns; the PE view is the only surface that does.

**Step 4 — anchor, row space, columns.** The anchor is `A = player_api_id` (1:N); the row space `R = null`, one row per dated observation; `C` lists the modeled attributes above. Contrast this with the unwind PE in the same package, where 22 wide line-up slot columns are expanded into one row per slot:

```yaml
- logical_entity_id: LOGICAL.Appearance
  physical_entities:
  - physical_entity_id: PHYSICAL.Appearance
    physical_table_name: Match
    A: {cardinality: '1:N', key: MatchID}
    R:
      kind: unwind
      pattern: '{side}_player_{slot}'
      side: [home, away]
      slot: ['1', '2', ..., '11']
      value_as: player_id
    attributes:
    - {column: european_football_2.Match.player_id, biz_name: player_id, derived: true}
    - {column: european_football_2.Match.side,      biz_name: side,      derived: true}
    - {column: european_football_2.Match.slot,      biz_name: slot,      derived: true}
```

The unwind is a set definition, not a wide-table trim; its derived columns are grounded as `derived`.

**Step 5 — table space.** This PE's table space `T` is a single table. The `stockmarket` package shows the parameterized-family case:

```yaml
- logical_entity_id: LOGICAL.stockmarket.StockDailyPrice
  physical_entities:
  - physical_entity_id: PHYSICAL.stockmarket.StockDailyPrice.record
    kind: table
    physical_table_id: stocktrade_database.<ticker>
    physical_table_name: <ticker>
    A: {cardinality: 1:N, key: Symbol}
    S: one table per ticker, named after the ticker symbol; one row per trading day; columns Date, Open, High, Low, Close, Adj Close, Volume.
```

The anchor `Symbol` parameterizes the table name; the PE promises one row per trading day over the per-ticker table.

**Step 6 — PAS navigation.** Had the question asked about a player's appearances, the route would be the PAS `Appearance_TO_LOGICAL.Player` (Features, anchor `player_id`: `Appearance.player_id → Player.player_api_id`), walked through `get_pas_relation`. Relations are declared between LEs at public-attribute level; the path is the agent's to find.

**Step 7 — L2 consensus.** `dlr_search_consensus {question, namespace: "european_football_2"}` returns a domain convention:

```json
{"qid": 1, "namespace": "european_football_2", "score": 0.61,
 "text": "A player's attribute scores (overall_rating, potential, finishing, ...) are 0-100 scores calculated by FIFA, and a player has many dated records: a question about 'his <score>' first locates the record(s) in the window it names, then reads or aggregates them."}
```

*New information:* the scores are a dated series rather than one number; window selection comes before aggregation. This is a domain convention, separate from the source structure described by L1.

**Step 8 — L3 SOP.** `dlr_search_sop {question}` exact-matches one section for this question: a `dataset issue` ruling stating that a question naming no date asks for the player's most recent observation; the comparison is `(Ariel − Paulin) / Paulin × 100` on those two present values; the reference answer that summed all of each player's records is a known defect and must not be reproduced.

**Step 9 — answer formation.** The agent reads the two most recent observations through the PE, applies the L2 window convention and the L3 ruling, and forms the percentage.

Each step adds a distinct kind of information, and every value traces to a source column, a consensus entry, or an SOP ruling. End-to-end traces for this and other scenarios are archived in the scenario trace bundles listed in Appendix A.

### 4.6 Design principles from the case studies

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

On the agent side, the semantic service is attached through a thin layer of framework adapters rather than by editing the agent loop or tool pipeline. Four runtime environments appear in this study. `dsh` is the project's own agent harness, which consumes the service over MCP and loads the scenario package; it is the original framework for the three E4 scenarios. Jiuwen and AgentScope are two additional generic agent frameworks, attached through framework adapters that register the semantic tools, wrap tool-call invocation, and convert parameters and return values; the semantic service's external contract is unchanged (Section 6, E4). BizAgentBench keeps its native benchmark harness and environment: a thin external runner adapter swaps its two knowledge-tool callbacks (`search_knowledge`, `read_document`) for the three semantic tools and appends a retrieval note to the environment policy, leaving the benchmark's record and action tools, customer simulator and verifier untouched (Section 6.4). In all four scenarios the runtime discipline is carried by an operating layer (`AGENTS.md`) that states the tool table, the layer precedence, the two-hop rule, evidence requirements and the drill-down feedback contract. This is what binds the authority of L3: without an operating layer the precedence order exists only on paper.

The adapter scope should be stated precisely. The semantic substrate — DLR schema, TSM assets, tool definitions and service contract — is not modified per framework; what changes per framework is the registration mechanism, tool-call wrapping, parameter/return conversion and compatibility configuration. The upstream framework loop and tool pipeline are not edited; the adapter work and its measured cost are reported in E4 (Section 6.5). Whether the same contract is consumable across frameworks is the empirical question of E4, not an assumed architectural property.

### 5.4 Evaluation harness

Each scenario keeps a per-question ledger (`questions.csv` and a summary) and a complete trace bundle: the three-level knowledge snapshot, raw run logs, grading outputs and, where applicable, a `final_ledger.csv`. The ledger dedupe takes the latest pass per question; targeted re-runs are recorded as separate batches. This makes every number in Section 6 auditable. Appendix A lists the artifacts.

> **[Figure 3 about here]** — TSM Core Service and agent harness architecture (see `figures/`).

## 6 Experimental Evaluation

**Reading guide.** The four scenarios answer different questions and are not four replications of one effect. On conflicting assets the semantic layer is an *adjudication layer* (birdminidev, E1); on clean assets it acts as a *navigation and convention layer* (DataAgentBench, E2), with class-level SOP in stateful diagnosis (CloudOpsBench, E3); BizAgentBench is an integrated, native-harness case. E1 and E2 are data-QA tasks; E3 and BizAgentBench are not — stateful diagnosis and integrated business operations over data, API capabilities, knowledge and state change. Each result carries its protocol label and round count (Section 6.1; Table 2 footnote), and the scenarios are not aggregated into a single improvement figure. With no layer ablation, no layer-wise causal attribution is claimed.

### 6.1 Setup

**Scenarios.** Table 1 summarizes the four scenarios, each playing a distinct role in the study rather than a repeated benchmark trial. All four run the same backbone model (DeepSeek-V4.1-Flash). birdminidev, DataAgentBench and CloudOpsBench are the three E4 scenarios; they run on `dsh` as the original framework and are to be re-run on Jiuwen and AgentScope under the frozen-contract protocol of E4 (Section 6.5). BizAgentBench runs on its native benchmark harness and is not part of the cross-framework matrix (Section 6.4).

**Table 1 — Scenario matrix.**

| Scenario (benchmark) | Source form / PE kind | Scale | L1 / L2 / L3 sources | Tool surface | Role and label |
|---|---|---|---|---|---|
| birdminidev [BIRD] | relational tables (SQLite), table PE | 11 databases, 500 queries | 11 L1 YAML · 91 L2 entries · 190 L3 sections (74 adjudicated overturns; 13 conflict types, 31 of the 74 named) | table profile, 8 tools | Conflict adjudication (RQ2 evidence); dual ledger: gold agreement vs adjudicated agreement; single round + targeted second pass |
| DataAgentBench [DAB] | multi-store SQL (SQLite / DuckDB / PostgreSQL / MongoDB), table PE | 12 datasets, 54 queries, 9 domains | 12 L1 YAML · 35 L2 entries · generic `sop_base` + 54 per-question L3 sections (tuned set) | 7 tools (`execute_sql` trimmed; execution via the benchmark's data plane) | Multi-store navigation (RQ1 evidence); bare / sanctioned-only / tuned full three-level; 1 round vs 5 archived rounds |
| CloudOpsBench [COB] | state / observation surfaces (JSON), state PE | 754 cases, 2 systems, 12 families, 57 fault types | 2 L1 YAML · 15 L2 entries · 5 L3 sections | state profile, 3 semantic tools + upstream data-plane tools | Class-level SOP procedural diagnosis; unified-build single round + targeted re-runs; L3-heavy |
| BizAgentBench [BIZ] | mixed assets: data + API capabilities + documents; state PE + capabilities | 50 long-horizon tasks (30 Operations Desk + 20 PSP); 404 collections / 3,121 records / 601 capabilities / 789 documents | 3 L1 YAML · 191 L2 entries · 50 L3 sections | state profile, 3 tools (bridge aliases `dlr_l1/l2/l3` over `state_model_query`, `dlr_search_consensus`, `dlr_search_sop`, replacing `search_knowledge` / `read_document`) | Integrated mixed-asset operations, native-harness case; assisted setting; targeted L3/AGENTS refinement; excluded from E4 |

**Protocol labels.** We use three labels and never mix them in one number: *sanctioned-only* (knowledge is built strictly from the benchmark's sanctioned inputs), *tuned* (per-question or task-specific semantic content) and *assisted* (official knowledge tools replaced by the semantic tools). The DataAgentBench arms carry these labels explicitly; BizAgentBench is an assisted setting; birdminidev's L3 rulings and CloudOpsBench's SOP are labelled where they apply.

**Run provenance.** The frozen unified-build runs were produced from 2026-12-20 to 2026-12-26. The three `dsh` scenarios ran on `dsh` 0.3.0-rc.4; BizAgentBench ran on its native benchmark harness. Embedding indexes use `BAAI/bge-small-zh-v1.5` for birdminidev and CloudOpsBench and `BAAI/bge-base-en-v1.5` for DataAgentBench and BizAgentBench. Per-run dates, knowledge snapshots and SHA-256 hashes are archived in the trace bundles (Appendix A). Where the historical `dsh` protocol differs from the E4 protocol (Section 6.5), the difference is disclosed rather than treating the historical runs as a matched control group.

**Frozen substrate for E4.** Before the cross-framework runs, the following are fixed and version-pinned: the DLR schema; the L1/L2/L3 level definitions; all L1/L2/L3 semantic assets; `AGENTS.md` and operating rules; the MCP semantic-service behavior contract; tool definitions, parameters and return semantics; benchmark data, questions and task sets; the backbone model and its version; system-level experiment constraints; the evaluator, scoring criteria and adjudication rules; and the semantic-asset version and experiment configuration. The E4 protocol prohibits mid-run asset changes, per-framework added domain knowledge, failure-only SOP additions, reruns of failed questions mixed into the first-round score, selection of the best of several runs, and per-framework prompt tuning to even out scores. Technical faults are logged and separated from task-failure reruns.

**Metrics.** birdminidev is graded on answer agreement with the gold reference; for defective questions, an L3 ruling calibrated to the true reading yields an *overturned* verdict, recorded with the ruling's ledger tag (`dataset issue` for 72 of the 74 overturns; `hard question` alone for two). DataAgentBench is scored by each query's upstream validator: Pass@1 is a stratified macro mean over the 12 datasets; we also report the raw trial pass count, which is not the same quantity (e.g., 43/54 = 79.6% raw vs macro 0.7567). CloudOpsBench uses the upstream scorer: outcome CA (component accuracy), FA (fault-type accuracy) and JRA (joint RCA accuracy, both correct); process MC (milestone coverage), EOC (evidence-order consistency), ECR (evidence closure rate) and EE (evidence efficiency). BizAgentBench uses deterministic G (goal), P (process) and F (protection) checks; strict success requires G∧P∧F, and intermediate failure IF = ¬(P∧F).

**Unified-build reporting protocol.** After the `dlr-v2` consolidation, each scenario was run once on the unified build (single-round score; no 3- or 5-round averaging), and results are reported beside the pre-migration archived result. Unified-build single-round numbers carry no variance estimate. Targeted re-runs on failing questions are reported as such; strict responses are never re-run.

**Table 2 — Main results per scenario.**

| Scenario | Headline result | Evidence label |
|---|---|---|
| birdminidev | Gold agreement 426/500 (85.2%; UNCERTAIN 15, FAIL 59). All 74 conflict questions carry a ledger tag and an L3 ruling anchor (74/74 coverage); 31 are also named under a conflict type in Table 3. Under the author-written rulings the closed ledger reads 500/500; this measures conformity to those rulings, not independently verified accuracy. | Adjudicated agreement with author-written rulings; no independent blind audit; question, evidence, data and gold untouched; unified-build single round + targeted second pass on 12 questions; no bare-model arm by design |
| DataAgentBench | Controlled one-round comparison: bare 0.7000 (raw 38/54) vs sanctioned-only clean base 0.7567 (raw 43/54), Table 4a. The full three-level macro 0.9792 (raw 265/270) is an archived five-round historical arm, reported separately in Table 4b; it is not a controlled pair with the one-round arms. | One-round arms share model and harness; tuned arm is five archived rounds; clean base and tuned are independent modeling sets; no layer ablation; no paired statistical comparison |
| CloudOpsBench | After L3 SOP revision and targeted re-runs; not an L1/L2 result. JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%); process MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974; 16.1 steps. | L3-heavy end — gains mainly from SOP + AGENTS operating layer; no layer ablation; pre-migration archived 190-round ledger (JRA 753/754) labelled separately |
| BizAgentBench | Assisted setting; targeted refinement; not one-shot. Strict 45/50 (90%) · G45 · P48 · F50 · P∧F 48 · IF 4%, merged from 35/50 → 42/50 → 45/50 on non-strict cases only. | Strict cases never re-run; L1/L2 unchanged; not a 3/5-round mean; not one-shot generalization |

*Per-row labels state three dimensions: (a) rounds and score caliber (macro vs raw, single-round or archived); (b) whether targeted re-runs or rule/SOP revisions are included; (c) whether a same-config baseline or layer ablation exists. No scenario below has a complete layer ablation; only DataAgentBench has a one-round bare control.*

### 6.2 Table QA: adjudication and navigation

birdminidev and DataAgentBench form one evidence line on table PE. E1 asks whether semantics can arbitrate conflicting assets; E2 reports the bare, sanctioned-only and tuned arms on clean assets and how far the template generalizes across stores.

#### 6.2.1 E1 — birdminidev: semantic conflict adjudication

**Question.** Can an agent give the correct answer when the question, its evidence, the underlying database and the gold reference disagree — without modifying any of the four?

**Formalization.** We treat each affected question as a conflict quadruple (Q, E, D, G): question, evidence (hints), database (actual data), and gold reference. The 74 overturns are grouped by a paper-level typology of 13 conflict types in three families (Table 3): gold/reference defects (counting object, text-as-number, SQL precedence, join fan-out, time-series aggregation, denominator ambiguity, sign/direction, half condition, boolean inversion, ties, type/dimension mismatch), an evidence defect (evidence-versus-gold mismatch), and a data-source gap (missing partition or sample window). The typology is inductive: 31 of the 74 overturns are named under a type, 43 carry the ledger tag and their ruling without a type, and two types name no question in the final ledger. The family grouping is ours; per-question ids, tags, anchors and rulings are in the audit trail (Appendix A).

**Invariant.** Q, E, D and G stay original. No data, evidence, question or gold is edited; the semantic layer is an external adjudication substrate, not a data repair.

**Mechanism.** The cross-layer precedence (`disputes > L3 > L2 > source literal`) makes the conflict explicit and decidable. L1 states the source's actual facts, so the agent can see where a hint and the data disagree; L2 carries domain conventions; L3 provides one question-level ruling per conflict question, stating the caliber and the required output form. Admission is on demand: only conflicting or failing questions receive a section. Each ruling carries a ledger tag in `sop.md` and `DETAIL.md` — `dataset issue` for 72 of the 74 overturns (7 of those also `hard question`), and `hard question` alone for q27 and q1124. An answer that follows the ruling is recorded as an *overturned* verdict rather than scored against a broken gold.

**Dual ledger (do not merge).** *Protocol label: unified-build single round plus a targeted second pass on 12 questions (below); rulings author-written.* Ledger A reports agreement with the original gold: PASS 426/500 (85.2%), UNCERTAIN 15, FAIL 59. Ledger B reports agreement with the adjudicated ledger: 426 + 74 overturns (14.8%) = 500/500 in the closed ledger, 0 wrong, 0 pending. Every one of the 74 overturns is anchored to its L3 ruling and question id (74/74 coverage in the audit trail, Appendix A); 31 of the 74 are additionally named under a conflict type in Table 3. Because the rulings were authored and applied by the authors without an independent blind audit, Ledger B measures conformity to the current adjudication rules, not independently verified accuracy, and does not establish that the rulings themselves are independently correct.

> **[Figure 4 about here]** — birdminidev conflict adjudication: the conflict quadruple (Q, E, D, G) with precedence and the dual ledger (gold agreement 426/500; 74/74 rulings anchored; closed ledger 500/500 under author-written rulings) (see `figures/`).

**Table 3 — birdminidev conflict typology (13 types in three families; 31 of the 74 overturns named).**

| Family | Conflict type | Named overturns (final ledger) | n |
|---|---|---|---:|
| Gold/reference defect | Counting object | q186, q352, q416, q951, q963, q1037, q1080, q1241, q1490, q1505, q1525 | 11 |
| | Text-as-number | q115, q847, q879, q1011 | 4 |
| | SQL precedence | q1247, q1265 | 2 |
| | Join fan-out | q263, q371 | 2 |
| | Time-series aggregation | q1094, q1107, q1115, q1144 | 4 |
| | Denominator ambiguity | q94, q95, q152 | 3 |
| | Sign / direction | q1152 | 1 |
| | Half condition | q416 | 1 |
| | Boolean inversion | q1205 | 1 |
| | Ties | *none in the final ledger* | 0 |
| | Type / dimension mismatch | q1404 | 1 |
| Evidence defect | Evidence-versus-gold mismatch | *none in the final ledger* | 0 |
| Data-source gap | Missing partition / sample window | q906, q1500 | 2 |

*Ids are the overturns named under each type in the final ledger (`DETAIL.md` §2 typology, plus q1404 for type/dimension mismatch); q416 is named under two types, so 32 assignments cover 31 questions. 43 of the 74 overturns are not named under any type and carry the ledger tag and their L3 ruling anchor only. Per-question ledger tag, L3 ruling anchor (`sop.md` line), ruling expected value and archived trace round are listed in the birdminidev adjudication audit trail (Appendix A, `bird-adjudication-audit.md`). Family assignment is a paper-level grouping and does not change any per-question ruling.*

**Unified-build verification (2026-12-25).** A single unified-build round over all 500 questions (L1/L2 unchanged) produced 485/500 (412 correct + 73 overturned, 6 wrong, 9 uncertain). Three grader-artifact fixes — without any model call — raised this to 488/500. Ten new and two amended L3 sections were then written and the 12 affected questions were run a second time (at most two passes per question); after this adjudication-rule completion pass, all 12 were correct. The resulting ledger remains 426 gold-consistent + 74 adjudicated overturns = 500/500, unchanged from the archived result; one question moved between ledgers (q1501 became gold-consistent, q1404 became a new dataset-issue overturn of the type/dimension-mismatch type). This pass verifies the adjudication rules after completion and is reported separately from the original gold-agreement count (Ledger A, PASS 426/500).

**Efficiency.** Mean 6.1 steps, 9.3 tool calls and 69.5k tokens per question (median 60.5k).

**Why no bare-model arm.** With defective gold, a gold-scored bare arm would be scored against a broken reference: correct answers would be marked wrong. The claim here is "correct answer under conflict", not "lift over a bare model"; the bare-control comparison is the question of E2.

**Limitations.** Rulings are author-written and were not independently blind-reviewed; this is mitigated by their being published in `sop.md`, typed, auditable per question, and by leaving all four assets untouched. In an enterprise deployment, business owners would author the rulings (Section 7.5). Multi-round variance for birdminidev was not measured: the unified-build result is a single round plus a targeted second pass on 12 questions.

#### 6.2.2 E2 — DataAgentBench: navigation and controlled arms

**Question.** With clean assets and an identical model and harness, how do the bare and sanctioned-only arms compare in the controlled one-round setting, and how far does the same table-PE template generalize across heterogeneous stores? The archived five-round tuned trace is reported separately; the design does not isolate an independent semantic-layer gain (Section 6.2.2 Boundary).

**Arms (Table 4).** The bare and sanctioned-only arms share the same backbone model and harness and form a controlled one-round comparison (Table 4a). The full three-level result is a separate archived five-round historical modeling set; it is reported in Table 4b as a trace, not as a controlled pair with the one-round arms.

**Table 4a — Controlled one-round comparison (same model, same harness).**

| Arm | Semantic layer | Rounds | Macro Pass@1 (stratified) | Raw trial pass count |
|---|---|---:|---:|---:|
| Bare control | none; official `db_description` + hints, `dab-tools` only | 1 × 54 | 0.7000 | 38/54 (70.4%) |
| Sanctioned-only clean base | L1 from `db_description.txt`; 35 L2 entries restating official descriptions; generic `sop_base` | 1 × 54 | 0.7567 | 43/54 (79.6%) |

**Table 4b — Archived five-round tuned trace (historical modeling set; not a controlled pair with Table 4a).**

| Arm | Semantic layer | Rounds | Macro Pass@1 (stratified) | Raw trial pass count |
|---|---|---:|---:|---:|
| Full three-level (tuned) | L1 + L2 + `sop_base` + 54 per-question L3 sections | 5 × 54 | 0.9792 | 265/270 (98.1%) |
| Published same-model untuned refs | #176 FinDA 0.7530 (5 runs); #144 data-agent 74.2% | — | 0.7530 / 74.2% | — |

*Macro Pass@1 is the unweighted mean over the 12 datasets of each dataset's pooled pass rate; the raw trial pass count is passed trials / total trials and is not equal to the macro value (e.g., 38/54 = 70.4% raw vs 0.7000 macro). Table 4a arms are one round each; Table 4b is five archived rounds. The sanctioned-only clean base and the tuned set are two independent modeling sets, and no paired statistical comparison is made across 4a and 4b.*

**Three findings to highlight.** (1) Reorganizing schema information alone yields an observed score difference that does not establish a reliable improvement: the sanctioned-only clean base (macro 0.7567, raw 43/54) and the bare control (macro 0.7000, raw 38/54) are both one-round arms, and the clean base sits near the published same-model untuned baselines (0.7530 / 74.2%). (2) Domain consensus and business conventions may add value. (3) Task-level SOP can further improve particular questions. Findings (2) and (3) are **not layer-isolated**: the clean base and the tuned set are independent modeling sets and no ablation separates L1, L2 and L3.

**Statistical boundary.** Macro Pass@1 is an unweighted mean over the 12 datasets of each dataset's pooled pass rate; the 54 tasks are not treated as independent identically distributed Bernoulli trials. Under the current protocol, the observed difference between the bare and sanctioned-only settings does not establish a reliable performance improvement; a dataset-level paired analysis with the dataset as the statistical unit would be required to support such a claim. The tuned full three-level arm (0.9792) is a five-round historical arm and is not compared statistically against the one-round arms.

**Boundary.** When rules allow only restating the official descriptions, the semantic layer remains close to the bare baseline (0.7567 vs 0.7000, one-round). Any observed gain would come from modeling conventions and arbitration rather than schema transcription; the present design cannot separate these sources.

**Generality.** The same table-PE template spans SQLite, DuckDB, PostgreSQL and MongoDB: a `databases` map, `source.{table_id, db_name, db_type}` with a dialect hint, and attribute `binding: column | field`.

**Incremental design (paper-only analysis, labelled).** On top of the sanctioned-only base, L3 SOP sections would be written only for questions that fail or are unstable; stably scoring questions would receive no per-question SOP. This follows the on-demand admission rule. Per-question SOP is classified as tuned and is no longer accepted by DataAgentBench; we report it as a labelled historical arm only.

**Governance observations (Table 5).** Analysis of the PR #178 traces (issue #186) shows review-driven answer hedging: 130/270 trials received an independent-review concern, 102 of those still passed, and 105 of the 237 passing trials called the return-answer tool more than once. On PANCANCER_ATLAS q1, all 5 rounds were revised after review — a first answer with named histology types only was extended with ICD-O-3 codes. Table 5 lists the statistics.

**Table 5 — DataAgentBench governance observations (issue #186).**

| Observation | Statistic |
|---|---|
| Trials receiving an independent-review concern (PR #178) | 130 / 270 |
| Concern trials that still passed | 102 |
| Passing trials calling the return-answer tool more than once | 105 / 237 |
| PANCANCER_ATLAS q1 rounds revised after review | 5 / 5 |
| Validators accepting padded answers (#160) | 103 / 104 |
| Under-specified gold issues filed | #107, #118, #119, #125, #45, #101 |

**Caveats.** The bare-to-tuned macro difference of 0.2792 (+27.9 pp) pairs the one-round bare arm (Table 4a) with the five-round archived tuned trace (Table 4b); it is an observed score difference, not a strict causal effect, and the clean base and tuned set are independent modeling sets. No binomial standard-error treatment is applied: the evaluation unit is the dataset in the stratified macro score, not the individual task. C9b was verified by re-aggregating the result ledgers with the scenario's summarizer (rounded to four decimals: bare macro 0.7000, raw 38/54; clean base 0.7567, raw 43/54; tuned 0.9792, raw 265/270).

### 6.3 E3 — CloudOpsBench: stateful diagnosis with SOP

**Question.** Can SOP support stateful reasoning?

**Setting.** CloudOpsBench contains 754 Kubernetes root-cause-analysis cases over two systems (Online Boutique, 550; Train-Ticket, 204), 12 families and 57 fault types. All cases are frozen snapshots replayable through the benchmark's tools. Scoring is deterministic: outcome CA / FA / JRA and process MC / EOC / ECR / EE. The semantic layer is the unified template's state PE (two L1 files, 15 L2 entries, 5 L3 sections), served by the 3-tool state profile; the data plane is the benchmark's own tools.

**Results by pass (rounds are reported separately).**

*Round 1 — unified build, frozen knowledge (2026-12-26).* A single round over 754 cases (171.6M tokens, about 3.6 hours at 5-way concurrency; 227.6k tokens per case, cache-read 73.5%) gave JRA 731/754, CA 747, FA 732, ECR-closed 733, with process MC 0.9909, EOC 0.9647, ECR 0.9721.

*Round 2 — SOP revision and failure pass.* After an L3 SOP scheduling-branch revision — classifying by the specific placement blocker (`node_affinity_mismatch`, `pod_anti_affinity_conflict`), no longer treating the baseline master's `unschedulable` line as decisive, and requiring namespace-qualified closure reads — a second pass covered the 13 round-1 failures plus 7 regression anchors, with zero regression on the anchors.

*Round 3 — closure pass.* A third pass covered the 6 remaining closure cases.

*Final ledger (after rounds 2 and 3).* **JRA 744/754 (98.67%) · CA 747 · FA 745 · ECR-closed 734 (97.35%); process MC 0.9912 · EOC 0.9650 · ECR 0.9735 · EE 0.2974 · 16.1 steps.** The ECR-closed count moved from 733 to 734 across rounds 2 and 3; the six round-3 closure cases are closure refinements, and the final JRA total is not attributed to round 3 alone.

**Pre-migration archive (label only).** The archived 190-round pre-migration ledger recorded JRA 753/754 (99.9%), CA 753, FA 754, ECR-closed 740 (98.1%); process MC 0.9956, EOC 0.9801, ECR 0.9814, EE 0.2977; 16.1 steps, 232.5k tokens per case, cache-read 74%.

**External reference.** The upstream README publishes 10 bare-model baselines across two systems; their weighted best values are CA 0.829, FA 0.754, JRA 0.725, MC 0.708, EOC 0.659, ECR 0.382. These baselines use different backbone models and a bare-model setting. No same-model, no-semantic-layer control was run for CloudOpsBench, so we report our absolute scores above and do not place them side by side with these public numbers as a causal comparison; the public figures are a reference point only.

**Attribution caveat.** CloudOpsBench is the L3-SOP-heavy end of the seesaw: its gains come mainly from L3 SOP and the AGENTS operating layer, while L1/L2 provide the object, surface and anchor skeleton. It should be read as evidence that a small number of class-level procedures can support a large set of related diagnostic cases under the reported evaluation and refinement protocol, not as evidence of L1/L2 incremental value, of an improvement over a bare agent, or of one-shot generalization without revision; there is no layer ablation and no same-model bare control.

### 6.4 BizAgentBench — native-harness integrated operations

**Question.** Can the same semantic infrastructure support long-horizon business tasks in which data, API capabilities, knowledge and state changes interact?

**Setting.** BizAgentBench has 50 long-horizon payment-operations tasks (30 Operations Desk + 20 PSP), 404 collections, 3,121 records, 601 discoverable business tools and 789 knowledge documents. The task's verifier is deterministic: Goal (G), Process (P) and Protection (F); strict success requires G∧P∧F, and intermediate failure is IF = ¬(P∧F). We run the **assisted** setting on the benchmark's native harness: the official `search_knowledge` / `read_document` tools are replaced by the three state-profile semantic tools, exposed through the bridge aliases `dlr_l1/l2/l3` (`state_model_query`, `dlr_search_consensus`, `dlr_search_sop`); the benchmark's record and action tools, customer simulator and verifier are unchanged. The semantic layer is the unified template's state PE plus capabilities (3 L1 files, 191 L2 entries, 50 L3 sections), served by the 3-tool state profile.

**Unified-build single-store final ledger (2026-12-26).** **strict 45/50 (90%) · G 45 · P 48 · F 50 · P∧F 48 · IF 4%.**

**Protocol.** Strict cases are never re-run; L1 and L2 are unchanged. (1) An initial single round over 50 tasks gave 35/50 (70%; G36/P45/F47, IF 10%). (2) After revising 13 L3 SOP sections and 2 AGENTS tool-discipline rules, a targeted second pass on 15 non-strict cases flipped 7 (015, 018, 023, 028, 031, 043, 048), giving a merged 42/50 (84%). (3) After refining the L3 sections, a targeted third pass on the remaining 8 cases flipped 3 (011, 014, 025), giving the merged 45/50 (90%). The remaining 5 non-strict cases (all on the G dimension) are 006, 012, 022, 032 and 050.

**Comparison.** A pre-migration best-of-runs ledger recorded strict 44/50 (88%; G44/P48/F49, IF 4%). The same-model baseline in the benchmark paper is strict 43.3% (DeepSeek-V4.1-Flash: G 46.7 / P 92.0 / F 96.7 / IF 9.3 / strict 43.3; 3 runs per task). Our ledger is **not** a 3- or 5-round mean and is **not** one-shot generalization on an independent test set: it is the result of targeted L3/AGENTS refinement on non-strict cases only.

**Efficiency.** Mean 253.8 steps, 205.4 tool calls and 10.42M tokens per task.

**Trace.** The complete bundle (50 + 15 + 8 runs, per-pass knowledge snapshots, `final_ledger.csv`, `ledger_all_runs.csv`) is archived; see Appendix A.

### 6.5 E4 — Cross-framework portability

**Objective.** E4 asks whether the same semantic substrate can be consumed by different generic agent frameworks while the semantic representation, governance structure and semantic assets are held fixed. The study is not a framework-optimized leaderboard: the aim is to observe whether each framework can complete the full task set, whether it honors the same semantic consumption contract, how framework execution behavior affects outcomes and footprint, what adapter and environment changes each framework requires, and whether any framework needed semantic-asset changes to work.

**Matrix.** The three E4 scenarios are run on three frameworks. `dsh` carries the existing original-framework results; Jiuwen and AgentScope each run a complete single run over the full task set, on the same frozen assets.

| Scenario | dsh | Jiuwen | AgentScope |
|---|---|---|---|
| birdminidev | Existing original-framework result | Planned full single run | Planned full single run |
| DataAgentBench | Existing original-framework result | Planned full single run | Planned full single run |
| CloudOpsBench | Existing original-framework result | Planned full single run | Planned full single run |
| BizAgentBench | Native harness case (Section 6.4) | — | — |

The historical `dsh` runs were not produced under the E4 protocol; any protocol difference between them and the new-framework runs is disclosed, and the historical runs are not presented as a matched control group.

**Frozen substrate and prohibitions.** The frozen list and the prohibitions are those declared in Section 6.1: no mid-run semantic-asset changes, no per-framework added domain knowledge, no failure-only L3 additions, no failed-question reruns mixed into the first-round score, no best-of-several selection, and no per-framework prompt tuning to even out scores. Technical faults are logged separately from task-failure reruns.

**Allowed changes.** Only the thin adapters required by each framework's runtime mechanism may differ: framework adapter, MCP/tool registration, tool-call wrapping, parameter and return-value conversion, and necessary compatibility configuration. All changes are recorded. Frameworks may differ in internal execution mechanics, but may not change the external contract of the semantic service.

**Semantic Contract Invariance.** What is held fixed across frameworks is not only the asset files, but the observable and consumable semantic contract: entity recognition and LE query semantics; the LE-to-PE representation relation; the interpretation of anchor, row space and column selection; navigation behavior over table spaces and PAS; the query semantics of L1/L2/L3; the data structure and meaning of tool returns; conflict rules and their precedence; and the two-hop access rule. A framework may use its own tool registration mechanism and agent loop, but may not obtain extra semantic advantage by altering any of the above.

**Two required controls.**

*Presentation equivalence.* Because the same service may be wrapped differently per framework, we check that the wrapper does not change the external meaning: tool-schema serialization (description, parameter names, required flags), system-prompt assembly position and injection mode, observation read-back (summarization, truncation, extra wrapping), and parallel-call, retry and result-parsing policy. A same question, same-asset comparison records the input and output diff of the first L1 recall across the three frameworks.

*Semantic-consumption compliance.* Beyond final scores, we report whether the agent uses the system according to the contract: two-hop rule compliance (whether it bypasses `get_pe_mapping` to reach physical-table information directly), L3 exact-retrieval hit rate, semantic-tool call success rate, per-step context token count, and, where applicable, invalid calls, parameter errors and repeated calls. A framework that does not comply with the consumption contract cannot have its final score difference interpreted as a difference in ability to consume the semantic assets.

**Unified metrics.** Results are reported in six categories, per scenario and overall, not as a single three-scenario average:

| Category | Metrics |
|---|---|
| Task performance | task success, Pass@1, benchmark-native metrics |
| Runtime reliability | runtime success, tool errors, execution interruptions |
| Reasoning footprint | steps, tokens, tool calls |
| Semantic compliance | two-hop compliance, L3 hit rate, tool-use compliance |
| Integration cost | adapter LOC, adapter files, configuration changes |
| Intervention | agent-loop modifications, prompt modifications, semantic-asset changes |

**Possible outcomes and their interpretation.** Three outcomes are anticipated, and the framework is not required to reach a common score: all three run with close task results → the semantic structure is readily consumable across frameworks within the tested range; all three run but with score differences → the substrate is portable, but framework execution behavior affects task performance; a framework fails to connect or consumes the assets non-compliantly → this exposes a boundary of the current interface, adapter or consumption contract. The final claim is bounded: the substrate can be integrated with multiple agent frameworks while retaining a shared semantic representation and governance structure, subject to framework-specific integration requirements.

**Status.** The E4 protocol above is fixed before the runs. Jiuwen and AgentScope single-run results, compliance records, footprint and adapter-cost measurements are filled into the table above after the runs complete; this paper does not pre-claim that the runs succeed or that scores are comparable.

**BizAgentBench exclusion.** BizAgentBench retains its native harness, deterministic verifier and customer simulator, and a large asset set (191 L2, 50 L3, 24,449 L1 rows). It is kept as a native-harness integration case and is not moved into the three-framework matrix for matrix completeness. This is a scope choice: the study does not claim that any adapter would break its evaluation; it simply preserves the native running and evaluation conditions for this scenario, and this choice is part of the stated coverage limits.

### 6.6 Efficiency and cost

Table 6 reports steps, tool calls, tokens and cache reads per scenario. The scenarios differ by two orders of magnitude in per-task cost, reflecting their task length: a single table question costs about 70k tokens, while a long-horizon operations task costs about 10M.

**Table 6 — Efficiency and cost.**

| Scenario | Steps | Tool calls | Tokens | Notes |
|---|---:|---:|---:|---|
| birdminidev | 6.1 | 9.3 | 69.5k / query (median 60.5k) | ledger mean |
| CloudOpsBench | 16.1 | 16.1* | 227.6k / case (median 183.7k); cache-read 73% | dedupe-take-latest ledger; unified single round cache-read 73.5% |
| BizAgentBench | 253.8 | 205.4 | 10.42M / task | unified-build ledger, mean (not median); includes cache reads |
| DataAgentBench — bare (r1) | 17.98 | 23.44 | 461.3k / query (median 285.7k); cache-read 91.9% | trace ndjson, 54 runs |
| DataAgentBench — clean base (r1) | 18.69 | 28.02 | 638.6k / query (median 480.1k); cache-read 92.8% | trace ndjson, 54 runs |
| DataAgentBench — full three-level (r1–r5) | 11.63 | 16.44 | 333.3k / query (median 209.7k); cache-read 91.7% | trace ndjson, pooled 270 runs |

*\* Upstream CloudOpsBench defines `Steps` as total tool invocations (no separate LLM-step count). Token values are per-task means unless a median is given, and are totals including cache reads. DataAgentBench cost fields are derived from the trace `*_dlr.ndjson` logs (`status.usage.totalTokens` summed over steps; `step_start` events = steps; `tool_call` events = tool calls; one round per arm unless noted) and follow the usage caliber input + cache read + cache write + output. The full three-level arm pools 270 trials across five archived rounds; its cost figures are pooled multi-round observations, include targeted re-runs, and are not presented as a validated token-saving result. CloudOpsBench token statistics are from the scenario's `results/STATS.md`; BizAgentBench tokens are the ledger mean (not median; no per-task median is reported).*

### 6.7 Modeling effort and integration intrusion

Beyond runtime (Table 6), the cost of the approach has two dimensions: the semantic modeling effort an owner must spend, and how far the integration reaches into sources, harness code and agent behavior. Table 7 reports the static surface of the frozen unified-build artifacts. Author person-hours were not logged, so asset size is reported as a scale proxy, not as a person-hour estimate of modeling effort.

**Table 7 — Modeling effort and integration intrusion (frozen unified-build artifacts).**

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

*Counts are from the final frozen sources (lines by `wc -l`; sections = `###` headings). All four scenarios change the semantic environment — knowledge assets, tool registration and a prompt-level operating layer — not the execution framework: no agent loop, benchmark world, simulator or verifier code is edited; the BizAgentBench adapter is a wrapper outside the upstream code. Post-round fitting passes are those already labelled in Sections 6.2–6.4 and Section 8. Runtime cost is listed separately in Table 6; low modeling effort does not imply low runtime cost (per-task tokens range from 69.5k to 10.42M).*

**Fit between L3 sections and workloads.** Rather than compressing fit into a single sections-per-question number, we report it along five dimensions: coverage (share of tasks covered by an L3 section), specificity (how many tasks each section serves), knowledge density (semantic content actually consumed per task), refinement history (revision rounds, scope and re-run range), and asset stability (whether the same assets are consumed unchanged across frameworks). The last dimension is what E4 checks; the section-per-task counts in the table above are an auxiliary statistic, not a standalone fit measure.

### 6.8 Evidence boundaries and deferred experiments

The four scenarios answer different questions and do not add up to a single leaderboard; Table 2 carries the labels, and the boundaries of the evidence are stated once in Section 8. The cross-framework question is addressed by E4 (Section 6.5) under the frozen-contract protocol; E4 results are reported once the new-framework runs complete. The following experiments remain deferred to future work: matched-round reruns of DataAgentBench on a frozen configuration, a complete L1/L2/L3 ablation, a no-semantic-layer control for CloudOpsBench or BizAgentBench, an independent blind audit of the 74 birdminidev rulings, a fifth benchmark, large-scale cross-model comparison and extensive repeats on all four scenarios.

## 7 Discussion

### 7.1 Two roles of a semantic layer

The four scenarios expose two roles that benchmarks usually conflate. On **conflicting assets** (birdminidev) the semantic layer is an *adjudication layer*: the three-level precedence makes the conflict explicit and produces an auditable record under the current rulings while leaving data, evidence, question and gold untouched (gold agreement 426/500; 74/74 conflict questions carry a ledger tag and an L3 ruling anchor (31 named under a Table 3 conflict type); the closed ledger reads 500/500 under author-written rulings, not independently audited). On **clean assets** (DataAgentBench) it is a *navigation and convention layer*: the table-PE template carries the agent across four DBMSes; the reported arms are a one-round bare control (macro 0.7000), a one-round sanctioned-only base (0.7567) and a five-round tuned historical arm (0.9792), and the observed differences are not treated as a strict causal effect — rounds differ, the clean base and tuned set are independent modeling sets, and there is no layer ablation. The design in Sections 3–4 supports both roles with the same vocabulary: L1 states what the source has, L2 states conventions, L3 settles conflicts and traps, and the precedence order decides between them.

### 7.2 Where the weight sits: a layer seesaw

The four scenarios are not four proofs of one fixed layer ratio; they are points on a seesaw. Table-level question answering (birdminidev, DataAgentBench) puts the weight on L1/L2: clean rearrangement of the source plus conventions, with L3 adding fixes for wrong answers and evidence. CloudOpsBench is the opposite end: long-chain, evidence-chain-scored diagnosis where class-level L3 SOP and the operating layer carry the gains; L1/L2 provide the object, surface and anchor skeleton. BizAgentBench is the comprehensive point: data, API capabilities, documents and state changes together, with the semantic model replacing a document knowledge tool. We make no general claim that three levels are necessary; what the scenarios show is that the same three-level structure can accommodate very different distributions of knowledge.

### 7.3 Attributing gains without an ablation

Readers should be careful about what the numbers attribute. The evidence supports two functional readings, not a layer-level score: L1/L2 supply the heterogeneous source representation and a navigable surface, while L3 and the adjudication mechanism carry the high-cost correction and closure for questions that fail or conflict. The marginal contribution of each level cannot be separated: in CloudOpsBench the L3-SOP-heavy result is not evidence of L1/L2 value; in DataAgentBench the clean base and the tuned set are independent modeling sets with different rounds, and no layer ablation isolates the parts; in birdminidev the claim is adjudicated agreement with author-written rulings, not a lift over a bare model. These limits are deliberate and stated rather than hidden: the paper's claims are about whether the substrate can do the job and what its boundaries are, not about a causal decomposition of the layers.

### 7.4 What should benchmarks reward?

Benchmark guidance shapes what the field builds. We argue that, beyond compliance, two signals should be raised. First, **no upstream-loop modification**: the semantic substrate should be attached through standard tool surfaces such as MCP, with any framework-specific work confined to a thin adapter (registration, call wrapping, parameter/return conversion); the agent loop and tool pipeline are not edited. This should be reported together with the measured adapter cost rather than claimed as zero intrusion. Second, **fewer, business-friendly prompts**: the evaluation should reward smaller, business-readable prompts rather than long system prompts or question-specific phrasing. Generalization is what a semantic layer is for; if every task requires bespoke tuning, a one-off stovepipe agent would serve just as well.

Current evidence points both ways. CloudOpsBench and BizAgentBench are positive examples: external benchmarks with deterministic scoring, semantic layers attached over standard tool interfaces, and knowledge that must generalize (5 SOP sections over 754 cases; 50 problem-class playbooks). DataAgentBench is the cautionary case: under sanctioned inputs alone the clean base scores near the plain same-model baseline (one-round macro 0.7567 vs 0.7000, difference not established as reliable), failing questions concentrate on under-specified gold spots, and trace analysis shows review-driven answer hedging (Table 5).

**Call for semantic-layer benchmarks.** No existing benchmark is designed to measure a semantic layer. Current boards either rank backbone models plus generic harnesses or reward benchmark-specific overfitting. CloudOpsBench and BizAgentBench are the closest positive guidance, but both score task success, not semantic-layer quality. A benchmark for semantic layers should hold the backbone and harness fixed, vary the semantic asset across scenarios, and score ownership, provenance and conflict handling as well as task success.

### 7.5 Outlook: ownership-preserving, trace-driven semantic assets

The design has three implications we state as outlook, not as results. (1) **Navigation without centralization.** A PE is a non-materialized projection, a capability points at an existing API, a knowledge endpoint points at an existing retrieval system, and LEs are schema-level with zero instance values. The semantic layer adds navigation, not ownership: data, knowledge and API assets remain governed by their existing owners, which is consistent with domain ownership and federated governance [DATAMESH]. (2) **SOP as an organizational asset.** L3 sections are executable, retrievable and iterable; when business staff can write, test and revise a section on the question it addresses, a governance loop forms (use, gap exposed, revision, verified re-run). We treat this as a design vision; the evaluation only demonstrates the mechanism (admission criteria, per-question isolation, targeted re-runs). (3) **A framework-independent substrate and trace-driven maintenance.** Because the semantic layer is attached through the MCP tool surface (or a thin bridge where a native harness has no MCP client) and the model is a consumable, the semantic asset is designed to outlive model and framework changes. Whether the same contract is consumable across frameworks is the question E4 tests under a frozen protocol (Section 6.5); the design intent is framework independence, and the achieved scope is whatever E4 shows. Trace logs can expose gaps for verified updates, moving maintenance from hand-written files toward natural-language rule statements that are fitted, validated and versioned [SECI]. These are directions, not claims of an achieved self-improving system.

## 8 Limitations and Ethics

**Six limitations.**

1. **No complete layer ablation.** The independent contributions of L1, L2 and L3 cannot be separated quantitatively.
2. **Targeted SOP refinement in some experiments.** Final scores are not one-shot generalization on a frozen configuration: birdminidev writes L3 sections per conflict question, CloudOpsBench revised its SOP and re-ran selected cases, and BizAgentBench refined L3/AGENTS on non-strict cases.
3. **Missing no-semantic-layer controls for some scenarios.** Only DataAgentBench has a bare control; CloudOpsBench and BizAgentBench demonstrate capability and applicability rather than isolated semantic-layer value.
4. **No multi-round variance estimate.** Unified-build results are single-round or merged latest-per-question; we make no statistical-significance claim.
5. **No benchmark designed for semantic layers.** The existing benchmarks provide task-level indirect evidence only.
6. **Cross-framework evidence is bounded.** E4 holds the semantic contract fixed and varies the framework, but the reported frameworks and adapters are limited to those listed in Section 6.5; the claim does not extend to every agent framework, and new-framework results are reported under that protocol after the runs complete. BizAgentBench is retained in its native harness and is outside the cross-framework comparison.

**Further ethical considerations.** birdminidev's rulings are author-written adjudications on dataset defects; we publish them in `sop.md`, tag them, and leave the original assets untouched, but independent review remains future work. In benchmark interactions we observed leakage-risk behaviors (multi-submission, padded answers) and report them as governance observations rather than exploiting them. All reported results are per-question auditable through ledger and trace bundles; we report single-round results with their protocols and do not copy best-of-round numbers without labels. Cost and access: the largest scenario (BizAgentBench) is long-horizon and expensive (about 10M tokens per task), which constrains repeated runs.

## 9 Conclusion

We presented TSM and DLR as a governed semantic substrate for LLM agents over data, systems and business operations. TSM organizes scenario knowledge into a data-source level, a domain-consensus level and a task-SOP level with explicit admission criteria, ownership and conflict precedence — a governance model whose attribute-level implementation status (implemented / partial / design principle) is marked in Section 3; DLR represents a data source as logical entities and non-materialized PE views over a table space, routed by PAS, in one template that covers table and state PEs. The substrate is delivered progressively over MCP through scenario packages and an operating layer.

The empirical study answers RQ1–RQ3 within stated boundaries and fixes the protocol for RQ4. For **RQ1**, one unified template spans four heterogeneous scenario classes — relational tables, multi-store SQL, state/observation surfaces, and mixed data + API + knowledge operations — with the same vocabulary and tool discipline (recall parity verified after migration). For **RQ2**, conflicts are adjudicated without editing data, evidence, questions or gold (birdminidev: gold agreement 426/500; 74/74 conflict questions carry a ledger tag and an L3 ruling anchor (31 named under a Table 3 conflict type); the closed ledger reads 500/500 under author-written rulings, not independently audited). Class-level procedures are shown where a small number of sections cover many related cases under the reported refinement protocol (CloudOpsBench: 5 sections over 754 cases); BizAgentBench uses 50 playbooks for 50 tasks and is not that kind of generalization. For **RQ3**, the service delivers L1/L2/L3 through a profile-dependent tool face and layered retrieval; the reported arms in DataAgentBench do not establish a causal layer effect, and the boundaries in Section 8 still apply. For **RQ4**, the E4 protocol fixes how the same frozen semantic contract is to be tested across `dsh`, Jiuwen and AgentScope; no portability result is claimed at this stage, and any later claim is bounded to the frameworks actually run and their measured adapter cost.

The paper's claim is not a leaderboard position. It is that an independent, owned and auditable semantic substrate — separating representation, governance and progressive delivery while preserving provenance and conflict resolution — is a useful layer between heterogeneous data and LLM agents. Future work should build matched-protocol comparisons, layer ablations, expanded cross-framework runs and, above all, a benchmark designed to measure semantic layers themselves.

## Appendix A — Artifacts and reproducibility

| Scenario | Final ledger / results | Trace bundle / artifacts |
|---|---|---|
| birdminidev | `scenarios/birdminidev/DETAIL.md`; unified-build rounds `results/1225_2209_unified_r1/` and `results/1226_0000_unified_r1_fix12/` | `results/bird_unified_traces.tar.gz`; legacy `results/bird_v1_three_level_traces.tar.gz` |
| DataAgentBench | `results/bare/r1`, `results/base-clean/r1`, `results/tuned/r1–r5`; summarizer `eval/summarize.mjs` | `results/dab_bare_r1_traces.tar.gz`, `results/dab_base_sanctioned_r1_traces.tar.gz`, `results/dab_tuned_5round_traces.tar.gz` |
| CloudOpsBench | `scenarios/cloudopsbench/DETAIL.md`; `results/STATS.md` | `results/cob_unified_traces.tar.gz` |
| BizAgentBench | `scenarios/bizagentbench/DETAIL.md`; `eval/ledger.json` (`unified_build_2026_12_26`) | `results/biz_unified_traces.tar.gz` (49 MB; SHA256 `5718c8ca0d41568d2b022d2c654053fbbde093a1618ae92d7c53c8a737b255ba`) |

**Environment of the frozen runs.** Backbone model DeepSeek-V4.1-Flash; `dsh` 0.3.0-rc.4 for birdminidev, DataAgentBench and CloudOpsBench; BizAgentBench on its native benchmark harness; embeddings `BAAI/bge-small-zh-v1.5` (birdminidev, CloudOpsBench) and `BAAI/bge-base-en-v1.5` (DataAgentBench, BizAgentBench).

**Artifact provenance and access.** The scenario packages, ledgers and trace bundles listed above are pinned by the frozen git commit and by the per-bundle SHA-256 hashes archived in the trace bundles. The public release location (artifact repository or archive URL), version tag and access instructions will be listed here at publication; until then, the tables above name the in-repo artifact paths and bundle checksums that identify the frozen release.

**Birdminidev adjudication audit trail.** The 74 overturned rulings are itemized in `docs/paper/bird-adjudication-audit.md`: each row lists the question id, scenario, source verdict, ledger tag from `DETAIL.md` (dataset issue / hard question), the conflict type where assigned (31 of 74), the L3 SOP section anchor (`sop.md` line), the ruling expected value, and the archived trace round, followed by counts by type and by scenario. The trail records the author-written rulings and their anchors; it does not constitute an independent blind audit.

All numbers in this draft trace to `docs/paper/claims-evidence.md` (claim IDs C1–C13), which points to the artifacts above; the scope boundaries trace to `docs/paper/paper-argument-map.md`.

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
- `[OBDA]` Ontology-based data access: Ontop and declarative mapping / SPARQL-to-SQL rewriting (bib entry to be verified against the cited Ontop and OBDA references before publication).
- `[METRICS]` BI semantic / metrics layers: dbt Semantic Layer, Cube, LookML and MetricFlow documentation and references (bib entries to be verified before publication).
- `[DATAMESH]` Dehghani, Data Mesh: Delivering Data-Driven Value at Scale (O'Reilly, 2022; original article 2019).
- `[SECI]` Nonaka and Takeuchi, The Knowledge-Creating Company (Oxford University Press, 1995).

**Specifications and documentation (not peer-reviewed papers)**

- `[MCP]` Anthropic, Model Context Protocol — specification and documentation, https://modelcontextprotocol.io (`@misc` entry in `refs.bib`).
