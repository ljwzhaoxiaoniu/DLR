#!/usr/bin/env python3
"""JiuwenSwarm 单题运行器（DLR 三宿主之一：dsh / AgentScope / JiuwenSwarm）

一题一个 run home（拷贝自场景 base home）+ 一题一个 jiuwenswarm 服务实例 + 一题一个会话：
  - 操作层 AGENTS.md → <run home>/profile/agent/workspace/AGENT.md（openjiuwen 上下文段 context.agent）
  - 三级语义知识 → config.yaml mcp.servers：_semantic-core_（工具名 mcp__semantic-core__<tool>，与 dsh 同名）
  - 数据面工具（DAB dab-tools / COB cloudops-tools）→ 同一 mcp.servers
  - 模型 → config/.env（API_BASE / API_KEY / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE）
  - 跑题 → `jiuwenswarm chat --mode agent --jsonl`（不修改 jiuwenswarm 任何源码）
  - 轨迹 → to_dsh_ndjson.py 归一成 dsh 形状 ndjson（tsm grade 统一判定）

用法:
  run_one.py --scenario birdminidev --qid 11 [--out <round_dir>] [--slot N]
  run_one.py --scenario dataagentbench --dataset bookreview --qid 1 [--out <root>] [--slot N]
  run_one.py --scenario cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
import traceback
from pathlib import Path

HOST = "jiuwen"
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def _core_dir() -> Path:
    """共享层 tsm-host-core 目录：env > 仓库内 TSM Host Core > npm hoisted/nested。"""
    for c in (os.environ.get("DLR_CORE_DIR"), ROOT / "TSM Host Core", ROOT / "tsm-host-core",
              HERE / "node_modules" / "tsm-host-core"):
        if c and (Path(c) / "dlr_py").is_dir():
            return Path(c)
    raise SystemExit("[ERR] 找不到 tsm-host-core（dlr_py）；设 DLR_CORE_DIR 或 npm i tsm-host-core")


sys.path.insert(0, str(_core_dir()))
sys.path.insert(0, str(HERE))

from dlr_py import common, scenario  # noqa: E402
import jiuwen_home  # noqa: E402
import to_dsh_ndjson  # noqa: E402


def parse_args() -> argparse.Namespace:
    ap = argparse.ArgumentParser(description="JiuwenSwarm DLR runner")
    ap.add_argument("--scenario", default=os.environ.get("DLR_SCENARIO", ""))
    ap.add_argument("--qid", default="")
    ap.add_argument("--dataset", default="")
    ap.add_argument("--system", default="")
    ap.add_argument("--category", default="")
    ap.add_argument("--case", default="")
    ap.add_argument("--out", default="")
    ap.add_argument("--slot", type=int, default=int(os.environ.get("DLR_SLOT", "0")))
    ap.add_argument("--stamp", default="")
    ap.add_argument("--keep-home", action="store_true", help="保留 run home（默认也保留；此参数仅语义占位）")
    return ap.parse_args()


def run_chat(spec, home: Path, ports: dict, frames_path: Path) -> int:
    timeout_s = int(common.env("TIMEOUT", common.env("DLR_TIMEOUT", "600")))
    env = os.environ.copy()
    env["JIUWENSWARM_DATA_DIR"] = str(home)
    env["GATEWAY_PORT"] = str(ports["gateway"])
    cmd = [
        jiuwen_home.py(), "-m", "jiuwenswarm.channels.cli.main", "chat",
        "--mode", "agent", "--jsonl",
        "--cwd", str(spec.run_dir), "--project-dir", str(spec.run_dir),
        "--timeout", str(timeout_s),
        spec.prompt,
    ]
    try:
        r = subprocess.run(
            cmd, env=env, cwd=str(spec.run_dir), stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            text=True, encoding="utf-8", errors="replace", timeout=timeout_s + 120,
        )
        frames_path.parent.mkdir(parents=True, exist_ok=True)
        frames_path.write_text(r.stdout or "", encoding="utf-8")
        if r.stderr:
            common.append_err(spec.err_path, r.stderr[-4000:])
        return int(r.returncode)
    except subprocess.TimeoutExpired as e:
        out = e.stdout if isinstance(e.stdout, str) else (e.stdout or b"").decode("utf-8", "replace")
        frames_path.parent.mkdir(parents=True, exist_ok=True)
        frames_path.write_text(out or "", encoding="utf-8")
        common.append_err(spec.err_path, f"[jiuwen] chat 超时（{timeout_s}s）")
        return 124


def main() -> int:
    args = parse_args()
    spec = scenario.prepare(
        args.scenario, host=HOST, qid=args.qid, out=args.out,
        dataset=args.dataset, system=args.system, category=args.category, case=args.case,
        stamp=args.stamp,
    )
    frames_path = spec.run_dir / f"{spec.key}_jiuwen.frames.jsonl"
    started = time.time()
    rc = 1
    home: Path | None = None
    ports: dict = {}
    try:
        home = jiuwen_home.make_run_home(spec, slot=args.slot)
        ports = jiuwen_home.ports_for_slot(args.slot)
        if spec.scenario == "cloudopsbench":
            with scenario.cob_bench_mcp(spec):
                jiuwen_home.start_services(home, ports)
                rc = run_chat(spec, home, ports, frames_path)
        else:
            jiuwen_home.start_services(home, ports)
            rc = run_chat(spec, home, ports, frames_path)
    except SystemExit:
        raise
    except Exception:
        common.append_err(spec.err_path, traceback.format_exc())
        print(traceback.format_exc(), file=sys.stderr)
        rc = 1
    finally:
        if home is not None and ports:
            ok = jiuwen_home.stop_services(home, ports)
            if not ok:
                common.append_err(spec.err_path, f"[jiuwen] 服务未完全停止（ports={ports}）")

    # 归一：网关事件帧 → 中间事件 → dsh 形状 ndjson
    n, err_msg = to_dsh_ndjson.normalize_file(frames_path, spec.ndjson_path, spec.native_path)
    if err_msg:
        common.append_err(spec.err_path, f"[jiuwen] chat.error: {err_msg}")
        if rc == 0:
            rc = 1

    extra: dict = {"elapsed_sec": round(time.time() - started, 1), "events": n,
                   "slot": args.slot, "run_home": str(home) if home else ""}
    score_rc = -1
    if spec.scenario == "cloudopsbench":
        scenario.write_cob_meta(spec, rc)
    elif spec.scenario == "dataagentbench" and home is not None:
        score_rc, score = scenario.dab_score(spec)
        if score is not None:
            extra["is_valid"] = bool(score.get("is_valid"))
            extra["reason"] = score.get("reason", "")

    scenario.write_manifest(
        spec, host=HOST, model=common.env("MODEL_NAME", "deepseek-flash"),
        rc=rc, score_rc=score_rc, timeout_sec=int(common.env("TIMEOUT", common.env("DLR_TIMEOUT", "600"))),
        extra=extra,
    )
    print(f"rc={rc} scenario={spec.scenario} key={spec.key} ndjson={spec.ndjson_path} events={n}")
    if rc != 0 and spec.err_path.exists():
        print("--- stderr 末尾 ---")
        print("\n".join(spec.err_path.read_text(encoding="utf-8", errors="replace").splitlines()[-15:]))
    return rc


if __name__ == "__main__":
    sys.exit(main())
