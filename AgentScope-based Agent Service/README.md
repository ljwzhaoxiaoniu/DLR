# AgentScope-based Agent Service

English | [中文](README.zh.md)

npm package: `agentscope-tsm-agent@0.1.0` (depends on `tsm-host-core`; published on npm).

One of the three DLR hosts: mounts a scenario's operating layer (`AGENTS.md`) + three-level semantic knowledge (the TSM MCP tool surface) + data-plane tools onto an **AgentScope 2.x** `Agent` to run questions, emitting dsh-shaped ndjson that `tsm grade` judges uniformly.
**No AgentScope source is modified** (public API only: `Agent` / `OpenAIChatModel` / `Toolkit` / `MCPClient` / `FunctionTool`).

## Usage

```bash
# single question (scenario = first argument; env exported once by TSM Host Core/dlr-env.sh)
bash "AgentScope-based Agent Service/run_one.sh" birdminidev --qid 11 [--out <round_dir>]
bash "AgentScope-based Agent Service/run_one.sh" dataagentbench --dataset bookreview --qid 1 [--out <root>]
bash "AgentScope-based Agent Service/run_one.sh" cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]

# batch (parallel; default out: tmp_scripts/agentscope_runs/...; resume: finished questions are skipped, --force reruns)
bash "AgentScope-based Agent Service/run_batch.sh" birdminidev --qids 11,12 --jobs 4
bash "AgentScope-based Agent Service/run_batch.sh" dataagentbench --datasets bookreview --qids 1,2
bash "AgentScope-based Agent Service/run_batch.sh" cloudopsbench --cases "boutique/runtime/1"   # serial
```

Prerequisite: the scenario's TSM semantic backend is running (bird `:28795` / DAB `:28798` / COB `:28796`).
All configuration comes from `TSM Host Core/dlr-env.sh <scenario>` (reads `TSM Core Service/.env` + `dsh_dlr/.env` + `TSM Host Core/config/dlr.env` + `TSM Host Core/config/scenarios/<scenario>.env`; the scenario `AGENTS.md` is resolved from the scenario package's `tsm-scenario.json` `agents` field).

## Artifacts (same layout as dsh → grading entry points work as-is)

| Scenario | Run directory | Grading |
|---|---|---|
| birdminidev | `<round>/raw/<stamp>_<qid>_dlr.ndjson` | `TSM_SCENARIO=scenarios/birdminidev node "TSM Core Service/bin/tsm.mjs" grade --run <round>` |
| dataagentbench | `<out>/<dataset>/query<qid>/<stamp>_<key>/` (`score.json`) | `node scenarios/dataagentbench/eval/summarize.mjs …` |
| cloudopsbench | `<round>/raw/<stamp>_<key>/{meta.yml, *_dlr.ndjson}` | `TSM_SCENARIO=scenarios/cloudopsbench node "TSM Core Service/bin/tsm.mjs" grade --run <round>` |

Also saved per question: `native/<stamp>_<qid>_agentscope.jsonl` (host intermediate events: session / step_start / thinking / tool_call / tool_result / step_end(usage) / final) + `manifest.json` (`model` always `DLR_MODEL`) + a per-question state file `raw/<qid>.state.json` (DAB: `<out>/<dataset>/query<qid>/<dataset>-q<qid>.state.json`; COB: `raw/<sys_dir>-<category>-<case>.state.json`), where `done=true` = rc 0 and artifacts on disk (DAB also needs `score.json`).
`normalize.py <native.jsonl> <out.ndjson>` re-normalizes offline (`TSM Host Core/dlr_py/emit.py`).

## Design notes

- **One question = one process = one Agent = one `AgentState` (a unique session_id) = one shard**: no shared session state; this host flushes every event to disk itself (not relying on AgentScope's in-memory per-shard log, so a timeout/crash still leaves a partial native log).
- **Tool names identical to dsh**: AgentScope MCPTool names natively as `mcp__{client.name}__{tool}` → `semantic-core` / `dab-tools` / `cloudops-tools` match dsh verbatim; the semantic surface is closed to the `DLR_TOOLS` allow-list via `enable_tools`.
- **permission = BYPASS** (`PermissionContext(mode=PermissionMode.BYPASS)`): unattended runs with no human confirmation (MCP tools ask by default).
- **skill tool**: when `DLR_SKILLS_DIR` exists, a `FunctionTool` provides `skill(name)` (reads `<skills>/<name>/SKILL.md`), matching dsh's `skill` tool semantics.
- **Injection**: `AGENTS.md` becomes `Agent(system_prompt=...)` (per-question instructions for COB); no runtime state is injected (`InjectionConfig(inject_runtime_state=False)`).
- **Data plane**: DAB `dab-tools` runs via `wsl.exe -d Ubuntu-22.04 -e <dabench python> dab_mcp_server.py --run-config …` (stdio, one process per question); COB `cloudops-tools` runs the benchmark diagnosis MCP (`:8000`, one process per question, started/stopped with the run).
- **429 backoff**: `OpenAIChatModel(max_retries=DLR_LLM_MAX_RETRIES, retry_delay=DLR_LLM_RETRY_DELAY)` (default 8 retries × 15 s; the quota window is 30 successes + 40 requests/min — retrying too tightly deadlocks itself).
- **Resume**: a per-question state file is written at the end of each question; re-running `run_batch.sh` with the same `--out` skips `done=true` questions, `--force` reruns; failed/interrupted questions (`done=false` or no state) are retried as usual. Concurrency uses an explicit PID queue (`wait <pid>`), not bash `wait -n` (MSYS/Git-Bash SIGCHLD is unreliable).
