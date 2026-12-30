#!/usr/bin/env python3
"""离线归一：AgentScope 宿主中间事件（native jsonl）→ dsh 形状 ndjson（tsm grade 吃的形状）。

用法: normalize.py <native.jsonl> <out.ndjson>
（run_one.py 跑完已自动归一；本脚本用于事后重归一 / 单独校验某份原生日志）
"""
from __future__ import annotations

import sys
from pathlib import Path

import os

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

from dlr_py import emit  # noqa: E402


def main() -> int:
    if len(sys.argv) < 3:
        print("用法: normalize.py <native.jsonl> <out.ndjson>", file=sys.stderr)
        return 2
    src, dst = Path(sys.argv[1]), Path(sys.argv[2])
    events = emit.read_jsonl(src)
    n = emit.write_dsh_ndjson(dst, events)
    print(f"[normalize] {src} → {dst}  ({n} events)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
