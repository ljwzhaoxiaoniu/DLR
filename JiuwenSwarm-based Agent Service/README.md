# JiuwenSwarm-based Agent Service

English | [中文](README.zh.md)

npm package: `jiuwen-tsm-agent@0.1.0` (depends on `tsm-host-core`; published on npm).

One of the three DLR hosts: runs scenario questions with **JiuwenSwarm (openjiuwen)** — operating layer `AGENTS.md` + three-level semantic knowledge (the TSM MCP tool surface) + data-plane tools — emitting dsh-shaped ndjson that `tsm grade` judges uniformly.
**No jiuwenswarm / openjiuwen source is modified**: only the config surface (`config.yaml` `mcp.servers` / `config/.env` / `profile/agent/workspace/AGENT.md`) plus the official entry points (`jiuwenswarm-init` / `jiuwenswarm-start` / `jiuwenswarm chat`).

## Work-home isolation (per scenario + per question)

- **Scenario base home**: `$JIUWEN_DATA_DIR` = `JiuwenSwarm-based Agent Service/.jiuwen-home/<scenario>/` (exported by `dlr-env.sh`). `jiuwenswarm-init` runs once here (no services started; kept clean). Switching scenarios = switching homes.
- **Per-question run home**: `<base>/runs/<stamp>_<key>[_slotN]/` — copied from the base (~3 MB, <1 s) and given this question's:
  - `profile/agent/workspace/AGENT.md` ← the scenario operating layer (bird = `dsh-tsm-agent/AGENTS.md`, DAB = `scenarios/dataagentbench/AGENTS.md`, COB = `dsh_cob/AGENTS.md` + the per-question answer contract) — openjiuwen's `context.agent` section re-reads it by mtime/size before every model call;
  - `config/config.yaml` `mcp.servers`: `_semantic-core_` (tool names `mcp__semantic-core__<tool>`, same as dsh) + `_dab-tools_` (DAB, stdio via `wsl.exe`) / `_cloudops-tools_` (COB, HTTP `:8000`);
  - `config/.env`: `API_BASE / API_KEY / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE`.
- Each question starts `jiuwenswarm-start app` on its **own port group** (scenario port group + `slot*1000`: agent_server / gateway / web / frontend / office_tls), runs `chat --jsonl`, then stops (`--slot N` picks the concurrency slot; `run_batch.sh` assigns slots per wave).

## Usage

```bash
# first time: the base home is auto-initialised inside run_one (or manually; a directory lock .init.lock makes concurrent first calls init once)
#   source "TSM Host Core/dlr-env.sh" birdminidev && JIUWENSWARM_DATA_DIR="$JIUWEN_DATA_DIR" \
#     "$JIUWEN_PY" -m jiuwenswarm.init_workspace

bash "JiuwenSwarm-based Agent Service/run_one.sh" birdminidev --qid 11 [--out <round_dir>] [--slot N]
bash "JiuwenSwarm-based Agent Service/run_one.sh" dataagentbench --dataset bookreview --qid 1 [--out <root>]
bash "JiuwenSwarm-based Agent Service/run_one.sh" cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]

bash "JiuwenSwarm-based Agent Service/run_batch.sh" birdminidev --qids 11,12 --jobs 4            # resume; --force reruns
bash "JiuwenSwarm-based Agent Service/run_batch.sh" dataagentbench --datasets bookreview --qids 1,2
bash "JiuwenSwarm-based Agent Service/run_batch.sh" cloudopsbench --cases "boutique/runtime/1"   # serial (single benchmark MCP port)
```

## Robustness

- **429 retry**: dsh / AgentScope back off inside their model client; jiuwenswarm's model client does not expose retry settings → the host retries the question: when stderr or a `chat.error` frame shows 429 / rate limit / quota, the whole question reruns, up to `DLR_LLM_MAX_RETRIES` (default 8) times, waiting `n × DLR_LLM_RETRY_DELAY` (default 15 s) after the n-th failure; frames of failed attempts are saved as `<key>_jiuwen.frames.tryN.jsonl` and the attempts are logged to `.err`.
- **Init lock**: the first `jiuwenswarm-init` of a base home takes a directory lock (`.init.lock`, atomic `mkdir`) so concurrent callers init exactly once; stale locks are reclaimed after 15 minutes and the lock is released on error paths too.
- **Resume**: a per-question state file is written at the end of each question (`raw/<qid>.state.json`, etc.; `done=true` = rc 0 and artifacts on disk); re-running `run_batch.sh` with the same `--out` skips finished questions, `--force` reruns; failed/interrupted questions are retried as usual.
- **Interpreter path**: `JIUWEN_PY` lives only in config (`TSM Host Core/config/dlr.env` / `dlr.local.env`), never hard-coded in code; the manifest `model` is `DLR_MODEL` for all three hosts.

## Artifacts and normalization

- Native log: `<run_dir>/<key>_jiuwen.frames.jsonl` (`jiuwenswarm chat --jsonl` gateway event frames)
- Normalization: `to_dsh_ndjson.py <frames.jsonl> <out.ndjson> [--native <events.jsonl>]` (run automatically at the end of run_one.py)
  → intermediate events `native/<key>_jiuwen.native.jsonl` → dsh-shaped `<key>_dlr.ndjson`
- Grading entry points are identical to dsh / AgentScope (see the table in `AgentScope-based Agent Service/README.md`)

## Frame semantics (verified against the installed package)

- `chat.reasoning` / `chat.delta`: streaming thinking / text deltas
- `chat.tool_call`: `tool_call` (`tool_name` + `tool_args`); `chat.tool_result`: `rendered_result` / `tool_result` (+ status)
- `chat.usage_metadata`: `metadata.usage_metadata.input_tokens/output_tokens/cache_read_tokens/cache_write_tokens`
  → dsh `usage` (`inputTokens` = prompt tokens not served from cache; `total` = input + cacheRead + cacheWrite + output)
- `chat.final`: the envelope is reused (`llm_call_start` / `output_phase` / `llm_call_end` / …); only frames whose `event_type` is empty or `chat.final` are the final answer (same rule as `jiuwenswarm.channels.cli.events.is_content_final`)
- `chat.error` → `.err` + non-zero rc

## Known differences from dsh / AgentScope (framework behaviour; no harness source changed)

- **Built-in tools**: JiuwenSwarm `--mode agent` ships a set of built-in tools (bash / file read-write / skills, etc.) that cannot be switched off via config (`modes.*` `tools` only apply to code/team; tool allow-lists are installed only when the request carries `agent_definition`, which the CLI does not pass through). The semantic tools themselves match dsh in name and count (8/7/3; with `progressive_tool_enabled: false` they are exposed directly instead of being folded into the `tool_search` / `tool_call` meta tools). `AGENTS.md` still states "this combination has no shell, file read/write…" — whether the model crosses that line is a compliance / framework-difference record item for E4 (no harness changes, no per-framework prompt tuning).
- **`config.yaml` `mcp.servers` is rewritten per question** (DAB's dab-tools `--run-config` path differs per question; COB's cloudops-tools port is fixed) — hence one run home per question (copied from the scenario base home) instead of one shared home.
