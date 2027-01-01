# TSM Host Core (`tsm-host-core`)

English | [中文](README.zh.md)

Shared package of the TSM / DLR multi-host layer: **scenario preparation + trace normalization + unified configuration**. The three host packages (`dsh-tsm-agent` / `agentscope-tsm-agent` / `jiuwen-tsm-agent`) only wire tools into their harness; everything else lives here:

- `dlr_py/scenario.py` — question parsing for the three scenarios (birdminidev / dataagentbench / cloudopsbench), operating-layer `AGENTS.md` resolution, run-directory layout (same as dsh), data-plane MCP connection descriptors, DAB `score.py` (WSL), COB benchmark MCP start/stop;
- `dlr_py/emit.py` — host-agnostic events → dsh `--json`-shaped ndjson (the only shape `tsm grade` reads);
- `dlr_py/state.py` — per-question state files (resume: `raw/<qid>.state.json`, etc.; one file per question, independent of the stamp; `done=true` = rc 0 and artifacts on disk; `run_batch.sh` skips finished questions, `--force` reruns);
- `dlr_py/common.py` — path / WSL path / port / subprocess helpers;
- `dlr-env.sh <scenario>` — exports the three hosts' native variables in one shot (dsh `DEEPSEEK_*` / AgentScope `AGENTSCOPE_*` / Jiuwen `API_* MODEL_*`) plus `TSM_MCP_URL` / `DLR_AGENTS_MD` / scenario-isolated `DSH_HOME` / `JIUWEN_DATA_DIR`, and defines `dlr_precheck` (repo: `TSM Core Service/bin/tsm.mjs`; installed: the `tsm` CLI);
- `config/dlr.env` — common layer (model / 429 backoff `DLR_LLM_MAX_RETRIES`·`DLR_LLM_RETRY_DELAY` / interpreter paths); `config/scenarios/<scenario>.env` — scenario layer (ports / store / tool surface / data plane / host patches). Interpreter and data-plane paths (`AGENTSCOPE_PY` / `JIUWEN_PY` / `COB_PY` / `DAB_PY_WSL` / `DAB_WSL_DISTRO`) are read from config only — never hard-coded in code;
- `dlr-dsh-home.sh` / `dlr-web.sh` — provision a scenario-scoped dsh work home and start a scenario-scoped dsh web.

## Configuration load order (existing environment variables are never overridden)

1. `$DLR_ROOT/TSM Core Service/.env` (machine paths; repo checkout only)
2. `$DLR_ROOT/DSH-based Agent Service/dsh_dlr/.env` (`DEEPSEEK_API_KEY`; repo checkout only)
3. `config/.env` (installed-mode local credentials) / `config/dlr.local.env` (local overrides, gitignored)
4. `config/dlr.env` (common layer)
5. `config/scenarios/<scenario>.env` (scenario layer)

## Scenarios and AGENTS.md

- Scenario directory: `scenarios/<scenario>` in the repo; in installed mode resolved by the scenario package `DLR_SCENARIO_PKG` (e.g. `tsm-scenario-birdmini`, via node resolution).
- Operating-layer `AGENTS.md` resolution order: explicit `DLR_AGENTS_MD` env > the scenario package's `tsm-scenario.json` `agents` field (default `AGENTS.md`) > the scenario env's `DLR_AGENTS_MD_FALLBACK` (a copy shipped with the host / repo).
- Host work homes are isolated per scenario: in the repo under `DSH-based Agent Service/.dsh-homes/<scenario>` / `JiuwenSwarm-based Agent Service/.jiuwen-home/<scenario>`; in installed mode under `$TSM_DATA_DIR/hosts/…` (default `~/.tsm/hosts`).

## Usage (in the repo)

```bash
source "TSM Host Core/dlr-env.sh" birdminidev
bash "AgentScope-based Agent Service/run_one.sh" birdminidev --qid 11
bash "JiuwenSwarm-based Agent Service/run_one.sh" birdminidev --qid 11
```
