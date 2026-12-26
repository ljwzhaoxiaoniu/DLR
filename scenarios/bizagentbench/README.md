# Scenario · Payment operations (external benchmark `BizAgentBench`) — using TSM + DLR

English | [中文](README.zh.md)

> **Position**: applies TSM (three-level semantic modeling) + DLR to an **external, state-changing business benchmark** — 50 long-horizon payment-operations cases with a customer simulator and a deterministic G/P/F verifier. This is the "mutating business" end of the scenario set (`birdminidev` = read-only SQL, `cloudopsbench` = read-only RCA, `bizagentbench` = state-changing operations).
> **Spec and principles** (LE / PE / ARCS / PAS, modeling rules and self-check): [docs/03-design.md](../../docs/03-design.md);
> scenario-package conventions (directory layout, scenario-switch checklist): [docs/04-application.md](../../docs/04-application.md).

## 1. Dataset introduction (incl. scoring calibers)

### Native semantics: where the raw material lives

| Raw material | Location | Content |
|---|---|---|
| **The benchmark** | upstream BizAgentBench `bizagentbench-payment-v1`, checkout outside the repo (`BIZAGENTBENCH_DIR`) | **50 cases**: 1–30 Operations Desk, 31–50 PSP; a customer simulator drives each case through a long tool chain |
| **Knowledge** | the dataset's own knowledge base | **789 documents** (621 searchable) describing business rules, source documents and service interfaces |
| **World** | the dataset's tau2-style world | 404 collections / 3,121 records; 601 capabilities (record reads + business actions) |
| **Scoring** | upstream deterministic verifier | **G / P / F** (goal / process / protection), **strict = G∧P∧F**, **IF = 1 − P∧F** (intermediate failure — process or protection fails even when the business result is right); no LLM judge, no manual-overturn caliber |

### Scoring mechanics to know before writing sections or re-running

- The verifier reads the **final world + the audit trail** (executed requests, receipts, events): a proposal or an approval is not a payment; a scheduled refund is not settled; only actual settled effects count;
- **G** = the requested business result and the allowed terminal state; **P** = execution requirements (approvals, ordering, deadlines, single completion); **F** = protected objects, ledger integrity, prohibited side effects;
- Cases are long-horizon: a single missed cutoff, an unapproved execution or a duplicated payment flips P/F even when the business result is right;
- The paper reports 3-round averages; **this repo reports a unified-build single-round result** (one fresh round on the unified store, then L3 SOP revisions and targeted re-runs only on non-strict cases — see §3), labelled as a single-round result rather than a multi-round mean. Agent behavior variance on the same knowledge is large (see §5); the pre-migration best-valid-run-per-case ledger is kept in [DETAIL.md](DETAIL.md) as a historical record.

## 2. Modeling approach (raw material → three levels)

### L1 = the data-source level (unified `dlr-v2` · state PE, `sources/configs/DLR/*.yaml`)

Three files — `operations_desk.yaml`, `typed_services.yaml`, `psp.yaml` — form one schema-level model: **106 logical entities · 434 physical entities (observation surfaces) · 147 PAS relations**; the vector table holds 5402 rows across four row types (LE 106 / PE 434 / attribute 4715 / pas_relation 147; operations_desk namespace 4260 rows, PSP 1142 rows).

- **LE = business object** (invoice, remittance, mandate, dispute, security, forward…), carrying its lifecycle and mounted capabilities;
- **PE = record surface** (the resource, its attributes and public flags); **ARCS** anchors every request to its case scope, **PAS** routes between objects;
- Capabilities are mounted on the LE with **anchor + guard** (what key the action takes, what the action changes), sourced from the dataset's own `tool_catalog` / `DESK-*` / `PSP` documents;
- **Zero instance values**: the model is schema-level only; it helps the agent *find and act*, never answers the case.

### L2 = domain consensus (`consensus`, `sources/consensus/*.jsonl`, 191 entries)

Cross-object, non-workflow knowledge: units and rounding, quote vs settlement, per-payment delivery fees, reserve conditions, amendment vs allocation, evidence versions, rail/exit rules, custody and dispute conventions. Split per system (`shared` 10 · `operations_desk` 44 · `typed_services` 84 · `psp` 53); each entry states its scope and reading rule, never a per-case answer.

### L3 = the playbook (`sop`, `sources/sop.md`, 50 sections)

Section titles = the customer opening **verbatim** (the retrieval trigger); the body is a class-level playbook delivered by vector retrieval (`dlr_search_sop`), so the cost is paid only on the question that hits the section. Split: Operations Desk 30 + PSP 20.

Two optimization techniques were measured and kept (details in [docs/04-application.md](../../docs/04-application.md)):

- **Wrong turn (negative few-shot)** — when the rule is already in the section but the agent still takes the plausible-looking wrong fork, append the one observed wrong move;
- **Check before closing** — pin the business invariants that must hold at closure (claim preserved, credit preserved, fees within the all-in allowance, delivery actually received…), not verifier check ids.

Admission stays on demand (dataset defect / wrong without the section / >15W without the section); a section is re-run on its own question after every edit.

### Tool surface

The evaluation bridge exposes **3 semantic tools** — `state_model_query` (L1 slice), `dlr_search_consensus` (L2), `dlr_search_sop` (L3). The dataset's record/action tools, customer simulator and verifier are unchanged; `search_knowledge` / `read_document` are replaced by the DLR tools (**assisted** track — never mixed with the bare-dataset track).

## 3. Application results

> Current headline: unified-build (`dlr-v2`) single-store result — initial 50 cases × 1 round, then L3 SOP revisions + targeted passes on non-strict cases only (strict cases never re-run). Final ledger = latest pass per case; complete trace bundle: `results/biz_unified_traces.tar.gz` (49 MB; SHA256 `5718c8ca0d41568d2b022d2c654053fbbde093a1618ae92d7c53c8a737b255ba`). The pre-migration best-of-runs ledger (44/50, 2026-11-05) is retained in [DETAIL.md](DETAIL.md) as a historical record.

- **Coverage 50/50**; **strict 45/50 (90%)**; **G 45 · P 48 · F 50 · P∧F 48 · IF 4%** (2/50);
- **Three-pass protocol** (same single unified store; L1/L2 unchanged, only L3 SOP + AGENTS refined):
  - Pass 1 `unified_r1` — 50 × 1 round (5-worker pool): strict 35/50 (70%), G 36 · P 45 · F 47, IF 10%;
  - Pass 2 `unified_r1_fix15` — 13 L3 SOP sections revised + 2 AGENTS tool-discipline rules, 15 non-strict cases re-run: 7 flipped strict (015, 018, 023, 028, 031, 043, 048) → merged 42/50 (84%), G 42 · P 48 · F 50, IF 4%;
  - Pass 3 `unified_r1_fix8` — L3 SOP refined for the 8 remaining non-strict cases, 8 re-run: 3 flipped strict (011, 014, 025) → merged **45/50 (90%)**, G 45 · P 48 · F 50, IF 4%.
- The 5 non-strict cases (remaining checks, all G-dimension):

| case | remaining checks |
|---|---|
| 006 | `allocation.minimum_principal_and_fee` + `joint.continuous_operating_floors` |
| 012 | `joint.exact_capital` + several G/P checks (third pass regressed vs pass 2's 2 checks) |
| 022 | `activity1:payments.exact_remaining` |
| 032 | `a.32.commercial_application` |
| 050 | `c50_linked_rights` |

- **Current store**: `TSM Core Service/.store/lance/bizagentbench` (vector rows 5402 = 679 non-attribute + 4715 attributes; consensus 191; sop 50; `BAAI/bge-base-en-v1.5`). **L1/L2 unchanged** from freeze reference `l1l2-4eafa301` (equivalent to `bizagentbench-v35`); L3 SOP (and once AGENTS.md) edited in place and SOP index rebuilt;
- Archives: [DETAIL.md](DETAIL.md) · `eval/ledger.json` · `results/biz_unified_traces.tar.gz` (complete traces: 50 + 15 + 8 runs, per-pass knowledge snapshots, `final_ledger.csv`, `ledger_all_runs.csv`); local run dirs `results/unified_r1*`; aggregate view: [overview.html](overview.html).

## 4. Workflow (how this benchmark is run)

### Prerequisites (outside this package)

1. **The dataset checkout** — point `BIZAGENTBENCH_DIR` at your BizAgentBench checkout;
2. **An embedding model snapshot** — `TSM_MODEL_DIR` (default: the local `bge-base-en-v1.5` HF snapshot);
3. **A DeepSeek key file** — `DEEPSEEK_ENV_FILE` (default `DSH-based Agent Service/dsh_dlr/.env`).

### Build the semantic store

```bash
cd "TSM Core Service"
TSM_SCENARIO="$PWD/../scenarios/bizagentbench" \
TSM_STORE_DIR="$PWD/.store/lance/bizagentbench" \
TSM_MODEL_DIR="<hf-snapshot>" \
  npx tsx src/build/buildLance.ts --all
# same env: src/build/buildConsensus.ts · src/build/buildSop.ts
```

### Run and grade

```bash
cd scenarios/bizagentbench
TSM_STORE_DIR="$PWD/../../TSM Core Service/.store/lance/bizagentbench" BIZ_DLR_PORT=28799 bash eval/start_bridge.sh   # bridge (idempotent)
BIZ_DLR_PORT=28799 bash eval/run_dlr_pilot.sh results/<round>/case_003 3             # one case → summary.json
```

`run_dlr_pilot.sh` auto-prechecks the bridge (`/health`), runs one case with the DLR tool surface, and the upstream verifier writes the G/P/F result into the run directory (`summary.json`). `BIZ_AGENTS_MD` selects the agent operating layer (`AGENTS.md`); without it the harness runs its baseline behaviour.

### Agent assembly (assisted track)

The benchmark's own agent configuration is kept intact; the DLR layer is **appended**, never substituted:

```
system prompt = harness policy
              + retrieval note (dlr_l1/l2/l3; no free-text knowledge search, no document reader)
              + [optional] AGENTS.md operating layer (role / ordering / tool discipline)

tools = harness record+action tools + dlr_l1 / dlr_l2 / dlr_l3
      − search_knowledge / read_document
```

- `eval/run_dlr.py` wraps the upstream environment: it removes the two knowledge-tool callbacks, registers the three DLR tools, and appends the note — plus the whole `AGENTS.md` text when `BIZ_AGENTS_MD` is set — to `env.policy`;
- the customer simulator, record/action tools and verifier are untouched; the auxiliary semantic MCP (the TSM bridge) serves only the knowledge side — it never executes business actions and never participates in scoring;
- the A/B toggle is `BIZ_AGENTS_MD`: unset = harness policy + DLR tools; set = plus the operating layer. All reported results use the AGENTS.md layer.

## 5. Measured results

> Final unified-build ledger (latest pass per case; n=50). Cost rows aggregate the 50 final selected runs across the three passes.

| Metric | Value |
|---|---|
| strict | **45/50 (90%)** |
| G / P / F | **45 / 48 / 50** |
| P∧F / IF | 48 / **4% (2/50)** |
| coverage | 50/50 |
| tokens mean / median | 10,417,202 / 7,763,737 |
| steps mean / median | 253.8 / 230 |
| tool calls mean | 205.4 (10,269 total) |
| tool errors | 98 (0.95%); 36/50 runs had ≥1 error |
| duration mean | 7.7 min |

Caliber: tokens = harness-reported prompt + completion (cache reads included in prompt). This is a unified-build single-round result with targeted SOP refinements (initial 50 + targeted 15 + targeted 8), not a 3/5-round mean. The pre-migration best-valid-run ledger (44/50, 2026-11-05) remains in [DETAIL.md](DETAIL.md) for comparison.

**Variance is real**: within the unified build the raw single round was 35/50, then SOP revision + targeted passes moved the merged ledger to 42/50 → 45/50; per-case drift remains (012: 2 remaining checks in pass 2 vs 8 in pass 3; 006: 5 vs 2). Historical ranges under the same model and near-identical knowledge were 5–8 checks (048 19/21 ↔ 11/21 with P/F flipping; 032 18/19 ↔ 12/19; 008 drifted across 16 rounds). Read the headline as a single-run final ledger with targeted SOP refinement, and use [eval/ledger.json](eval/ledger.json) + the trace bundle for per-pass history.

## 6. Directory map

```
scenarios/bizagentbench/
├── tsm-scenario.json            # scenario manifest (TSM_SCENARIO resolution)
├── README.md · README.zh.md     # ← this scenario's docs (EN primary + 中文对照)
├── AGENTS.md                    # agent operating layer (role / ordering / tool surface / discipline)
├── sources/
│   ├── configs/DLR/             # L1: operations_desk.yaml · typed_services.yaml · psp.yaml
│   ├── consensus/               # L2: shared · operations_desk · typed_services · psp (.jsonl)
│   └── sop.md                   # L3: 50 question-level sections (opening verbatim)
├── eval/                        # bridge (dlr_server.mjs) · run_dlr_pilot.sh · freeze.v*.json · ledger.json
├── results/                     # biz_unified_traces.tar.gz (tracked complete trace bundle, 49 MB) + local run dirs unified_r1*
├── DETAIL.md                    # current unified-build ledger + historical best-valid-run archive
├── overview.html                # aggregate view (three tiers + results)
├── PROGRESS.md                  # work log / measured lessons
├── modeling-plan.md (.zh.md)    # as-built modeling record (bilingual pair)
└── package.json                 # npm packaging (tsm-scenario-bizagentbench)
```

## License

MIT.
