# Releases

Release status of the TSM / DLR npm packages, host-harness compatibility, and recent changes.
Last updated: 2027-01-01. (中文对照：[RELEASES.zh.md](RELEASES.zh.md))

Status legend: **published** = on npm at that version · **local ahead** = the repo has changes
after the published version (next version pending) · **pack-ready** = never published.

Current release: **[v2.1.0](https://github.com/ljwzhaoxiaoniu/DLR/releases/tag/v2.1.0)** (2027-01-01) — GitHub Release notes are the v2.1.0 section under Recent changes.

## npm packages

| Package | Directory | npm | Local | Status | Notes / next version |
|---|---|---|---|---|---|
| `tsm-core-dlr` | `TSM Core Service/` | 1.1.4 | 1.1.4 | published · in sync | 1.1.4: `agentJudge` v2 — optional LLM arbitration for `PENDING`/`UNCERTAIN` rows → `agent_judge` / `judge_reason` columns (tiers CORRECT/WRONG/UNCERTAIN/OVERTURNED; SOP `Expected` as ANSWER KEY; full answer up to 30 000 chars; per-run cache; `TSM_AGENT_JUDGE_APPLY=1` writes back to `ruling`; `TSM_AGENT_JUDGE=0` / `--no-judge` opts out), install-mode default-scenario rule (`TSM_SCENARIO` required when the checkout ships no `scenarios/`) |
| `tsm-scenario-birdmini` | `scenarios/birdminidev/` | 1.0.7 | 1.0.7 | published · in sync | 1.0.7: scenario-owned `AGENTS.md` + `tsm-scenario.json` → `agents` field |
| `tsm-scenario-cloudopsbench` | `scenarios/cloudopsbench/` | 0.1.7 | 0.1.7 | published · in sync | 0.1.7: `AGENTS.md` + `agents` field, `eval/convert.mjs` ndjson-trace fallback + LF-only `meta.yml` parsing |
| `tsm-scenario-dataagentbench` | `scenarios/dataagentbench/` | 0.2.2 | 0.2.2 | published · in sync | 0.2.2: `agents` field + README |
| `tsm-scenario-bizagentbench` | `scenarios/bizagentbench/` | 0.1.2 | 0.1.2 | published · in sync | — |
| `dsh-tsm-agent` | `DSH-based Agent Service/dsh-tsm-agent/` | 0.2.8 | 0.2.8 | published · in sync | 0.2.8: docs only — README re-verified on dsh `0.4.0-rc.2` (bundle code unchanged) |
| `dsh-tsm-eval` | `DSH-based Agent Service/dsh-tsm-eval/` | 0.1.3 | 0.1.3 | published · in sync | — |
| `tsm-host-core` | `TSM Host Core/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 publish pending | 0.1.1: bilingual README (English primary `README.md` + `README.zh.md` + `README.i18n.yaml`); shared host layer: scenario preparation, dsh-shaped ndjson emit/normalize, per-question state + batch resume, 429 retry config, per-scenario `dlr-env.sh`, scenario-isolated host homes |
| `agentscope-tsm-agent` | `AgentScope-based Agent Service/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 publish pending | 0.1.1: bilingual README (as above); AgentScope 2.x host: one question = one process = one `AgentState`, PID-queue batch, 429 backoff, `--force` resume |
| `jiuwen-tsm-agent` | `JiuwenSwarm-based Agent Service/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 publish pending | 0.1.1: bilingual README (as above); JiuwenSwarm host: per-run home + port slot, base-home init lock, 429 retry, `--force` resume |

## Host compatibility

| Host | Version | Verified | Notes |
|---|---|---|---|
| dsh | `@deepseek-ai/dsh@0.4.0-rc.2` (npm `latest`, 2027-01-01) | 2027-01-01 smoke: `--dump-config` zero warnings for the `dsh_dlr` / `dsh_cob` / `dsh_dab` patches (`dsh_dlr/dsh-web.patch.yml` too); bird q11 end-to-end rc=0 (7 steps · 9 tool calls · 44 events · final completed); `dsh-eval doctor` host checks all pass on 0.4.0-rc.2 (9/11 with the backend stopped — the 2 failures are only the backend/MCP reachability probes) | dsh ≥ 0.4 speaks the **Messages (Anthropic-compatible) API**: `DEEPSEEK_BASE_URL` must be a Messages root — `https://api.deepseek.com/anthropic` (`DLR_DSH_BASE_URL` in `TSM Host Core/config/dlr.env`; the OpenAI-style root gives HTTP 404). Benchmark results were not re-run on this version: the 500-question run was produced on `0.1.7-alpha.1`, the December dlr-v2 reruns on `0.3.0-rc.4`. |
| AgentScope | 2.0.13 | 2026-12-30 smoke: bird q11 PASS; DAB `bookreview` q1 `is_valid`; COB `boutique/runtime/1` JRA 1.0 | `agentscope-tsm-agent`; model client retries 429 with `DLR_LLM_MAX_RETRIES` × `DLR_LLM_RETRY_DELAY` |
| JiuwenSwarm | openjiuwen 0.1.23.post1 | 2026-12-30 smoke: bird q11 PASS; DAB `bookreview` q1 `is_valid`; COB `boutique/runtime/1` graded MC/EOC/ECR 1.0 (the model omitted the final JSON contract → CA/FA/JRA 0) | `jiuwen-tsm-agent`; host-side 429 retry loop |

Smoke runs are integration checks of a host adapter, not benchmark numbers.

## Recent changes

### v2.1.0 — 2027-01-01

Multi-host layer · `agentJudge` · robustness pass · dsh 0.4.0-rc.2 compatibility.

**Packages in this release**

| Package | Version | Highlights |
|---|---|---|
| `tsm-core-dlr` | 1.1.4 | `agentJudge` — optional LLM arbitration for `PENDING`/`UNCERTAIN` rows in `tsm grade` (`agent_judge` / `judge_reason` columns; verdicts `CORRECT`/`WRONG`/`UNCERTAIN`/`OVERTURNED`; SOP `Expected` passed as ANSWER KEY; full answer up to 30 000 chars; per-run cache; `TSM_AGENT_JUDGE_APPLY=1` writes a verdict back to `ruling`; opt out with `TSM_AGENT_JUDGE=0` / `--no-judge`); install-mode default-scenario rule (`TSM_SCENARIO` required when the checkout ships no `scenarios/`) |
| `tsm-host-core` | 0.1.0 (new) | Shared host layer: scenario preparation, dsh-shaped ndjson emit/normalize, per-question state files + batch resume, 429 retry config, per-scenario `dlr-env.sh`, scenario-isolated host homes |
| `agentscope-tsm-agent` | 0.1.0 (new) | AgentScope 2.x host: one question = one process = one `AgentState`, PID-queue batch, 429 backoff, `--force` resume |
| `jiuwen-tsm-agent` | 0.1.0 (new) | JiuwenSwarm host: per-run home + port slot, base-home init lock, 429 retry, `--force` resume |
| `tsm-scenario-birdmini` | 1.0.7 | scenario-owned `AGENTS.md` + `tsm-scenario.json` → `agents` field |
| `tsm-scenario-cloudopsbench` | 0.1.7 | `AGENTS.md` + `agents` field; `eval/convert.mjs` ndjson-trace fallback + LF-only `meta.yml` parsing |
| `tsm-scenario-dataagentbench` | 0.2.2 | `agents` field + README |
| `dsh-tsm-agent` | 0.2.8 | docs only — README re-verified on `@deepseek-ai/dsh@0.4.0-rc.2` |

**Highlights**

- **Three hosts, one layer**: `dsh`, AgentScope and JiuwenSwarm run a scenario's operating layer (`AGENTS.md`, owned by the scenario package), the same TSM MCP tool surface and the same ndjson → `tsm grade` grading path.
- **Robustness**: per-question state files (`raw/<qid>.state.json`, …) with batch resume (`--force` to rerun), 429 backoff (`DLR_LLM_MAX_RETRIES=8`, `DLR_LLM_RETRY_DELAY=15.0`), explicit PID-queue concurrency, Jiuwen base-home init lock, config-only interpreter paths.
- **dsh 0.4.0-rc.2 compatibility**: `DEEPSEEK_BASE_URL` defaults to the Messages (Anthropic-compatible) root `https://api.deepseek.com/anthropic` (`DLR_DSH_BASE_URL`); dsh patches cleaned up (`--dump-config` warning-free).
- Benchmark results were not re-run on dsh 0.4.0-rc.2: the 500-question run was produced on `0.1.7-alpha.1`, the December dlr-v2 reruns on `0.3.0-rc.4`.

### 2027-01-01 — host-layer packages 0.1.1 (bilingual READMEs)

- `tsm-host-core` / `agentscope-tsm-agent` / `jiuwen-tsm-agent` 0.1.1: README is now bilingual — English primary `README.md` + `README.zh.md` + `README.i18n.yaml` (same convention as `dsh-tsm-agent` / `dsh-tsm-eval`); package `files` include both READMEs; no code changes.

### 2027-01-01 — agentJudge v2 (tiers · ANSWER KEY · no-truncation · cache)

- **No answer truncation**: the judge now sees the final answer up to 30 000 chars (was 6 000 with head/tail 7:3 — it cut mid-list items and turned correct list answers into WRONG); gold 4 000, SOP clause 6 000 (was 1 500).
- **Tiers & caliber**: new `OVERTURNED` verdict; the SOP `Expected` is passed as the ANSWER KEY (authoritative; SOP caliber > gold); list questions require full enumeration; count / top-N questions are judged by the Expected (WRONG, not partial / UNCERTAIN).
- **Cache**: `<run>/agent_judge_cache.json`, key `sha256(PROMPT_VERSION + model + SYSTEM_PROMPT + user prompt)`; re-grading the same run is free and reproducible; `TSM_AGENT_JUDGE_CACHE=0` disables it; `TSM_AGENT_JUDGE_CONCURRENCY` (default 3); failed calls are not cached.
- **Summary & apply**: the "Agent 改判清单" table now reads `qid | 库 | gold 判定 | 原评定 | agent 裁定 | 理由`; `TSM_AGENT_JUDGE_APPLY=1` writes a non-`UNCERTAIN` verdict back to `ruling` (default: separate columns only).

### 2027-01-01 — dsh 0.4.0-rc.2 compatibility
- `TSM Host Core/dlr-env.sh`: `DEEPSEEK_BASE_URL` now defaults to `https://api.deepseek.com/anthropic` via the new `DLR_DSH_BASE_URL` (`TSM Host Core/config/dlr.env`). dsh 0.4.0-rc.2's `deepseek-official` route uses the Messages API; the old OpenAI root produced `HTTP_404`. AgentScope / Jiuwen keep the OpenAI-compatible `DLR_API_BASE`.
- dsh patches (`dsh_dlr`, `dsh_cob`, `dsh_dab`): dropped 3 ids removed upstream (`tool-subagent-list-agents` since 0.2.1-rc.2; `tool-workflow` / `workflow-ptc` since 0.3.0-rc.3) and disabled `agent-team` / `tool-agent-team`; `--dump-config` is warning-free on 0.4.0-rc.2.
- `agentJudge` no longer falls back to `DEEPSEEK_BASE_URL` (it is now the Messages root): `TSM_AGENT_JUDGE_BASE_URL` | `DLR_API_BASE` | `https://api.deepseek.com`.
- Docs: dsh version references updated from `0.2.0-rc.2` to `0.4.0-rc.2`; `dsh_dlr/.env.example` notes the Messages root.

### 2026-12-31 — multi-host robustness pass
- 429 backoff config `DLR_LLM_MAX_RETRIES=8` / `DLR_LLM_RETRY_DELAY=15.0` (AgentScope passes them to `OpenAIChatModel`; Jiuwen retries the question on 429/quota signals, failed frames kept as `.tryN.jsonl`).
- Per-question state files (`raw/<qid>.state.json`, …; `done` = rc 0 + artifacts) + batch resume: same `--out` skips finished questions, `--force` reruns; AgentScope batch uses an explicit PID queue (no bash `wait -n`); Jiuwen base-home init lock.
- manifest `model` unified to `DLR_MODEL`; interpreter paths (`AGENTSCOPE_PY` / `JIUWEN_PY` / `COB_PY` / `DAB_PY_WSL`) only from config.

### 2026-12-30 — multi-host layer, npm packaging, agentJudge
- New packages `tsm-host-core`, `agentscope-tsm-agent`, `jiuwen-tsm-agent` (published as 0.1.0 in v2.1.0); scenario packages own `AGENTS.md` (`tsm-scenario.json` → `agents`); scenario-isolated `DSH_HOME` / Jiuwen data home.
- `agentJudge` in `tsm grade` (bird); shared `convert.mjs` ndjson-trace fallback for COB.
- `docs/paper/` untracked from the repository (kept locally).

## Publishing

Releases go through npm staged publishing from each package directory after a version bump:
`npm stage publish` → `npm stage approve` (2FA). Publish `tsm-host-core` first — the two host
adapters depend on `tsm-host-core` (`^0.1.0`).
