"""BizAgentBench runner: DLR retrieval tools instead of upstream knowledge tools.

Agent surface becomes:
  dlr_l1 / dlr_l2 / dlr_l3  +  search_records / get_record / get_clock /
  unlock_discoverable_agent_tool / call_discoverable_agent_tool / execute_request /
  record_case_outcome

Everything else (user simulator, environment, deterministic verifier) is unchanged.
Paths: BIZAGENTBENCH_DIR points to the dataset checkout (default: the local copy).
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def _resolve_bench() -> Path:
    """BizAgentBench checkout: env first (BIZAGENTBENCH_DIR), else probe sibling Dataset/Benchmark."""
    env = os.environ.get("BIZAGENTBENCH_DIR")
    if env:
        return Path(env)
    repo_root = HERE.parents[2]
    cands: list[Path] = []
    tsd = os.environ.get("TSM_DATASET_DIR")
    if tsd:
        cands += [Path(tsd) / "BizAgentBench-main", Path(tsd) / "BizAgentBench"]
    cands += [
        repo_root.parent / "Dataset" / "BizAgentBench-main",
        repo_root.parent / "Dataset" / "BizAgentBench",
        repo_root.parent / "Benchmark" / "BizAgentBench-main",
    ]
    for c in cands:
        if c.is_dir():
            return c
    raise SystemExit("[ERR] 找不到 BizAgentBench 检出（设 BIZAGENTBENCH_DIR 指定）")


BENCH = _resolve_bench()
if not BENCH.is_dir():
    raise SystemExit(f"[ERR] BIZAGENTBENCH_DIR 不存在: {BENCH}")
sys.path[:0] = [str(BENCH), str(BENCH / "third_party" / "tau2-bench" / "src"), str(HERE)]

import dlr_tools  # noqa: E402
import payment.runtime.interaction.domain as domain  # noqa: E402

_ORIGINAL = domain.get_environment
_ADDED = {
    "dlr_l1": dlr_tools.dlr_l1,
    "dlr_l2": dlr_tools.dlr_l2,
    "dlr_l3": dlr_tools.dlr_l3,
}
_POLICY_NOTE = (
    " Retrieval is provided by dlr_l1 (business objects, record surfaces, mounted capabilities, "
    "lifecycles and relations), dlr_l2 (cross-object conventions) and dlr_l3 (the problem-class "
    "playbook). There is no free-text knowledge search and no document reader; read actual records "
    "with search_records and get_record."
)

# Agent operating layer (workflow + execution discipline). Opt-in for A/B:
# set BIZ_AGENTS_MD to the scenario's AGENTS.md; unset = baseline behaviour.
_AGENTS_MD = os.environ.get("BIZ_AGENTS_MD", "")
if _AGENTS_MD and os.path.isfile(_AGENTS_MD):
    with open(_AGENTS_MD, encoding="utf-8") as _f:
        _POLICY_NOTE += "\n\n" + _f.read().strip()


def _augment(env):
    callbacks = env.tools._callbacks
    callbacks.pop("search_knowledge", None)
    callbacks.pop("read_document", None)
    callbacks.update(_ADDED)
    env.policy = env.policy + _POLICY_NOTE
    return env


def get_environment(*args, **kwargs):
    return _augment(_ORIGINAL(*args, **kwargs))


domain.get_environment = get_environment

def _system_for_numbers(argv: list[str]) -> str:
    """Cases 1-30 are Operations Desk; 31-50 are Payment Expansion (psp)."""
    nums: list[str] = []
    for i, a in enumerate(argv):
        if a == "--numbers" and i + 1 < len(argv):
            nums = [x.strip() for x in argv[i + 1].split(",") if x.strip()]
        elif a.startswith("--numbers="):
            nums = [x.strip() for x in a.split("=", 1)[1].split(",") if x.strip()]
    if nums and all(n.isdigit() and int(n) >= 31 for n in nums):
        return "psp"
    return "operations_desk"


if __name__ == "__main__":
    dlr_tools.set_system(_system_for_numbers(sys.argv[1:]))
    from tools.evaluate import main

    main()
