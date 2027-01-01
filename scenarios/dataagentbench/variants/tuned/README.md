# DAB tuned knowledge set (`variants/tuned`)

English | [中文](README.zh.md)

Snapshot of the **tuned** three-level knowledge set that produced the 5-round **53/54** result (macro Pass@1 **0.9792**, raw 265/270; only `agnews:3` fails, 5/5) — the DataAgentBench PR #180 submission bundle (closed: DAB no longer accepts tuned submissions; the result is kept as a record).

The files are byte-identical to `submission/tuned/knowledge_l1_l2_sop_base_sop/` (and `backup/sources-v2-submitted/`), laid out in the scenario shape so it can be pointed at directly:

- `tsm-scenario.json` — same manifest as the scenario root (`yamlDir` / `consensusDir` / `sop` / `sopBase` / `excludeTools` / `agents`)
- `sources/configs/DLR/*.yaml` — L1 modeling, 12 datasets (the earlier, pre-cleanup version)
- `sources/consensus/*.jsonl` — L2 domain consensus
- `sources/sop_base.md` — generic L3 base rulebook
- `sources/sop.md` — L3 per-question notes, 54 sections
- `AGENTS.md` — operating layer (identical to the scenario root's)

This is **not** the current `sources/` of the scenario: that one is the sanctioned-only **clean base** (one-round modeling, macro 0.7567). The tuned set is the earlier L1/L2/sop_base **plus** `sop.md`.

## Use

Build the tuned store (an existing build lives at `TSM Core Service/.store/lance/dataagentbench-v1`):

```bash
cd "TSM Core Service"
export TSM_SCENARIO="$PWD/../scenarios/dataagentbench/variants/tuned" TSM_MODEL_DIR="<bge-base-en-v1.5 snapshot>"
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildSop.ts
```

The DAB run scripts (`DSH-based Agent Service/dsh_dab/run_one.sh`, `scenarios/dataagentbench/eval/run_base_round.sh`) read `scenarios/dataagentbench/sources/` directly, so to run with this set swap it in:

```bash
cd scenarios/dataagentbench
mv sources sources.clean        # keep the clean base aside
cp -r variants/tuned/sources sources
```

Results: `results/tuned/r1` … `r5` (each 53/54).
