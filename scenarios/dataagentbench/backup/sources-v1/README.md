# Backup: modeling sources v1 (pre-cleanup)

Snapshot created 2026-12-20 before the knowledge-layer cleanup (removing answer-memorizing /
query-specific / tool-workflow content from L1 YAML, L2 consensus, and sop_base.md).

Contents:
- `configs/DLR/*.yaml` — L1 modeling YAML (12 files)
- `consensus/*.jsonl` — L2 domain consensus (12 files, 51 entries)
- `sop_base.md` — L3 base rulebook

This directory is not read by TSM (`tsm-scenario.json` points at `sources/...`); it is a read-only record.
