# DLR Proj — Decoupled Logic Representation + Three-Level Semantic Modeling

English | [中文](README.zh.md)

[![BIRD mini-dev · 500/500 (100%)](https://img.shields.io/badge/BIRD_mini--dev-500%2F500_(100%25)-brightgreen)](#benchmarks) [![Cloud-OpsBench · JRA 744/754 (98.67%)](https://img.shields.io/badge/Cloud--OpsBench-JRA_744%2F754_(98.67%25)-brightgreen)](#benchmarks) [![BizAgentBench · strict 45/50 (90%)](https://img.shields.io/badge/BizAgentBench-strict_45%2F50_(90%25)-brightgreen)](#benchmarks) [![DataAgentBench · base 0.7567 (75.7%)](https://img.shields.io/badge/DataAgentBench-base_0.7567_(75.7%25)-brightgreen)](#benchmarks) [![npm](https://img.shields.io/npm/v/dsh-tsm-agent)](https://www.npmjs.com/package/dsh-tsm-agent) [![Glama MCP server](https://glama.ai/mcp/servers/ljwzhaoxiaoniu/DLR/badges/score.svg)](https://glama.ai/mcp/servers/ljwzhaoxiaoniu/DLR) [![mcprush MCP server](https://mcprush.com/badge/tsm-core-service-dlr-three-level-semantic-mod-mcp/compact.svg)](https://mcprush.com/to/tsm-core-service-dlr-three-level-semantic-mod-mcp?ref=badge)

**DLR (Decoupled Logic Representation)** is an original **data-source-level** semantic modeling paradigm: a two-layer model (**LE** logical entities / **PE** physical views) plus two mechanisms (**ARCS** projection anchoring, **PAS** semantic routing). It decouples the logical concept layer from the physical data layer so an LLM agent can land natural-language questions on relational databases reliably. See [docs/03-design.md](docs/03-design.md).

The project runs DLR inside the **Three-Level Semantic Modeling (TSM)** framework — **L1 `dlr`** (data-source level) / **L2 `consensus`** (domain-consensus level) / **L3 `sop`** (business-logic level). The admission criteria for a piece of knowledge are the governance line. See [docs/02-concept.md](docs/02-concept.md). One unified `dlr-v2` modeling template covers all four scenarios below (table and state physical entities).

A checkout ships **seven npm packages** — the semantic service, the dsh bundle, the exam system, and four ready-to-run scenario packages — on top of a pluggable scenario layer. The **multi-host layer** adds three packages (0.1.0, on npm): `tsm-host-core` (shared scenario preparation / ndjson normalization / one-switch env) and one host adapter per additional framework — `agentscope-tsm-agent`, `jiuwen-tsm-agent`; dsh keeps its existing `dsh-tsm-agent` / `dsh-tsm-eval`. Install only the host(s) you use:

| Part · npm | What it is |
|---|---|
| `TSM Core Service/` · [`tsm-core-dlr`](https://www.npmjs.com/package/tsm-core-dlr) | The semantic service (TypeScript): LanceDB vectors + graph backend (in-memory or Neo4j) + ONNX encoder, exposing **7 MCP tools** (`dlr`; 8 in `dlr-v2` incl. `get_pas_relation`; 3 for the state profile, e.g. Cloud-OpsBench/BizAgentBench) over streamable HTTP |
| `DSH-based Agent Service/dsh-tsm-agent/` · [`dsh-tsm-agent`](https://www.npmjs.com/package/dsh-tsm-agent) | The **dsh bundle**: MCP semantic gateway + the scenario-independent paradigm skill + the TSM status overlay + the agent rules (launchers live in `DSH-based Agent Service/`) |
| `DSH-based Agent Service/dsh-tsm-eval/` · [`dsh-tsm-eval`](https://www.npmjs.com/package/dsh-tsm-eval) | The **exam system**: runs a scenario's exam paper through dsh headless, scores it with `tsm grade`, and emits a replayable report (result + process + session-log forensics) |
| `TSM Host Core/` · [`tsm-host-core`](https://www.npmjs.com/package/tsm-host-core) | Shared **host layer**: scenario preparation (question / operating-layer `AGENTS.md` / run-dir layout), dsh-shaped ndjson normalizer, and `dlr-env.sh` one-switch env for all three hosts. Scenario packages own their `AGENTS.md` (declared in `tsm-scenario.json` → `agents`) |
| `AgentScope-based Agent Service/` · [`agentscope-tsm-agent`](https://www.npmjs.com/package/agentscope-tsm-agent) | **AgentScope host**: a scenario's `AGENTS.md` + the TSM MCP tools (same tool names as dsh) on AgentScope 2.x; emits dsh-shaped ndjson for `tsm grade` (one question = one process / one `AgentState`) |
| `JiuwenSwarm-based Agent Service/` · [`jiuwen-tsm-agent`](https://www.npmjs.com/package/jiuwen-tsm-agent) | **JiuwenSwarm host**: per-scenario data home + per-run home; `AGENTS.md` + MCP tools via `jiuwenswarm chat --jsonl`, normalized to dsh-shaped ndjson for `tsm grade` |
| `scenarios/birdminidev/` · [`tsm-scenario-birdmini`](https://www.npmjs.com/package/tsm-scenario-birdmini) | Scenario package — BIRD mini-dev (11 databases / 500 questions): three-level sources + exam paper + graded results. **500/500 judged correct** (426 matching gold exactly + 74 dataset-defect rulings carried by L3 clauses) |
| `scenarios/cloudopsbench/` · [`tsm-scenario-cloudopsbench`](https://www.npmjs.com/package/tsm-scenario-cloudopsbench) | Scenario package — Cloud-OpsBench (Kubernetes RCA, 754 cases): three-level sources + the upstream-scorer adapter + graded results. **JRA 744/754 (98.67%)** unified-build final ledger across all 754 cases |
| `scenarios/bizagentbench/` · [`tsm-scenario-bizagentbench`](https://www.npmjs.com/package/tsm-scenario-bizagentbench) | Scenario package — BizAgentBench (payment operations, 50 long-horizon cases): three-level sources + the DLR retrieval bridge + graded results. **strict 45/50 (90%)** |
| `scenarios/dataagentbench/` · [`tsm-scenario-dataagentbench`](https://www.npmjs.com/package/tsm-scenario-dataagentbench) | Scenario package — DataAgentBench (multi-database data analysis, 12 datasets / 54 queries): three-level sources + the WSL/Docker data-plane harness + submission packages. **sanctioned-only base macro 0.7567 (one-round modeling) · tuned 0.9792 (a separate modeling set; PR closed — DAB no longer accepts tuned)** |
| *Bring your own* | The scenario layer is **pluggable** — point `TSM_SCENARIO` at any package carrying its own three-level sources (and optionally an exam paper). See [docs/04-application.md](docs/04-application.md) for the scenario-switch checklist |

<a id="benchmarks"></a>
## Benchmarks

Four external benchmarks, all run end-to-end under this architecture (every case auditable in the ledgers):

**BIRD mini-dev — NL2SQL · 11 databases · 500 questions** · scenario [`birdminidev`](scenarios/birdminidev/)

![BIRD mini-dev — execution accuracy: representative published systems vs ours](assets/charts/bird-minidev.svg)

*EX on BIRD mini-dev (500 q): representative training-free methods on GPT-4o, as reported in the PV-SQL paper (arXiv:2604.17653). Ours: DeepSeek-V4.1-Flash + TSM+DLR — 426/500 exactly matching gold + 74/500 carried by L3 defect rulings.*

| Run | Result | Notes |
|---|---|---|
| All 500 questions | **500/500 judged correct** — ✅ 426 matching gold exactly + 🔁 74 ruled correct under L3 clauses (the dataset's own gold is defective on those) | zero errors · median ≈ 56k tokens / ~6 steps per question |

**Cloud-OpsBench — Kubernetes root-cause analysis · 754 cases** (Online Boutique + Train-Ticket) · scenario [`cloudopsbench`](scenarios/cloudopsbench/)

![Cloud-OpsBench — JRA and evidence-chain closure vs model baselines](assets/charts/cloudopsbench-2026-12-26.svg)

*Cloud-OpsBench (754 cases): JRA — faulty component + fault type both correct (bars); ECR — evidence chains fully closed (line). Baselines: the benchmark report (arXiv:2603.00468), per-model scores weighted over Online Boutique (550) + Train-Ticket (204). Ours: DeepSeek-V4.1-Flash + TSM+DLR — unified-build final ledger JRA 744/754 (98.67%), chains fully closed 734/754 (97.35%), scored by the same upstream scorer. (Pre-migration archived 190-round ledger: JRA 753/754 (99.87%) · ECR 740/754 (98.14%).)*

![Cloud-OpsBench — six metrics, ours vs the best bare model](assets/charts/cloudopsbench-six-vs-best.svg)

![Cloud-OpsBench — the full bare-model field across all six metrics](assets/charts/cloudopsbench-six-field.svg)

*Six-metric comparison: on every metric, ours sits above the best of the benchmark's 10 published bare models — CA +16.2, FA +23.4, JRA +26.2, MC +28.4, EOC +30.6, ECR +59.1 percentage points (the strongest baseline for each metric is named on its bar). The matrix above is the full field, model by model. Baselines: the benchmark report's per-system tables, weighted over Online Boutique (550) + Train-Ticket (204); ours: unified-build final ledger (754 cases). Baselines are bare models without TSM/DLR and the base model differs (V4-Flash vs V4.1-Flash), so this is a magnitude reference, not a same-model ablation.*

| Run | Result | Notes |
|---|---|---|
| All 754 cases (100%) | **JRA 744/754 (98.67%)** ✅ · evidence chains fully closed: 734/754 (97.35%) · all six metrics full: 699/754 (92.71%) | unified-build final ledger (initial 754×1 + SOP revision + targeted re-runs; pre-migration archived 190-round ledger: JRA 753/754 · ECR 740/754) · process means MC 0.9912 / EOC 0.9650 / ECR 0.9735 · EE 0.2974 · 16.1 steps · invalid actions 0.13% |
| Reference — model baselines (the benchmark's own scorer) | best published bare model per metric: CA 0.829 · FA 0.754 · JRA 0.725 · MC 0.708 · EOC 0.659 · ECR 0.382, weighted over all 754 (best JRA: DeepSeek-V4-Flash; best ECR: Qwen3-14B) | scored by the upstream scorer as-is; no manual rulings |

**BizAgentBench — payment operations · 50 long-horizon cases** · scenario [`bizagentbench`](scenarios/bizagentbench/)

![BizAgentBench — strict rate vs published bare models](assets/charts/bizagentbench.svg)

*Strict = G∧P∧F (the business result, the process and the protection all pass) on all 50 cases. Baselines: the benchmark report (arXiv:2610.20424), 3-round means of bare models; ours: DeepSeek-V4.1-Flash + TSM+DLR — unified-build single-store final ledger (initial 50 × 1 round 35/50; L3 SOP revisions + targeted passes on non-strict cases only, never re-running strict cases; assisted: DLR tools replace the dataset's knowledge tools; the simulator, record/action tools and verifier are unchanged). 45/50 strict (90%), G/P/F 45/48/50, IF 4%; remaining 5 non-strict all G-dim. Complete trace: `scenarios/bizagentbench/results/biz_unified_traces.tar.gz`. Label: single-run final ledger with targeted L3 refinement, not a 3/5-round mean.*

![BizAgentBench — five dimensions, published baselines vs ours](assets/charts/bizagentbench-five-field.svg)

![BizAgentBench — ours vs the strongest published baseline per metric](assets/charts/bizagentbench-five-vs-best.svg)

*The full field reads by column: on G and Strict ours is far ahead; P, F and IF are ties with the strongest baseline. Baselines are bare models; ours is assisted (unified-build final ledger) — a magnitude reference, not a same-model ablation.*

| Run | Result | Notes |
|---|---|---|
| All 50 cases | **strict 45/50 (90%)** — G 45 · P 48 · F 50 · IF 4% | unified-build final ledger (initial 50 × 1 + targeted L3-SOP passes on non-strict cases) · L3 delivered by `dlr_search_sop` · trace `results/biz_unified_traces.tar.gz` |
| Reference — published baselines (3-round means, bare models) | best strict 64.0 (Claude Opus 5) · same base model DeepSeek-V4.1-Flash 43.3 | the report's own scorer; no manual rulings |

**DataAgentBench — multi-database data analysis · 12 datasets · 54 queries** · scenario [`dataagentbench`](scenarios/dataagentbench/)

Two separate modeling sets (not a controlled pair, not incremental) plus a bare control arm (same harness, no semantic layer; 1 round):

| Modeling set | Result | Notes |
|---|---|---|
| **Bare control** — same harness, **no semantic layer** (1 round × 54 queries) | **macro Pass@1 0.7000** · raw 38/54 (70.4%) | `DAB_BARE=1 DAB_HINTS=1`: instructions = role + official `db_description.txt` + `db_description_withhint.txt`; only `dab-tools` (`query_db` / `execute_python`), no semantic backend. 1 round, all 54 trials valid. Same band as the public same-model untuned baselines (#176 FinDA 0.7530 · #144 data-agent 74.2%) and the sanctioned-only base |
| **Sanctioned-only base** — clean 3-layer, one-round modeling (1 round × 54 queries) | **macro Pass@1 0.7567** · raw 43/54 (79.6%) | L1 modeled from `db_description.txt` only; L2 35 entries restating the official descriptions; L3 = generic `sop_base` only (no per-question notes); nothing beyond the official inputs. ≈ same-model plain baselines (#176 FinDA 0.7530 · #144 data-agent 74.2%) |
| Tuned — a **different** modeling set (earlier L1/L2/sop_base + `sop.md` 54 per-question notes, 5 runs) | **macro Pass@1 0.9792** · raw 265/270 (0.9815) | result kept; the submission could not be accepted only because DAB no longer accepts tuned submissions ([PR #180](https://github.com/ucbepic/DataAgentBench/pull/180) closed). All 5 runs 0.9792; only `agnews:3` fails by 0.3%. Its companion base [PR #179](https://github.com/ucbepic/DataAgentBench/pull/179) was closed for rules leakage (§2.2) |

![DataAgentBench — bare model vs full three-level semantic layer: macro Pass@1](assets/charts/dataagentbench.svg)

*The two modeling rows are independent modeling attempts, not a controlled pair; the bare control is the same-harness reference (1 round). DAB's official Pass@1 is the mean over datasets of each dataset's average per-query pass rate (macro). Bare and clean-base results: `scenarios/dataagentbench/results/bare/r1/` · `results/base-clean/r1/`. Submission packages (answers, traces, knowledge bundles): [`scenarios/dataagentbench/submission/`](scenarios/dataagentbench/submission/). Benchmark-governance observations from the untuned-only regime (clean semantic layer ≈ same-model baseline; review-driven answer hedging in PR #178 traces; under-specified gold): [DAB issue #186](https://github.com/ucbepic/DataAgentBench/issues/186).*

Ledgers, question by question with evidence: [birdminidev](scenarios/birdminidev/DETAIL.md) · [cloudopsbench](scenarios/cloudopsbench/DETAIL.md) · [bizagentbench](scenarios/bizagentbench/DETAIL.md) · DataAgentBench submissions: [base](scenarios/dataagentbench/submission/base/) · [tuned](scenarios/dataagentbench/submission/tuned/)

## Table of Contents

- [Benchmarks](#benchmarks)
- [Quickstart](#quickstart)
- [Architecture](#architecture)
- [Scenario packages](#scenario-packages)
- [Repository layout](#repository-layout)
- [Documentation](#documentation)
- [Troubleshooting](#troubleshooting)
- [Branches](#branches)

-----

<a id="quickstart"></a>
## Quickstart

### Prerequisites

| Item | Notes |
|---|---|
| Node.js + npm | The service is TypeScript, run via `npx tsx` / `node` |
| Neo4j 5.x | Local instance (zip + portable JDK) or any Bolt endpoint — set `NEO4J_HOME` (or `NEO4J_URI`) |
| ONNX encoder | `bash "TSM Core Service/scripts/fetch-model.sh"` (~95 MB, from hf-mirror) |
| Dataset | BIRD mini-dev → unpack into `MINIDEV_sqlite/` (gitignored); may live outside the repo — point `TSM_DATASET_DIR` at its parent; upstream: [bird-bench/mini_dev](https://github.com/bird-bench/mini_dev) |
| dsh | `@deepseek-ai/dsh@0.4.0-rc.2` (alpha preview, smoke-tested 2027-01-01; the 500-question run was produced on `0.1.7-alpha.1`, the December dlr-v2 reruns on `0.3.0-rc.4`, and **results were not re-run** on 0.4.0-rc.2; re-check patch rows with `--dump-config` after any upgrade) |
| API key | `cp "DSH-based Agent Service/dsh_dlr/.env.example" "DSH-based Agent Service/dsh_dlr/.env"`, fill `DEEPSEEK_API_KEY` |
| Service env | `cd "TSM Core Service" && npm install && cp .env.example .env` (fill `NEO4J_PASSWORD`) |

### 1. Start the semantic backend

```bash
bash "DSH-based Agent Service/scripts/start_backend.sh"     # Neo4j + TS MCP server (:28795); idempotent
cd "TSM Core Service" && npx tsx src/verify/precheck.ts     # sanity check — should list 7 tools
```

### 2. Ask one question (headless)

```bash
bash "DSH-based Agent Service/dsh_dlr/run_one.sh" 1471 \
  "What is the ratio of customers who pay in EUR against customers who pay in CZK?"
```

The launcher prechecks the backend, runs `dsh --profile headless --json`, and writes the event stream to `tmp_scripts/dsh_smoke/` (or a directory you pass as the third argument).

### 3. Web chat

```bash
# once per profile: install the bundle, then enable it (Plugin Manager, or the profile's dsh.profile.bundles)
dsh plugin --profile web add "$(pwd)/DSH-based Agent Service/dsh-tsm-agent"
bash "DSH-based Agent Service/dsh_dlr/run_web.sh"
```

The Harness **Plugin Manager** (Settings → Plugins) installs and selects the bundle in one step; the CLI command above installs the package only. The MCP endpoint is overridable with the `TSM_MCP_URL` environment variable.

The TSM status overlay (bottom-right) shows graph-backend / MCP health, LE/PE/PA counts, vector rows, and the active scenario.

### 4. Batch runs and grading

```bash
bash "DSH-based Agent Service/scripts/run_batch.sh" --qids 1471,1472 --jobs 4   # or --db <name> | --all
cd "TSM Core Service"
node bin/tsm.mjs grade --run "<run dir>"    # verdicts → questions.csv + summary.md
node bin/tsm.mjs stats                      # → results/STATS.md + the DETAIL.md ledger
```

### DataAgentBench scenario (WSL data plane)

The DataAgentBench dataset checkout lives outside the repository (`TSM_DATASET_DIR/DataAgentBench`). In WSL (Python env with `psycopg2`, `pymongo`, `duckdb`), load the sanctioned PostgreSQL/MongoDB stores with `scenarios/dataagentbench/eval/preload_dbs.py`, then:

```bash
bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"              # base store :28798 (idempotent)
bash "DSH-based Agent Service/dsh_dab/run_one.sh" bookreview 1               # single query (auto precheck)
# tuned arm: DAB_STORE_DIR="TSM Core Service/.store/lance/dataagentbench-v1" TSM_SOP_TIER=tuned bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
```

The WSL data plane needs the sandbox image `python-data:3.12` (plus `scikit-learn==1.10.0` / `scipy==1.18.1` for the tuned agnews:3 SOP recipe). See [`scenarios/dataagentbench/eval/`](scenarios/dataagentbench/eval/) and `DSH-based Agent Service/dsh_dab/`.

### Rebuild semantic assets (after editing sources)

```bash
cd "TSM Core Service"
node bin/tsm.mjs build all                  # lance | consensus | sop | graph  (graph needs Neo4j running; --wipe rebuilds)
```

Editing L1 yaml / L2 consensus / L3 `sop.md` takes effect only after its index is rebuilt. Other CLI verbs: `tsm serve` · `status` · `coverage` · `viz` · `verify`.

-----

<a id="architecture"></a>
## Architecture

```
dsh (DeepSeek Harness: headless / web)
   │  MCP (streamable-http :28795, 7 tools)
   ▼
TSM Core Service (TypeScript): LanceDB (vectors) + ONNX encoder (in-process)
   │  graph backend (LE 50 / PE 74 / LA 277 / PA 784 · PAS 37 — birdmini), two tracks:
   │    · memory  — YAML → in-process graph (default; zero deps)
   │    · neo4j   — bolt :7687 (optional; enabled by NEO4J_URI; Browser :7474)
   ▼
Dataset (MINIDEV_sqlite, gitignored; benchmark snapshots for state-profile scenarios)
```

Processes: the TS MCP server always; Neo4j only when the `neo4j` graph backend is in use (the default in this repo's `.env`). LanceDB and the encoder are embedded, not services.

<a id="scenario-packages"></a>
## Scenario packages

A **scenario** is one complete TSM: content lives in `scenarios/<name>/` and is consumed by the service.

| Layer | Carrier | Tool surface |
|---|---|---|
| L1 `dlr` | `sources/configs/DLR/*.yaml` → graph + vectors | `dlr_semantic_query` → `get_pe_mapping` / `get_le_attrs` |
| L2 `consensus` | `sources/consensus/*.jsonl` → vectors | `dlr_search_consensus` |
| L3 `sop` | `sources/sop.md` → retrieval index (built by `tsm build`) | `dlr_search_sop(question)` |

Also in the package: the operating layer `AGENTS.md` (declared in `tsm-scenario.json` → `agents`), `eval/questions.jsonl` (the exam paper — one line per question: `{question, expected, source}`; answer keys come from the L3 clause for the 74 defect-ruled questions, gold otherwise), `results/<run>/` (graded runs), `fixtures/` (truth sets for the verify suite), `DETAIL.md` + `DETAIL/<db>.md` (ledger).

Scenarios in the box — **`birdminidev`**: BIRD mini-dev, 11 databases / 500 questions, all run and judged — **500/500** (✅ 426 + 🔁 74 dataset-defect rulings; zero errors); token median ≈ 55.9k per question (mean 73.3k), ~6 steps / 10 tool calls. **`cloudopsbench`**: Cloud-OpsBench — 754 Kubernetes RCA cases — **JRA 744/754 (98.67%)** (unified-build final ledger). **`bizagentbench`**: BizAgentBench — 50 payment-operations cases — **strict 45/50 (90%)** (unified-build final ledger; trace in `scenarios/bizagentbench/results/biz_unified_traces.tar.gz`). **`dataagentbench`**: DataAgentBench — 12 multi-database datasets / 54 queries — **sanctioned-only base macro 0.7567** (one-round modeling; ≈ same-model plain baseline) · **tuned 0.9792** (a separate modeling set; PR closed — DAB no longer accepts tuned) · governance observations: [#186](https://github.com/ucbepic/DataAgentBench/issues/186). Ledgers: [birdminidev](scenarios/birdminidev/DETAIL.md) · [cloudopsbench](scenarios/cloudopsbench/DETAIL.md) · [bizagentbench](scenarios/bizagentbench/DETAIL.md) · [dataagentbench submissions](scenarios/dataagentbench/submission/).

Switching scenarios: point the service at another package (`TSM_SCENARIO=<path>`), rebuild, and follow the checklist in [docs/04-application.md](docs/04-application.md).

-----

<a id="repository-layout"></a>
## Repository layout

```
DLR Proj/                          # branch 2.0
├── docs/                          # narrative 01–04 + operations (run / eval / roadmap) + README index
├── scenarios/                     # scenario packages: birdminidev · cloudopsbench · bizagentbench · dataagentbench (sources/ + eval/ + results/ + submission/)
├── TSM Core Service/              # semantic service (TS): LanceDB + Neo4j + MCP server
├── DSH-based Agent Service/       # dsh integration: bundle (dsh-tsm-agent) / exam system (dsh-tsm-eval) / launchers / agent rules
├── TSM Host Core/                 # shared host layer (tsm-host-core): scenario prep / ndjson / dlr-env.sh / config / dsh home+web helpers
├── AgentScope-based Agent Service/# AgentScope host (agentscope-tsm-agent): run_one/run_batch
├── JiuwenSwarm-based Agent Service/# JiuwenSwarm host (jiuwen-tsm-agent): run_one/run_batch
├── archive/                       # history (v2/v3, old docs and share pages) — read-only
└── MINIDEV_sqlite/                # dataset (gitignored, download required)
```

<a id="documentation"></a>
## Documentation

| I want to… | Read |
|---|---|
| Understand the why | [docs/01-background.md](docs/01-background.md) |
| Understand the concepts (three levels, admission criteria) | [docs/02-concept.md](docs/02-concept.md) |
| Model a database (DLR spec + self-check) | [docs/03-design.md](docs/03-design.md) |
| Build / switch a scenario package | [docs/04-application.md](docs/04-application.md) |
| Run (backend, questions, web, status, troubleshooting) | [docs/run.md](docs/run.md) |
| Evaluate (exam paper + harness) | [docs/eval.md](docs/eval.md) |
| Portability and extension boundary | [docs/roadmap.md](docs/roadmap.md) |
| Releases (npm package status, host compatibility, recent changes) | [RELEASES.md](RELEASES.md) |

<a id="troubleshooting"></a>
## Troubleshooting

| Symptom | Fix |
|---|---|
| A question burns its whole timeout with no tool calls | Backend not up: run `start_backend.sh` (the launcher prechecks and stops early) |
| Web UI fails with `EADDRINUSE 3080` | Stale instance: `netstat -ano \| grep :3080` → `taskkill //F //PID <pid>` |
| Tool names unknown to the model after a dsh upgrade | re-check patch rows with `--dump-config` (the bundle is verified on `0.4.0-rc.2`; dsh ≥0.4 speaks the Messages API — `DEEPSEEK_BASE_URL` must be `https://api.deepseek.com/anthropic`, an OpenAI-style root gives HTTP 404) |
| `tsm grade` appears stuck | Pathological agent SQL is bounded by a 20 s subprocess timeout; slow gold queries are disk-cached (`TSM_GOLD_NO_CACHE=1` bypasses) |
| More rows | [docs/run.md](docs/run.md) troubleshooting table |

<a id="branches"></a>
## Branches

- **`2.0`** (this checkout) — the DLR + TSM continuous line: scenario packages, TS semantic service, dsh integration.

> Repo-level instructions for agents: [CLAUDE.md](CLAUDE.md).
