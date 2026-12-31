"""JiuwenSwarm 宿主的 work home 管理（按场景隔离 + 每题独立 run home）。

不修改 jiuwenswarm 源码：只走它的配置面（config.yaml 的 mcp.servers / config/.env 的模型变量 /
profile/agent/workspace/AGENT.md 操作层）+ 官方入口（jiuwenswarm-init · jiuwenswarm-start · jiuwenswarm chat）。

布局：
  场景 base home  = $JIUWEN_DATA_DIR（TSM Host Core/dlr-env.sh 导出 = .jiuwen-home/<场景>/）
      jiuwenswarm-init 只在 base 里跑一次；不启动服务，保持干净（无会话/无锁残留）。
  每题 run home   = <base>/runs/<stamp>_<key>[_slotN]/
      从 base 拷贝（~3MB，<1s）；写入本题的：
        config/config.yaml    mcp.servers：semantic-core（+ DAB dab-tools / COB cloudops-tools）
        config/.env           模型：API_BASE / API_KEY / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE
        profile/agent/workspace/AGENT.md   场景操作层（AGENTS.md；COB 为按题 instructions）
      用本题专属端口组（槽位）起 `jiuwenswarm-start app` → 一题一 home 一服务 → 跑完即停。
"""
from __future__ import annotations

import os
import shutil
import subprocess
import time
from pathlib import Path

from dlr_py import common

# jiuwenswarm 默认端口组（openjiuwen/jiuwenswarm instance_manager/config.py BASE_PORTS）+ 槽位步长
_BASE = {"agent_server": 18092, "web": 19000, "gateway": 19001, "frontend": 5173, "office_tls": 5443}
_ENV_NAMES = {
    "agent_server": "JIUWENSWARM_AGENT_SERVER_PORT",
    "web": "JIUWENSWARM_WEB_PORT",
    "gateway": "JIUWENSWARM_GATEWAY_PORT",
    "frontend": "JIUWENSWARM_FRONTEND_PORT",
    "office_tls": "JIUWENSWARM_OFFICE_TLS_PORT",
}
_BOOT_NAMES = {"agent_server": "AGENT_SERVER_PORT", "web": "WEB_PORT", "gateway": "GATEWAY_PORT",
               "frontend": "FRONTEND_PORT", "office_tls": "OFFICE_TLS_PORT"}


def py() -> str:
    """JiuwenSwarm 解释器：只从配置读（JIUWEN_PY），代码不写死路径。"""
    p = common.env("JIUWEN_PY")
    if not p:
        raise SystemExit(
            "[jiuwen] 未配置 JIUWEN_PY（在 TSM Host Core/config/dlr.env 或 dlr.local.env 设 JIUWEN_PY=<解释器绝对路径>）"
        )
    if not Path(p).exists():
        raise SystemExit(f"[jiuwen] 找不到解释器: {p}（见 TSM Host Core/config/dlr.env 的 JIUWEN_PY）")
    return p


def base_home() -> Path:
    h = common.env("JIUWEN_DATA_DIR")
    if not h:
        raise SystemExit('[jiuwen] 缺 JIUWEN_DATA_DIR（先 source "TSM Host Core/dlr-env.sh" <场景>）')
    return Path(h)


def _env_for_home(home: Path, extra: dict | None = None) -> dict:
    env = os.environ.copy()
    env["JIUWENSWARM_DATA_DIR"] = str(home)
    if extra:
        env.update({str(k): str(v) for k, v in extra.items()})
    return env


def ensure_base_home() -> Path:
    """场景 base home：没初始化过就跑一次 jiuwenswarm-init（幂等）；并发首次调用用目录锁串行（只 init 一次）。"""
    home = base_home()
    marker = home / "config" / "config.yaml"
    if marker.exists():
        return home
    home.mkdir(parents=True, exist_ok=True)
    lock = home / ".init.lock"
    deadline = time.time() + 900
    while True:
        try:
            os.mkdir(lock)  # 原子：跨进程互斥（目录已存在 = 别人在 init）
            break
        except FileExistsError:
            if marker.exists():
                return home  # 别的进程刚 init 完
            try:
                stale = time.time() - lock.stat().st_mtime > 900
            except OSError:
                stale = False
            if stale:  # 上一个 init 进程崩了留下的陈锁
                shutil.rmtree(lock, ignore_errors=True)
                continue
            if time.time() > deadline:
                raise SystemExit(f"[jiuwen] 等待 base home 初始化锁超时（{lock}）")
            time.sleep(1.0)
    try:
        (lock / "pid").write_text(str(os.getpid()), encoding="utf-8")
        if marker.exists():
            return home
        r = subprocess.run(
            [py(), "-m", "jiuwenswarm.init_workspace"],
            input="yes\n", env=_env_for_home(home),
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=600,
        )
        if not marker.exists():
            raise SystemExit(f"[jiuwen] init 失败（{home}）:\n{r.stdout[-800:]}\n{r.stderr[-800:]}")
        return home
    finally:
        shutil.rmtree(lock, ignore_errors=True)


def ports_for_slot(slot: int = 0) -> dict[str, int]:
    """场景端口组（scenario env 里的 JIUWENSWARM_*_PORT）+ 槽位偏移 slot*1000。"""
    out = {}
    for k, base in _BASE.items():
        v = os.environ.get(_ENV_NAMES[k])
        try:
            b = int(v) if v else base
        except ValueError:
            b = base
        out[k] = b + int(slot) * 1000
    return out


def _port_env(ports: dict[str, int]) -> dict[str, str]:
    env = {_ENV_NAMES[k]: str(v) for k, v in ports.items()}
    env.update({_BOOT_NAMES[k]: str(v) for k, v in ports.items()})
    return env


def _upsert_env(path: Path, kv: dict[str, str]) -> None:
    lines = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    seen: set[str] = set()
    out: list[str] = []
    for line in lines:
        s = line.strip()
        if s and not s.startswith("#") and "=" in s:
            k = s.split("=", 1)[0].strip()
            if k in kv:
                out.append(f"{k}={kv[k]}")
                seen.add(k)
                continue
        out.append(line)
    for k, v in kv.items():
        if k not in seen:
            out.append(f"{k}={v}")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(out) + "\n", encoding="utf-8")


def _mcp_servers(spec) -> list[dict]:
    """mcp.servers 条目。server name 用 `_<name>_`：openjiuwen 的模型面工具名是
    `mcp_{server_name}_{tool}` → `mcp__semantic-core__<tool>`（与 dsh / AgentScope 同名）。"""
    servers: list[dict] = [{
        "name": "_semantic-core_", "enabled": True, "transport": "streamable-http",
        "url": spec.mcp_url, "timeout_s": 120,
    }]
    dt = spec.data_tools
    if dt:
        if dt.get("transport") == "stdio":
            servers.append({
                "name": "_dab-tools_" if dt["name"] == "dab-tools" else f"_{dt['name']}_",
                "enabled": True, "transport": "stdio",
                "command": dt["command"], "args": list(dt.get("args") or []),
                "timeout_s": int(round(int(dt.get("tool_call_timeout_ms", 120000)) / 1000)),
            })
        else:
            servers.append({
                "name": f"_{dt['name']}_", "enabled": True, "transport": "streamable-http",
                "url": dt["url"], "timeout_s": 120,
            })
    return servers


def configure_home(home: Path, spec) -> None:
    """写入本题 run home 的配置面：AGENT.md / mcp.servers / .env 模型变量。"""
    from ruamel.yaml import YAML

    # 1) 操作层 AGENT.md（openjiuwen DeepAgent 上下文段 context.agent：每次模型调用前按文件 mtime/size 重读）
    ws = home / "profile" / "agent" / "workspace"
    ws.mkdir(parents=True, exist_ok=True)
    (ws / "AGENT.md").write_text(spec.system_prompt, encoding="utf-8")

    # 2) config.yaml 的 mcp.servers
    cfgp = home / "config" / "config.yaml"
    yaml = YAML()
    data = yaml.load(cfgp.read_text(encoding="utf-8"))
    # 工具面契约对齐：关掉渐进式工具暴露（否则模型只见 tool_search / tool_call 元工具，
    # 真工具被折叠成 deferred —— dsh / AgentScope 是直接暴露 8/7/3 个语义工具）
    if "progressive_tool_enabled" in data:
        data["progressive_tool_enabled"] = False
    mcp = data.get("mcp")
    if not isinstance(mcp, dict):
        mcp = {}
        data["mcp"] = mcp
    mcp["servers"] = _mcp_servers(spec)
    with cfgp.open("w", encoding="utf-8") as f:
        yaml.dump(data, f)

    # 3) .env 模型变量（config.yaml 里的 ${API_BASE}/${API_KEY}/${MODEL_NAME} 占位符从这里解析）
    _upsert_env(home / "config" / ".env", {
        "API_BASE": common.env("API_BASE"),
        "API_KEY": common.env("API_KEY"),
        "MODEL_NAME": common.env("MODEL_NAME"),
        "MODEL_PROVIDER": common.env("MODEL_PROVIDER", "OpenAI"),
        "ENDPOINT_PROFILE": common.env("ENDPOINT_PROFILE", "deepseek"),
    })


def make_run_home(spec, slot: int = 0) -> Path:
    """每题一个 run home：拷贝 base（排除 runs/logs）→ 写配置 → 返回路径。"""
    base = ensure_base_home()
    tag = f"{spec.stamp}_{spec.key}" + (f"_slot{slot}" if slot else "")
    dst = base / "runs" / tag
    if dst.exists():
        shutil.rmtree(dst, ignore_errors=True)
    shutil.copytree(
        base, dst, symlinks=True,
        ignore=shutil.ignore_patterns("runs", "logs", ".gateway.lock*", ".migration.lock", ".init.lock*"),
    )
    for d in ("logs", "run"):
        (dst / d).mkdir(parents=True, exist_ok=True)
    configure_home(dst, spec)
    return dst


def _pid_alive(pid: int) -> bool:
    try:
        import psutil  # jiuwen env 自带
        return psutil.pid_exists(pid)
    except Exception:
        return False


def start_services(home: Path, ports: dict[str, int], *, timeout_s: float = 120.0) -> None:
    """起 `jiuwenswarm-start app`（gateway + agent server），等端口就绪。"""
    gw, ag = ports["gateway"], ports["agent_server"]
    if common.port_open(gw) and common.port_open(ag):
        return
    if common.port_open(gw) or common.port_open(ag):
        raise SystemExit(f"[jiuwen] 端口 {gw}/{ag} 被占用（上一题服务未收尸？）")
    log_path = home / "logs" / "start_services.log"
    log_path.parent.mkdir(parents=True, exist_ok=True)
    log = log_path.open("ab")
    kwargs: dict = dict(
        cwd=str(home), env=_env_for_home(home, _port_env(ports)),
        stdin=subprocess.DEVNULL, stdout=log, stderr=subprocess.STDOUT,
    )
    if os.name == "nt":
        # 无窗：CREATE_NO_WINDOW 给本进程一个隐藏控制台，子进程（jiuwenswarm.app / gateway / agent server）
        # 继承它 → 不弹控制台窗口、不刷屏。（DETACHED_PROCESS 会让子控制台程序各自新开可见窗口——踩过）
        kwargs["creationflags"] = subprocess.CREATE_NO_WINDOW | subprocess.CREATE_NEW_PROCESS_GROUP
    proc = subprocess.Popen([py(), "-m", "jiuwenswarm.start_services", "app"], **kwargs)
    log.close()
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        if proc.poll() is not None and not (common.port_open(gw) and common.port_open(ag)):
            tail = ""
            try:
                tail = log_path.read_text(encoding="utf-8", errors="replace")[-1200:]
            except Exception:
                pass
            raise SystemExit(f"[jiuwen] 服务启动失败（exit={proc.returncode}）；日志末尾:\n{tail}")
        if common.port_open(gw) and common.port_open(ag):
            return
        time.sleep(1.0)
    raise SystemExit(f"[jiuwen] 服务未在 {timeout_s:.0f}s 内就绪（gateway={gw} agent={ag}；见 {log_path}）")


def stop_services(home: Path, ports: dict[str, int], *, timeout_s: float = 45.0) -> bool:
    """停服务：官方 --stop default；仍占端口则按 .instance.pid 收进程树。返回端口是否已清空。"""
    gw, ag = ports["gateway"], ports["agent_server"]
    if not common.port_open(gw) and not common.port_open(ag):
        return True
    try:
        subprocess.run(
            [py(), "-m", "jiuwenswarm.start_services", "--stop", "default"],
            cwd=str(home), env=_env_for_home(home, _port_env(ports)),
            stdin=subprocess.DEVNULL, capture_output=True, text=True,
            encoding="utf-8", errors="replace", timeout=60,
        )
    except Exception:
        pass
    deadline = time.time() + timeout_s
    while time.time() < deadline:
        if not common.port_open(gw) and not common.port_open(ag):
            return True
        time.sleep(1.0)
    # 兜底：按 pid 文件收进程树（taskkill /T /F）
    pidf = home / ".instance.pid"
    if pidf.exists():
        try:
            import json
            pid = int(json.loads(pidf.read_text(encoding="utf-8")).get("pid", 0))
        except Exception:
            pid = 0
        if pid and _pid_alive(pid):
            subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"],
                           capture_output=True, text=True, timeout=30)
    time.sleep(3)
    return not common.port_open(gw) and not common.port_open(ag)
