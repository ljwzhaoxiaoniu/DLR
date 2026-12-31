#!/usr/bin/env python3
"""按题状态文件（断点续跑）：路径 / 读取 / 判断 done。

状态文件由 scenario.write_manifest 在每题结束时写入（一题一份、按 qid/key 命名，不随 stamp 变）：
  birdminidev    <out>/raw/<qid>.state.json
  dataagentbench <out>/<dataset>/query<qid>/<dataset>-q<qid>.state.json
  cloudopsbench  <out>/raw/<sys_dir>-<category>-<case>.state.json

用法（run_batch.sh 用；只依赖 stdlib + dlr_py）：
  state.py check --scenario S --out OUT [--qid Q | --dataset D --qid Q | --system SYS --category C --case X]
      done=true 且未 --force → 退出码 0（批跑跳过该题）；否则 1
  state.py show  ...    # 打印状态 JSON（不存在则 {}）
  state.py path  ...    # 打印状态文件路径
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

if __package__ in (None, ""):
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from dlr_py import scenario  # noqa: E402


def read_state(path: Path) -> dict:
    try:
        v = json.loads(path.read_text(encoding="utf-8"))
        return v if isinstance(v, dict) else {}
    except Exception:
        return {}


def main() -> int:
    ap = argparse.ArgumentParser(description="按题状态（断点续跑）")
    ap.add_argument("cmd", choices=["check", "show", "path"])
    ap.add_argument("--scenario", default="")
    ap.add_argument("--out", default="")
    ap.add_argument("--qid", default="")
    ap.add_argument("--dataset", default="")
    ap.add_argument("--system", default="")
    ap.add_argument("--category", default="")
    ap.add_argument("--case", default="")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    if not a.scenario or not a.out:
        print("[state] 需要 --scenario 与 --out", file=sys.stderr)
        return 2
    p = scenario.state_path_of(a.scenario, a.out, qid=a.qid, dataset=a.dataset,
                               system=a.system, category=a.category, case=a.case)
    if a.cmd == "path":
        print(p)
        return 0
    st = read_state(p)
    if a.cmd == "show":
        print(json.dumps(st, ensure_ascii=False, indent=2))
        return 0
    # check：只有 done=true（rc==0 且产物落盘）才算完成；失败/中断的题下次批跑重试
    return 0 if (bool(st.get("done")) and not a.force) else 1


if __name__ == "__main__":
    sys.exit(main())
