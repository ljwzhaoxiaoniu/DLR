# Evaluation: content and capability, separated

> Operations. The 2.0 evaluation design: **content (the exam paper follows the scenario) + capability (the exam system follows dsh)**.
> 中文版：[eval.zh.md](eval.zh.md)

## 1. In one sentence

**The exam paper follows the scenario; the exam system follows dsh.**

| | Follows | Form | Nature |
|---|---|---|---|
| **Paper A: authored** | **scenario** | `scenarios/<name>/eval/questions.jsonl` | **Content asset**: one per scenario, versioned with the scenario package ｜ ✅ `birdminidev`: 500 questions (generator `eval/build.mjs` — **answer keys take the L3 clause for 74 questions and gold for the other 426**) |
| **Paper B: external-benchmark adapter** | **scenario** | `scenarios/<name>/eval/` (adapters: `convert` / `run_eval` / `grade` / `stats`) | **Content asset**: the paper itself is the upstream benchmark's 754 cases; the scenario package ships only the adapter ｜ ✅ `cloudopsbench`: **coverage 754/754 · JRA 744/754 (98.67%)** (unified-build final ledger); judging = the upstream scorer (CA/FA/JRA + MC/EOC/ECR/EE) |
| **Exam system** (run + score + report) | **dsh** | ✅ the standalone `dsh-tsm-eval` package (0.1: CLI `run / score / report / all / doctor / parity`; the dsh bundle surface — web overlay, `/eval` — is planned for 0.2) | **Host capability**: one system serves all scenarios, **independently separable** |

## 2. Why split this way

What evaluation really targets is the joint object "**host composition × scenario content**" — so the exam system naturally belongs on the host side, and the raw material is already there:

- the **`dsh --json` event stream** (per-step status, tool calls, final — produced by just running a question);
- **session logs** (`.dsh-home/sessions/**.jsonl.zstd`) — full forensics: tool traces, full messages, `turn/end`.

Much cleaner than 1.5's "adapters + four stages". Three extra benefits:

1. **Multi-scenario**: one system × N papers (scenarios are peer-level by design, exactly for this); the two landed scenarios occupy one content form each — bird's authored paper and COB's external-benchmark adapter;
2. **Process is evaluable**: 1.5 can only judge the final answer; dsh natively exposes the **tool-call chain and evidence chain** (the same direction as Cloud-OpsBench's ECR "evidence-chain closure", see [roadmap.md](roadmap.md) §5);
3. **Enterprise demo**: change one L3 clause → rerun the same paper → the behavior change is **reproducible** — a CI for semantic assets.

**The cost (honestly)**: pinned to dsh (an alpha that drifts); you can only evaluate where dsh runs — but the product line *is* dsh, so that holds.

## 3. Paper format (convention)

`scenarios/<name>/eval/questions.jsonl`, one question per line:

```json
{"question": "...", "expected": "0.0657", "source": "L3 sop#EUR-ratio"}
```

- `expected`: prefer an exact value (program-checkable); give a judging note when tolerance is needed;
- `source`: where the caliber comes from (L1 description / L2 kid / L3 clause) — so a mistake can be **attributed to a layer**.

> The above is the **authored-paper** format (bird). COB writes no `questions.jsonl`: its "paper" is the upstream 754 cases and `eval/` holds only the conversion / scoring adapters (see §5).

## 4. Report (convention)

- **Result**: correctness (per scenario × per profile);
- **Process**: steps, tokens, tool-call sequence, whether the evidence chain closes;
- Both the `--json` event stream and the session-log path are recorded — **replayable forensics**.

## 5. Batch runs and judging (current practice)

> The migration-period chain: **question-level validation driven by scenario content** — what is being validated is **L3** (L1/L2 are given inputs; the only differences in a run should come from L3). The formal exam system is §7 item 2 (see the note below). **This section is the single home of the batch/judging discipline** — other docs quote one line and point here.

**Batch run** (`DSH-based Agent Service/scripts/run_batch.sh`):

```bash
bash "DSH-based Agent Service/scripts/run_batch.sh" --qids 685,687,694 --jobs 4
#   artifacts → scenarios/<scenario>/results/<stamp>_qids_.../ (per-question ndjson under raw/)
cd "TSM Core Service" && node bin/tsm.mjs grade --run "<that dir>"   # → questions.csv + summary.md
```

(With an installed scenario package, runs and reports land under `TSM_OUT_DIR` — a user data dir by default — never inside the scenario package itself.)

**`tsm grade` dispatches by scenario**: `tsm-scenario.json` may declare `"grade": "<script relative path>"` — when present, grading delegates to the scenario's scoring adapter (COB: `eval/grade.sh`, the upstream scorer); when absent and the shape is `dlr` (BIRD), it runs the built-in three-tier judge below (`dev/gradeBird.ts`); other shapes without an adapter fail loudly (no BIRD calibers applied). The command surface is uniform: `tsm grade --run <dir>`.

> `dsh-tsm-eval` (`DSH-based Agent Service/dsh-tsm-eval/`) now packages this whole chain into one command — `dsh-eval all` runs, scores and reports; **the calibers below are unchanged** (it shells out to `tsm grade` and embeds its rows verbatim).

**Three tiers of judging** (`src/dev/judge.ts` · `src/dev/results.ts`):

| Tier | What | Key caliber |
|---|---|---|
| ① Compare with gold | expected value (gold SQL executed on the dataset SQLite; >2 s queries go through a disk cache) ↔ the agent's answer | Numeric tolerance tiers (1e-9…1e-3); **numeric and text both read only the `Final Answer:` region** — superseded alternative readings in the body do not count (the q716 family lesson) |
| ② Result-set comparison (**rescues false negatives only**) | when gold judged non-PASS, compare the agent's candidate SQL row set with gold's (as-is / LIMIT-stripped / common-column projection) | A safety net for list questions; credits the **generating logic**, not the wording |
| ③ SOP ruling (the verdict) | rule by the L3 clause's `Expected` / dataset-defect tag | Answer matches the clause but differs from gold → 🔁 **reversal**; clause caliber equals gold and it matches → ✅ correct (**not** a reversal); neither → ❌ |

**Optional LLM arbitration (`agentJudge`, `src/dev/agentJudge.ts`)**: rows the rule chain leaves at `ruling = PENDING` with `verdict = UNCERTAIN` (non-empty final) can go to an LLM judge. Results land in the separate `agent_judge` / `judge_reason` columns and the summary's *Agent 改判清单* section — `verdict` and `ruling` stay untouched unless `TSM_AGENT_JUDGE_APPLY=1` (then a non-`UNCERTAIN` verdict is written back to `ruling`). `TSM_AGENT_JUDGE=0` / `--no-judge` disables it; no API key skips silently. Verdicts: `CORRECT` / `WRONG` / `UNCERTAIN` / `OVERTURNED` (matches the SOP caliber but not gold — SOP caliber > gold). The judge sees the full final answer (cap 30 000 chars; gold 4 000, SOP clause 6 000) and the SOP `Expected` as the ANSWER KEY. Calls are cached per run in `<run>/agent_judge_cache.json`, keyed by `sha256(PROMPT_VERSION + model + SYSTEM_PROMPT + user prompt)`: re-grading the same run costs nothing and is reproducible; changing the caliber means bumping `PROMPT_VERSION` (the key changes, old entries are simply not hit). Ledger notes: when a re-judge changes `agent_judge` values, record `rejudge_reason: cache_key_change | prompt_revision` so a cache-key re-run is not mistaken for a caliber change; an old `agent_judge` value on a row that is no longer sent to the judge is void.

**COB batch runs (external benchmark; `tsm grade` delegates to `eval/grade.sh` for the upstream scorer)**:

```bash
bash "DSH-based Agent Service/dsh_cob/scripts/start_backend.sh"                   # semantic backend :28796 (idempotent)
bash "DSH-based Agent Service/dsh_cob/run_one.sh" <system> <category> <case_id>   # one case (e.g. boutique runtime 1)
# scoring (either entry point, same adapter): uniform tsm grade / direct grade.sh
TSM_SCENARIO=scenarios/cloudopsbench node "TSM Core Service/bin/tsm.mjs" grade --run "scenarios/cloudopsbench/results/<round dir>"
bash scenarios/cloudopsbench/eval/grade.sh --runs-root scenarios/cloudopsbench/results --match "<glob>"
node scenarios/cloudopsbench/eval/stats.mjs
```

- 2 lanes × 4 cases per batch (memory constraint); **190 formal rounds** archived (development rounds pruned); result **coverage 754/754 · JRA 744/754 (98.67%)** (unified-build final ledger); process scores MC 0.996 / EOC 0.980 / ECR 0.981.
- The judging caliber = the **upstream scorer** (CA/FA/JRA + MC/EOC/ECR/EE), not BIRD's three-tier gold/SOP calibers (the COB manifest declares `"grade": "eval/grade.sh"`, and `tsm grade` delegates to that same adapter); `stats.mjs` deduplicates across rounds and takes the latest.

**Discipline (migration period)**:

- One batch = **4 questions** (settled 2026-10-11, memory-safety); stop and report between batches; **at most two passes per question** (the second pass is for post-clause re-runs). In practice `run_batch.sh` dispatches with parallel `--jobs` (default 4, gated on 700 MB free memory); the Cloud-OpsBench marathon ran strictly serially, one case at a time.
- **Always re-run a question after writing its clause** — if the clause postdates the run, that old row may be propped up by a false positive (q1136's clause was 11 minutes late, q1472's 4.5 hours; only a re-judge exposed it).
- `sources/sop.md` change → `tsm build sop` (rebuild the index) → re-run to compare; **experimental runs never go into `results/`** (the ledger takes the latest round per question).
- After a judging-policy change, **re-judge everything** (run `tsm grade` per directory; gold is cached): the ledger may only have one ruler.

## 6. Relationship to the layer-migration regime (probes)

The exam system's by-product = **probes**: who gets cited repeatedly, who gets corrected repeatedly, which questions keep losing points — these runtime observations generate candidates for **layer migration** (promotion / demotion / new clauses), and humans only sign off (see [02-concept.md](02-concept.md) §2 appendix).

## 7. Roadmap

1. Scenario packages land `eval/questions.jsonl` first (content, extendable anytime) — ✅ done for `birdminidev`; ✅ `cloudopsbench` uses the **external-benchmark adapter** instead (not `questions.jsonl`, see §5);
2. The exam system becomes a dsh bundle (`--json` + session logs → judging → report) — ✅ landed as the standalone `dsh-tsm-eval` package (v0.1, CLI orchestrator; `report.json` carries the `baseline_key` diff anchor); the dsh bundle surface (web overlay / `/eval`) is 0.2;
3. Reports get baselined: every round of semantic-asset change reruns the same paper, and behavior is diffed.

## Related

- Scenario packages and the exam directory: [04-application.md](04-application.md) §4
- Running (questions and session logs): [run.md](run.md) ｜ probes and layer migration: [02-concept.md](02-concept.md)
