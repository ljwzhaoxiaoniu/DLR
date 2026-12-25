# Claim → evidence ledger

Every number or factual claim in the manuscript points to a reproducible artifact. Status: `stable` = design doc, `verify` = re-check from source before citing, `label` = must be reported with its setting/limitation.

| # | Claim | Evidence (source of truth) | Status |
|---|---|---|---|
| C1 | TSM defines three semantic levels with admission criteria and layered ownership | `docs/02-concept.md` | stable |
| C2 | DLR models L1 as LE/PE with ARCS anchors and PAS routing; PE-as-view-contract; **one unified template `dlr-v2` with table PE (physical_table_id) and state PE (resource)** — all four scenario YAMLs migrated (2026-12-24; `dlr-state` = read alias, `dlr` v1 = legacy) | `docs/03-design.md`, `docs/paper/notes/unified-template-plan.zh.md` (implementation + progress table) | stable |
| C3 | Runtime serves layers progressively through MCP tools (tool surface by profile: table/mixed 8, state 3; v1 `dlr` 7; DAB trims `execute_sql`) | `TSM Core Service/README.md`, `src/mcp/server.ts`, `src/model/scenarioKind.ts` | verify |
| C5b | birdminidev migrated to unified `dlr-v2` table PE (2026-12-24): vector rows / graph batch v1 == v2; 500/500 LE top-5 recall identical; `get_pe_mapping` = PeAnchor + unwind `row_expansion`; 8 tools (adds `get_pas_relation`) | `docs/paper/notes/unified-template-plan.zh.md` §关键实测 | verify |
| C4 | Scenario package contract: layers + eval + fixtures per scenario | `docs/04-application.md`, `scenarios/*/` | stable |
| C5 | birdminidev (final archived round): **conflict adjudication without modifying assets** — question / evidence / database / gold conflict and all four stay original; three-level precedence (`disputes > L3 > L2 > source literal`), L3 question-level arbitration sections; gold agreement PASS 426/500 (85.2%; UNCERTAIN 15, FAIL 59) + **74 SOP-adjudicated flips (14.8%; dataset defects, 12-type typology; every flip pinned in its L3 section) = 500/500 adjudicated correct**, 0 wrong / 0 pending | `scenarios/birdminidev/DETAIL.md` (总账 / 缺陷类型学 / 逐题裁定), `sources/sop.md` | verify exact round; **no bare-model comparison by design** (gold-scored bare arm is ill-posed on defective gold) |
| C6 | cloudopsbench: JRA and ECR values (final archived round) | `scenarios/cloudopsbench/DETAIL.md` + `results/` | verify exact round; **label: L3-SOP-heavy** (COB gains mainly from SOP + AGENTS layer; L1/L2 contribution limited — not evidence of L1/L2 value) |
| C7 | bizagentbench (flagship evidence): semantic layer replaces document KB; best-of-round strict 44/50 (88%), G44/P48/F49, IF 4% | `scenarios/bizagentbench/DETAIL.md`, `notes/bizagentbench-flagship.zh.md` | label: per-case best, **pending clean 5-round trial** |
| C8 | dataagentbench (historical, tuned setting): base 0.8052 / tuned 0.9792 — rejected under DAB §2.2; report only as a labelled historical study | `scenarios/dataagentbench/submission/`, PR #179/#180 | label |
| C9 | dataagentbench (sanctioned-only clean 3-layer): 1 round macro 0.7567 (43/54); same-model plain baselines 0.7530 (#176), 74.2% (#144) | `scenarios/dataagentbench/results/base-clean/r1/`, `Dataset/DataAgentBench-PRs/untuned/pr-176` (if present) | verify; planned incremental: base + L3 SOP only for failing/unstable questions (label: tuned) |
| C9b | **dataagentbench controlled two-arm (2026-12-24)**: bare control (same model + same harness + dab-tools + official db_description/hints, NO semantic layer; 1 round × 54, all valid): macro **0.7000** (38/54) vs full three-level TSM (L1+L2+sop_base+54-section SOP; archived 5 rounds): **0.9792** (265/270) → **+0.2792** (+27.9 pp); note bare/clean-base are 1 round only, full is 5 rounds | `scenarios/dataagentbench/results/bare/r1/`, `results/tuned/r1–r5`, `results/base-clean/r1/`, `scenarios/dataagentbench/README.md` §3/§5, `assets/charts/dataagentbench.svg` | verify; label: bare control 1 round (control arm; variance among no/low-semantic arms 0.700–0.757 ≪ gap) |
| C10 | PR #178 trace analysis: 130/270 review concerns, 102 concern-pass, 105/237 passing multi-submit; PANCANCER q1 5/5 revised after review | `Dataset/DataAgentBench-PRs/untuned/pr-178/`, `ucbepic/DataAgentBench#186` | verify |
| C11 | Related-work issues: padding accepted by 103/104 validators; under-specified gold issues | `ucbepic/DataAgentBench#160`, `#107`, `#118`, `#119`, `#125`, `#45`, `#101` | verify |

## Reporting rules

- Never mix settings: sanctioned-only, tuned-per-question, and beyond-hint/leakage knowledge must be labelled separately.
- Prefer archived results with fixed store/commit; cite commit or run directory.
- Do not copy best-of-round numbers without stating the protocol and variance.
