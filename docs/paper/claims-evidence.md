# Claim → evidence ledger

Every number or factual claim in the manuscript points to a reproducible artifact. Status: `stable` = design doc, `verify` = re-check from source before citing, `label` = must be reported with its setting/limitation.

| # | Claim | Evidence (source of truth) | Status |
|---|---|---|---|
| C1 | TSM defines three semantic levels with admission criteria and layered ownership | `docs/02-concept.md` | stable |
| C2 | DLR models L1 as LE/PE with ARCS anchors and PAS routing; PE-as-view-contract | `docs/03-design.md` | stable |
| C3 | Runtime serves layers progressively through MCP tools (tool surface depends on scenario shape) | `TSM Core Service/README.md`, `src/mcp/server.ts` | verify |
| C4 | Scenario package contract: layers + eval + fixtures per scenario | `docs/04-application.md`, `scenarios/*/` | stable |
| C5 | birdminidev: official BIRD mini-dev score (final archived round) | `scenarios/birdminidev/DETAIL.md` + `results/` | verify exact round |
| C6 | cloudopsbench: JRA and ECR values (final archived round) | `scenarios/cloudopsbench/DETAIL.md` + `results/` | verify exact round; **label: L3-SOP-heavy** (COB gains mainly from SOP + AGENTS layer; L1/L2 contribution limited — not evidence of L1/L2 value) |
| C7 | bizagentbench (flagship evidence): semantic layer replaces document KB; best-of-round strict 44/50 (88%), G44/P48/F49, IF 4% | `scenarios/bizagentbench/DETAIL.md`, `notes/bizagentbench-flagship.zh.md` | label: per-case best, **pending clean 5-round trial** |
| C8 | dataagentbench (historical, tuned setting): base 0.8052 / tuned 0.9792 — rejected under DAB §2.2; report only as a labelled historical study | `scenarios/dataagentbench/submission/`, PR #179/#180 | label |
| C9 | dataagentbench (sanctioned-only clean 3-layer): 1 round macro 0.7567 (43/54); same-model plain baselines 0.7530 (#176), 74.2% (#144) | `scenarios/dataagentbench/results/base-clean/r1/`, `Dataset/DataAgentBench-PRs/untuned/pr-176` (if present) | verify; planned incremental: base + L3 SOP only for failing/unstable questions (label: tuned) |
| C10 | PR #178 trace analysis: 130/270 review concerns, 102 concern-pass, 105/237 passing multi-submit; PANCANCER q1 5/5 revised after review | `Dataset/DataAgentBench-PRs/untuned/pr-178/`, `ucbepic/DataAgentBench#186` | verify |
| C11 | Related-work issues: padding accepted by 103/104 validators; under-specified gold issues | `ucbepic/DataAgentBench#160`, `#107`, `#118`, `#119`, `#125`, `#45`, `#101` | verify |

## Reporting rules

- Never mix settings: sanctioned-only, tuned-per-question, and beyond-hint/leakage knowledge must be labelled separately.
- Prefer archived results with fixed store/commit; cite commit or run directory.
- Do not copy best-of-round numbers without stating the protocol and variance.
