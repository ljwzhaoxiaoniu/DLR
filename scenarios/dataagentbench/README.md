# Scenario · Multi-database data analysis (external benchmark `DataAgentBench`) — using TSM + DLR

English | [中文](README.zh.md)

> **Position**: applies TSM (three-level semantic modeling) + DLR to an **external, multi-database data-analysis benchmark** — DataAgentBench (DAB): 12 datasets / 54 queries / 9 domains across 4 DBMSes (SQLite, DuckDB, PostgreSQL, MongoDB), 5 fresh trials per query, each query scored by its own upstream validator. It is the scenario that exercises **layered L3** (one generic class-level rulebook `sop_base.md` shared by every query + 54 exact-retrieval per-question notes `sop.md`) and the first with a **WSL/Docker data plane** (`dab-tools`: read-only `query_db` + sandboxed `execute_python`).
> **Spec and principles** (LE / PE / ARCS / PAS, modeling rules and self-check): [docs/03-design.md](../../docs/03-design.md);
> scenario-package conventions (directory layout, scenario-switch checklist): [docs/04-application.md](../../docs/04-application.md).

## 1. Dataset introduction (incl. scoring calibers)

### Native semantics: where the raw material lives

| Raw material | Location | Content |
|---|---|---|
| **The benchmark** | upstream [ucbepic/DataAgentBench](https://github.com/ucbepic/DataAgentBench) (UC Berkeley EPIC Data Lab × Hasura PromptQL; paper [arXiv:2603.20576](https://arxiv.org/abs/2603.20576)) | **benchmark revision `baaf30a76ac6466f816e4171368d84237bf0ec4a`**; checkout outside the repo (`DAB_DIR`, default `<TSM_DATASET_DIR>/DataAgentBench`) |
| **Scale** | 12 datasets · 54 queries · 9 domains | 4 DBMSes (SQLite, DuckDB, PostgreSQL, MongoDB); every query runs **5 fresh trials** (run IDs 0–4) → **270 trials** per arm |
| **Per-dataset raw material** | `query_<dataset>/` inside the checkout | `db_description.txt` / `db_description_withhint.txt` (hints), per query `query<q>/query.json` (question text) + `ground_truth.csv` + `validate.py` (the grader), `query_dataset/` (the sanctioned stores) |
| **Scoring** | each query's own upstream `validate.py`, `validate(llm_output)` verbatim | pass/fail per trial; **Pass@1** = per-dataset mean per-query pass rate, then **mean over the 12 datasets** (stratified macro); no LLM judge, no manual-overturn caliber |
| ⚠ **not shipped with the package** | the benchmark checkout and its stores live outside the repo | this package (`scenarios/dataagentbench/`) holds the three-level sources, the evaluation helpers and the submission packages; data is read live by the agent through `dab-tools` |

Query counts per dataset: agnews 4 · bookreview 3 · crmarenapro 13 · deps_dev_v1 2 · github_repos 4 · googlelocal 4 · music_brainz_20k 3 · pancancer_atlas 3 · patents 3 · stockindex 3 · stockmarket 5 · yelp 7 (= 54).

### Scoring mechanics to know before writing sections or re-running

- **Every trial counts**: the submitted JSON carries one record per `(dataset, query, run)` — 270 per arm; failures are included, with no trial selection or best-of-five;
- **Hints = Yes**: `db_description_withhint.txt` is not injected verbatim; hint-level facts are restated inside the static L1/L2 semantic layer (the DAB rubric counts a restated hint as hints used);
- **Tuned prompt is disclosed**: the tuned arm adds 54 per-question notes (`sop.md`); the base (untuned) arm has only the generic `sop_base.md` rulebook. The two arms are a **controlled pair**: same model, harness, data plane, byte-identical L1/L2/sop_base;
- **Answer channel**: only `return_answer` counts — an answer written in prose without the tool call is scored as a failure.

## 2. Modeling approach (raw material → three levels)

### L1 = the data-source level (`dlr`, `sources/configs/DLR/*.yaml`, 12 files — one per dataset)

**57 logical entities · 61 physical entities · 70 PAS relations**, in the unified `dlr-v2` template:

- **LE** = the dataset's business objects (articles, authors, metadata records; accounts, opportunities, quotes, cases…); **PE** = a physical table / collection (ARCS anchor `A` = key + cardinality, `R` = optional row-level unwind, `S` = semantic notes, `C` = public attribute view);
- **Public attributes only**: `get_pe_mapping` returns the modeled columns; database / table / column names are reachable only through the PE anchor;
- **Hint-level facts restated**: the hint descriptions (`db_description_withhint.txt`) live inside L1/L2 descriptions (e.g. "category is implicit in title/description", "`article_id` may repeat across documents");
- **Zero instance values**: schema-level facts and observed format profiles only — no answer values, row sets, or query ids.

### L2 = domain consensus (`consensus`, `sources/consensus/*.jsonl`, 12 files, 45 entries)

Cross-table, non-workflow facts: terminology, join keys, storage formats, implicit categories, plural/singular conventions (`kid`, `knowledge`, `source_qids`). Split per dataset: agnews 1 · bookreview 1 · crmarenapro 7 · deps_dev_v1 6 · github_repos 4 · googlelocal 2 · music_brainz_20k 2 · pancancer_atlas 5 · patents 5 · stockindex 4 · stockmarket 4 · yelp 4. Restates sanctioned hint / schema facts; never a per-query answer.

### L3 = the playbook (layered: `sop_base` + `sop`)

- **L3-base** (`sources/sop_base.md`, 12 classes): one generic, class-level rulebook shared by every query — no dataset names, query ids, values, keys, thresholds or answer shapes. The 12 classes: ranking / top-N / ties · numeric precision · time-window aggregation · semantic classification without a category column · cross-store join & dedupe · JSON / nested / array data · relationship / citation traversal · entity resolution / identifiers · fraction / ratio · output contract, intake & closing · smoothing / time-series (EMA, moving average) · binding domain rules and set completeness. In the base arm it is returned as `match=base`; in the tuned arm it is attached to every response as `base` (an exact section wins on conflict).
- **L3 per-question** (`sources/sop.md`, 54 sections — one per query): the section title is the question text **verbatim** (whitespace-normalized; the crmarenapro headings include the appended policy / date / entity context); the body is a per-question methodology note (Reading the question / Data location / Pipeline / Common pitfalls / Output contract) with no answer values. Delivered by exact retrieval: `dlr_search_sop(question)` returns `match: exact` only when the normalized question equals the section title (or is a **unique** boundary-aligned prefix/suffix extension of it, tolerating the first paragraph or the appended context); `similar` / `none` = no per-question L3 for this query.
- **Admission** stays on demand (three tiers: dataset defect / wrong without the section / >15W without the section): a note is written only where a measured trap exists, and is scoped to that question.

### Tool surface

Two local MCP servers, one fixed combination:

- **`semantic-core`** — the TSM `dlr-v2` service for this scenario package (port `:28798`), **7 tools**: `dlr_semantic_query` (L1 recall), `dlr_search_consensus` (L2), `dlr_search_sop` (L3), `get_pe_mapping` (PE anchor → database / table / columns / joins / read hints; the mandatory second hop), `get_pas_relation` (LE→LE relation / join key), `get_le_attrs`, `get_full_data_info`. `execute_sql` is disabled for this scenario.
- **`dab-tools`** — the upstream DataAgent data plane (WSL Python MCP server, `eval/dab_mcp_server.py`): `query_db` (read-only SQL on SQLite / DuckDB / PostgreSQL, JSON find on MongoDB; single read-only SELECT/WITH, explicit columns, no schema introspection, no writes, no table functions, only L1-modeled PE tables), `execute_python` (pandas / pyarrow in an isolated Docker container `python-data:3.12`, `--network none`, AST guard banning database drivers / subprocess / network modules; `__RESULT__:` JSON output contract), `return_answer` (the only submission channel). `list_db` is disabled — the agent resolves every table and column through `get_pe_mapping`.

## 3. Application results

> 5 rounds × 54 queries = 270 trials per arm (r1–r5 mapped to run 0–4); scored by each query's upstream `validate.py`; Pass@1 = stratified mean over the 12 datasets. All 270 trials per arm are reported, with no selection.

| Run | Result | Notes |
|---|---|---|
| Untuned (base + hints) | **macro Pass@1 0.8052** · raw 224/270 (0.8296) | static L1/L2 semantic layer + generic `sop_base`; no per-question notes; per-round macro 0.7044–0.8450 |
| Tuned (untuned + `sop.md`) | **macro Pass@1 0.9792** · raw 265/270 (0.9815) | untuned + 54 per-question L3 notes; all 5 rounds 0.9792; only `agnews:3` fails (5/5, 0.3% numerical diff: 335.636 vs gold 336.636) |

Per-dataset Pass@1 (5-run pooled):

| Dataset | Queries | Untuned | Tuned |
|---|---:|---:|---:|
| agnews | 4 | 11/20 (0.5500) | 15/20 (0.7500) |
| bookreview | 3 | 15/15 (1.0000) | 15/15 (1.0000) |
| crmarenapro | 13 | 55/65 (0.8462) | 65/65 (1.0000) |
| deps_dev_v1 | 2 | 5/10 (0.5000) | 10/10 (1.0000) |
| github_repos | 4 | 14/20 (0.7000) | 20/20 (1.0000) |
| googlelocal | 4 | 20/20 (1.0000) | 20/20 (1.0000) |
| music_brainz_20k | 3 | 12/15 (0.8000) | 15/15 (1.0000) |
| pancancer_atlas | 3 | 10/15 (0.6667) | 15/15 (1.0000) |
| patents | 3 | 12/15 (0.8000) | 15/15 (1.0000) |
| stockindex | 3 | 15/15 (1.0000) | 15/15 (1.0000) |
| stockmarket | 5 | 20/25 (0.8000) | 25/25 (1.0000) |
| yelp | 7 | 35/35 (1.0000) | 35/35 (1.0000) |
| **Macro (stratified)** | **54** | **0.8052** | **0.9792** |

- The controlled pair changes only `sop.md` (+ sandbox `scikit-learn==1.10.0` / `scipy==1.18.1` for the `agnews:3` tuned recipe): untuned 0.8052 → tuned 0.9792;
- Leaderboard submissions (under review; agent "TSM (DLR) Core + DSH", team `DLR Proj`): untuned [PR #179](https://github.com/ucbepic/DataAgentBench/pull/179) · tuned [PR #180](https://github.com/ucbepic/DataAgentBench/pull/180);
- Submission packages (answers JSON, traces, knowledge bundles, checksums): [`submission/base/`](submission/base/) · [`submission/tuned/`](submission/tuned/).

## 4. Workflow (how this benchmark is run)

### Prerequisites (outside this package)

1. **The benchmark checkout** — clone upstream `ucbepic/DataAgentBench` at revision `baaf30a76ac6466f816e4171368d84237bf0ec4a` outside the repo, default `<repo>/../Dataset/DataAgentBench` (`DAB_DIR` overrides); SQLite / DuckDB files are opened read-only in place;
2. **A WSL data plane** — WSL Ubuntu-22.04 with a Python environment (`dabench`) carrying `psycopg2`, `pymongo`, `duckdb`, `pyyaml`, `pandas`, `pyarrow`, plus local PostgreSQL and MongoDB services. Load the sanctioned PostgreSQL / MongoDB stores once (idempotent):

```bash
# inside WSL (dabench python)
python scenarios/dataagentbench/eval/preload_dbs.py --dab-dir /mnt/d/.../DataAgentBench   # --dataset all|bookreview,yelp
```

3. **Docker sandbox image** `python-data:3.12` (the tuned arm also needs `scikit-learn==1.10.0` + `scipy==1.18.1` in the image);
4. **Embedding model snapshot** — a `BAAI/bge-base-en-v1.5` ONNX snapshot in the HF cache (`TSM_MODEL_DIR` overrides).

### Build the semantic stores (two arms)

```bash
cd "TSM Core Service"
export TSM_SCENARIO="$PWD/../scenarios/dataagentbench" TSM_MODEL_DIR="<bge-base-en-v1.5 snapshot>"
# base store: entities + consensus + sop_base (no per-question sop table) → .store/lance/dataagentbench-base-v1
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildSop.ts --base-only
# tuned store: entities + consensus + sop_base + sop (54 sections) → .store/lance/dataagentbench-v1
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildSop.ts
```

Arm/store pairing is enforced: the base store must have no `sop` table (built with `buildSop.ts --base-only`), the tuned store must have one; `start_backend.sh` refuses a mismatched store or tier, and a backend already running with a different tier/store fails preflight. In installed mode the scenario is resolved by package name: `TSM_SCENARIO=tsm-scenario-dataagentbench`.

### Run and score

```bash
bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"              # base store, tier=base, :28798 (idempotent)
bash "DSH-based Agent Service/dsh_dab/run_one.sh" bookreview 1               # one query (auto precheck) → results/<dir>/
bash scenarios/dataagentbench/eval/run_base_round.sh --round 0 --jobs 3      # base arm: one whole round (round-robin across datasets)
# tuned arm: TSM_SOP_TIER=tuned selects the default tuned store (dataagentbench-v1; DAB_STORE_DIR overrides)
TSM_SOP_TIER=tuned bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
DAB_TIER=tuned bash scenarios/dataagentbench/eval/run_base_round.sh --round 0 --jobs 3
```

`run_one.sh` runs one headless `dsh` session under `DSH-based Agent Service/dsh_dab/dsh.patch.yml` (AGENTS.md as the instruction file; `dab-tools` over stdio in WSL; `semantic-core` over streamable HTTP), then scores the submitted answer with the query's own upstream `validate.py` (`eval/score.py` → `score.json`). `run_base_round.sh` launches a round at concurrency 3, round-robin across datasets / DBMSes, resumable (queries that already have `score.json` are skipped).

Fail-fast and a single source of truth for the arm: `run_one.sh` reads the backend `/status` for the actual scenario/tier/store and records it in `manifest.json` (`sop_mode`, `backend`); if `TSM_SOP_TIER` is set in the environment and differs from the backend, it fails instead of mislabelling the run. Preflight asserts the dlr-v2 7-tool surface (including `get_pas_relation`), scenario `dataagentbench`, the tier, and that the headless profile carries the `dsh-tsm-agent` bundle. `run_base_round.sh` fails fast on a missing `DAB_DIR` / unknown dataset / zero tasks / failed preflight; `--dry-run` prints the task list without dispatching.

Aggregation from raw run directories (no re-run): `eval/summarize.mjs` provides `summary` (N-round pass@k), `compare-arms` and `compare-runs`. For example `node scenarios/dataagentbench/eval/summarize.mjs summary --arm base --rounds r1-r5` (and `--arm tuned`) reproduces the tables above from `results/<arm>/r1..r5`; `compare-arms --rounds r1-r5` prints the base→tuned delta and flips; `compare-runs --a <dir> --b <dir>` diffs two round sets and lists regressions. Rounds `r1`–`r5` are the five submitted trials; the local `r0` is an early round outside them.

The agent-side assembly lives in the repo at `DSH-based Agent Service/dsh_dab/` (not shipped with this package).

## 5. Measured results

> Same source as §3 (5 rounds per arm; 270 trials per arm).

| Metric | Untuned | Tuned |
|---|---:|---:|
| macro Pass@1 (stratified) | 0.8052 | 0.9792 |
| raw pass rate | 224/270 (0.8296) | 265/270 (0.9815) |
| per-round macro range | 0.7044–0.8450 | 0.9792 (all 5 rounds) |
| failing trials | 46 | 5 (all `agnews:3`) |

- Trial runtime: average trial ≈ 132 s (5 full passes at concurrency 3; 30-minute per-trial timeout);
- Runtime interruptions (disclosed; no answer-quality retries): base r3 was resumed after 37/54 trials after clearing stale locks; tuned r3 was paused after 38 completed trials to add `scikit-learn` / `scipy` to the sandbox image and resumed for the remaining 16; completed trials were kept.

## 6. Directory map

```
scenarios/dataagentbench/
├── tsm-scenario.json          # scenario manifest (yamlDir / consensusDir / sop / sopBase / excludeTools)
├── README.md · README.zh.md   # ← this scenario's docs (EN primary + 中文对照)
├── README.i18n.yaml           # bilingual pair hash registry
├── AGENTS.md                  # agent operating layer (tool surface / ordering / discipline)
├── sources/
│   ├── configs/DLR/           # L1 modeling sources (12 datasets, dlr-v2)
│   ├── consensus/             # L2 domain consensus (12 jsonl, 45 entries)
│   ├── sop_base.md            # L3-base generic class-level rulebook (12 classes)
│   └── sop.md                 # L3 per-question notes (54 sections; question text verbatim)
├── eval/                      # dab_mcp_server.py · preload_dbs.py · score.py · run_base_round.sh · summarize.mjs
├── submission/
│   ├── base/                  # untuned submission package (answers, traces, knowledge bundle, sums)
│   └── tuned/                 # tuned submission package (+ sop.md, notes, sums)
├── results/                   # run archives (base/r*, tuned/r*; local, gitignored)
├── backup/                    # working copies (pre-heading-fix sop, sources v1)
└── package.json               # npm packaging (tsm-scenario-dataagentbench)
```

## License

MIT.
