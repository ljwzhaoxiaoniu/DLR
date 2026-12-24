# Backup: modeling sources v2 (as submitted in DataAgentBench PRs #179 / #180)

Snapshot created 2026-12-23 before the DAB-review leak cleanup (removing beyond-official-description/hint
rules, profile facts and question-tailored wording from L1 YAML, L2 consensus and sop_base.md).
This is the knowledge layer exactly as submitted to DataAgentBench:
PR #179 (base) = L1 + L2 + sop_base.md; PR #180 (tuned) = the same three + sop.md (54 per-question notes).

Contents:
- `configs/DLR/*.yaml` — L1 modeling YAML (12 files)
- `consensus/*.jsonl` — L2 domain consensus (12 files, 45 entries, with source_qids)
- `sop_base.md` — L3 base rulebook (12 sections)
- `sop.md` — L3 tuned per-question notes (54 sections; not modified by the cleanup)

This directory is not read by TSM (`tsm-scenario.json` points at `sources/...`); it is a read-only record.
