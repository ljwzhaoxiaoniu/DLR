"""DLR 多宿主公共工具：路径 / 端口 / 子进程 / 环境（由 TSM Host Core/dlr-env.sh 导出的变量驱动）。"""
from __future__ import annotations

import os
import re
import socket
import subprocess
import sys
import time
from pathlib import Path

# 根目录：DLR_ROOT env > 由 core 位置推导（仓库内 = 仓库根；npm 安装态 = 项目根）
ROOT = Path(os.environ.get("DLR_ROOT") or Path(__file__).resolve().parents[2])


def env(name: str, default: str = "") -> str:
    return os.environ.get(name, default) or default


def csv_list(value: str) -> list[str]:
    return [x.strip() for x in (value or "").split(",") if x.strip()]


def stamp_now() -> str:
    """与 dsh 启动器同格式：MMDD_HHMM（Windows 时区 本地时间）"""
    return time.strftime("%m%d_%H%M")


def now_iso() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%S")


def to_wsl(p: str | Path) -> str:
    """D:/a/b → /mnt/d/a/b（WSL 路径；非盘符路径原样返回）。"""
    s = str(p).replace("\\", "/")
    m = re.match(r"^([A-Za-z]):/(.*)$", s)
    if m:
        return f"/mnt/{m.group(1).lower()}/{m.group(2)}"
    return s


def from_wsl(p: str) -> str:
    """'/mnt/d/a/b' → 'D:/a/b'（反向，用于把 WSL 路径收回 Windows）。"""
    m = re.match(r"^/mnt/([a-zA-Z])/(.*)$", p or "")
    if m:
        return f"{m.group(1).upper()}:/{m.group(2)}"
    return p


def port_open(port: int, host: str = "127.0.0.1", timeout: float = 0.5) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(timeout)
        try:
            return s.connect_ex((host, int(port))) == 0
        except OSError:
            return False


def wait_port(port: int, timeout_s: float = 30.0, host: str = "127.0.0.1") -> bool:
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        if port_open(port, host, 0.3):
            return True
        time.sleep(0.5)
    return False


def run(cmd: list[str], *, cwd: str | Path | None = None, env: dict | None = None,
        timeout: float | None = None, check: bool = False) -> subprocess.CompletedProcess:
    """跑子进程（文本、utf-8、替换解码）；stdin 关闭，避免子进程等输入。"""
    full_env = None
    if env is not None:
        full_env = os.environ.copy()
        full_env.update({str(k): str(v) for k, v in env.items()})
    return subprocess.run(
        [str(c) for c in cmd],
        cwd=str(cwd) if cwd else None,
        env=full_env,
        input=None,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=timeout,
        check=check,
    )


def append_err(err_path: str | Path, text: str) -> None:
    p = Path(err_path)
    p.parent.mkdir(parents=True, exist_ok=True)
    with p.open("a", encoding="utf-8") as f:
        f.write(text if text.endswith("\n") else text + "\n")


def eprint(*args, **kwargs) -> None:
    print(*args, file=sys.stderr, **kwargs)
