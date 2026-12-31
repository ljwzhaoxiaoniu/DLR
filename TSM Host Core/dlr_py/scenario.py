"""场景准备（三宿主共用）：题目解析 / 操作层（AGENTS.md）/ run 目录布局 / 数据面 MCP / 判分收尾。

宿主只负责「把 MCP 工具挂给 agent、跑题、写原生事件」；本模块负责让三宿主产出同一种
run 目录布局，并让评测入口（tsm grade / DAB score.py / COB grade.sh）原样可吃：

  birdminidev    <round>/raw/<stamp>_<qid>_dlr.ndjson            → tsm grade --run <round>
  dataagentbench <out>/<dataset>/query<qid>/<stamp>_<key>/       → score.py（WSL）→ score.json
  cloudopsbench  <round>/raw/<stamp>_<key>/{meta.yml,*.ndjson}   → tsm grade --run <round>

环境变量来自 TSM Host Core/dlr-env.sh（先 source 再跑宿主）。
"""
from __future__ import annotations

import contextlib
import json
import os
import shutil
import subprocess
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Iterator

from . import common, emit

ROOT = common.ROOT


@dataclass
class Spec:
    scenario: str
    profile: str
    qid: str
    key: str
    question: str                 # 题面正文（不含 "Question: " 前缀）
    system_prompt: str            # 操作层（AGENTS.md；COB 含答案契约）
    run_dir: Path                 # 本次 run 的产物目录
    round_dir: Path               # 评测入口（tsm grade / grade.sh）吃的目录
    ndjson_path: Path             # 归一后的 dsh 形状 ndjson
    native_path: Path             # 宿主原生事件日志（取证 / 可重归一）
    err_path: Path
    state_path: Path              # 按题状态文件（断点续跑：done=true 的题批跑跳过）
    mcp_url: str                  # 语义 MCP 端点（COB 按系统绑定）
    semantic_tools: list[str]
    data_tools: dict[str, Any] | None   # 数据面 MCP 连接描述（宿主按此建客户端）
    meta: dict[str, Any] = field(default_factory=dict)
    stamp: str = ""

    @property
    def prompt(self) -> str:
        return f"Question: {self.question}"


def _scenario_dir(name: str) -> Path:
    """场景目录：TSM_SCENARIO_DIR（dlr-env 解析：仓库目录或已安装场景包）> 仓库内 scenarios/<name>。"""
    d = common.env("TSM_SCENARIO_DIR")
    if d and Path(d).is_dir():
        return Path(d)
    return ROOT / "scenarios" / name


def _dab_file(rel_env: str, default_rel: str) -> Path:
    """DAB 场景包内文件（eval/*.py）：env 覆盖 > 场景目录 > 仓库相对路径。"""
    v = common.env(rel_env)
    if v:
        p = Path(v)
        if p.is_absolute() and p.exists():
            return p
        p2 = ROOT / v
        if p2.exists():
            return p2
    sd = _scenario_dir("dataagentbench")
    p3 = sd / default_rel
    return p3 if p3.exists() else ROOT / "scenarios" / "dataagentbench" / default_rel


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def _write_json(path: Path, obj: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def _write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    # newline="\n"：固定 LF（Windows 下 write_text 默认把 \n 翻成 \r\n，会让按行正则解析的
    # 下游适配器（如 COB convert.mjs 的 readMeta）失配）
    path.write_text(text, encoding="utf-8", newline="\n")


def normalize_cob_system(system: str) -> tuple[str, str]:
    """→ (system 名 boutique|train-ticket, 目录名 boutique|trainticket)"""
    s = (system or "").strip().lower()
    if s in ("boutique", "onlineboutique", "online-boutique"):
        return "boutique", "boutique"
    if s in ("train-ticket", "trainticket"):
        return "train-ticket", "trainticket"
    raise SystemExit(f"[scenario] system 只支持 boutique | train-ticket（收到: {system}）")


def _default_out_root(host: str, scenario: str) -> Path:
    return ROOT / "tmp_scripts" / f"{host}_runs" / scenario / f"{common.stamp_now()}_{scenario}"


def state_path_of(scenario: str, out: str | Path, *, qid: str = "", dataset: str = "",
                  system: str = "", category: str = "", case: str = "") -> Path:
    """按题状态文件路径（不依赖 prepare；批跑器断点续跑用）。与各 _prepare_* 的 state_path 一致。

    birdminidev    <out>/raw/<qid>.state.json
    dataagentbench <out>/<dataset>/query<qid>/<dataset>-q<qid>.state.json
    cloudopsbench  <out>/raw/<sys_dir>-<category>-<case>.state.json
    """
    out_dir = Path(out).resolve()
    if scenario == "birdminidev":
        if not qid:
            raise SystemExit("[scenario] birdminidev 需要 qid")
        return out_dir / "raw" / f"{qid}.state.json"
    if scenario == "dataagentbench":
        if not dataset or not qid:
            raise SystemExit("[scenario] dataagentbench 需要 dataset 与 qid")
        ds_lc = dataset.lower()
        return out_dir / ds_lc / f"query{qid}" / f"{ds_lc}-q{qid}.state.json"
    if scenario == "cloudopsbench":
        if not system or not category or not (case or qid):
            raise SystemExit("[scenario] cloudopsbench 需要 system / category / case")
        _, sys_dir = normalize_cob_system(system)
        return out_dir / "raw" / f"{sys_dir}-{category}-{case or qid}.state.json"
    raise SystemExit(f"[scenario] 不支持的场景: {scenario}")


def _write_json_atomic(path: Path, obj: Any) -> None:
    tmp = path.parent / (path.name + ".tmp")
    tmp.parent.mkdir(parents=True, exist_ok=True)
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(tmp, path)


def prepare(
    scenario: str,
    *,
    host: str = "host",
    qid: str = "",
    out: str = "",
    dataset: str = "",
    system: str = "",
    category: str = "",
    case: str = "",
    stamp: str = "",
) -> Spec:
    """按场景解析题面、装配操作层、建 run 目录、写 run_config / meta.yml / instructions。"""
    scenario = scenario or common.env("DLR_SCENARIO")
    if not scenario:
        raise SystemExit("[scenario] 缺场景名（--scenario 或 DLR_SCENARIO）")
    stamp = stamp or common.stamp_now()
    profile = common.env("DLR_PROFILE", "table")
    tools = common.csv_list(common.env("DLR_TOOLS"))
    mcp_url = common.env("TSM_MCP_URL")

    if scenario == "birdminidev":
        return _prepare_bird(host, qid, out, stamp, profile, tools, mcp_url)
    if scenario == "dataagentbench":
        return _prepare_dab(host, qid, out, dataset, stamp, profile, tools, mcp_url)
    if scenario == "cloudopsbench":
        return _prepare_cob(host, qid, out, system, category, case, stamp, profile, tools, mcp_url)
    raise SystemExit(f"[scenario] 不支持的场景: {scenario}")


# ── birdminidev ─────────────────────────────────────────────────────────
def _prepare_bird(host: str, qid: str, out: str, stamp: str, profile: str,
                  tools: list[str], mcp_url: str) -> Spec:
    if not qid:
        raise SystemExit("[scenario] birdminidev 需要 --qid")
    ds_root = Path(common.env("TSM_DATASET_DIR", str(ROOT)))
    qfile = ds_root / common.env("DLR_QUESTIONS_FILE", "MINIDEV_sqlite/mini_dev_sqlite.json")
    if not qfile.exists():
        raise SystemExit(f"[scenario] 找不到题目文件: {qfile}（检查 TSM_DATASET_DIR）")
    qs = json.loads(qfile.read_text(encoding="utf-8"))
    q = next((x for x in qs if str(x.get("question_id")) == str(qid)), None)
    if q is None:
        raise SystemExit(f"[scenario] 题号不存在: {qid}")
    round_dir = Path(out) if out else _default_out_root(host, "birdminidev")
    round_dir = round_dir.resolve()
    raw = round_dir / "raw"
    raw.mkdir(parents=True, exist_ok=True)
    ndjson = raw / f"{stamp}_{qid}_dlr.ndjson"
    native = round_dir / "native" / f"{stamp}_{qid}_{host}.jsonl"
    agents = _read(Path(common.env("DLR_AGENTS_MD")))
    return Spec(
        scenario="birdminidev", profile=profile, qid=str(qid), key=f"q{qid}",
        question=str(q.get("question", "")), system_prompt=agents,
        run_dir=round_dir, round_dir=round_dir, ndjson_path=ndjson, native_path=native,
        err_path=raw / f"{stamp}_{qid}_dlr.err",
        state_path=raw / f"{qid}.state.json",
        mcp_url=mcp_url, semantic_tools=tools, data_tools=None,
        meta={"db_id": q.get("db_id", ""), "question_file": str(qfile)}, stamp=stamp,
    )


# ── dataagentbench ──────────────────────────────────────────────────────
def _find_dab_query_dir(dab_dir: Path, dataset_lc: str) -> Path:
    for d in dab_dir.iterdir():
        if d.is_dir() and d.name.lower() == f"query_{dataset_lc}":
            return d
    raise SystemExit(f"[scenario] 找不到 query_{dataset_lc} 目录（DAB_DIR={dab_dir}）")


def _prepare_dab(host: str, qid: str, out: str, dataset: str, stamp: str, profile: str,
                 tools: list[str], mcp_url: str) -> Spec:
    if not dataset or not qid:
        raise SystemExit("[scenario] dataagentbench 需要 --dataset 与 --qid")
    dab_dir = Path(common.env("DAB_DIR"))
    if not common.env("DAB_DIR") or not dab_dir.is_dir():
        raise SystemExit("[scenario] 找不到 DAB 检出（设 DAB_DIR）")
    ds_lc = dataset.lower()
    qdir = _find_dab_query_dir(dab_dir, ds_lc) / f"query{qid}"
    qfile = qdir / "query.json"
    if not qfile.exists():
        raise SystemExit(f"[scenario] 找不到 query.json: {qfile}")
    x = json.loads(qfile.read_text(encoding="utf-8"))
    question = x if isinstance(x, str) else str((x or {}).get("query") or "")
    if not question.strip():
        raise SystemExit(f"[scenario] query.json 为空: {qfile}")

    key = f"{ds_lc}-q{qid}"
    base_root = Path(out).resolve() if out else _default_out_root(host, "dataagentbench").resolve()
    base = base_root / ds_lc / f"query{qid}"
    base.mkdir(parents=True, exist_ok=True)
    run_dir = base / f"{stamp}_{key}"
    n = 1
    while run_dir.exists():  # 同秒并发同一题也不覆盖（与 dsh_dab 同规）
        run_dir = base / f"{stamp}_{key}_{n}"
        n += 1
    run_dir.mkdir(parents=True)

    distro = common.env("DAB_WSL_DISTRO")
    py_wsl = common.env("DAB_PY_WSL")
    if not distro or not py_wsl:
        raise SystemExit(
            "[scenario] 缺 DAB_WSL_DISTRO / DAB_PY_WSL（在 TSM Host Core/config/scenarios/dataagentbench.env "
            "或 dlr.local.env 配置 WSL 发行版名与其中 DAB 的 python 路径）"
        )
    server_wsl = common.to_wsl(_dab_file("DAB_MCP_SERVER_REL", "eval/dab_mcp_server.py"))
    yaml_wsl = common.to_wsl(_scenario_dir("dataagentbench") / "sources" / "configs" / "DLR" / f"{ds_lc}.yaml")
    run_config = {
        "dataset": ds_lc, "query_id": int(qid), "query_dir_wsl": common.to_wsl(qdir),
        "dab_dir_wsl": common.to_wsl(dab_dir), "dlr_yaml_wsl": yaml_wsl,
        "run_dir_wsl": common.to_wsl(run_dir), "arm": "dlr", "no_list_db": True,
        "execute_python_timeout": int(common.env("DAB_PYTHON_TIMEOUT", "600")),
        "sql_timeout": int(common.env("DAB_SQL_TIMEOUT", "60")),
        "docker_image": common.env("DAB_DOCKER_IMAGE", "python-data:3.12"),
    }
    _write_json(run_dir / "run_config.json", run_config)
    agents = _read(Path(common.env("DLR_AGENTS_MD")))
    _write_text(run_dir / "instructions.md", agents)

    data_tools = {
        "name": "dab-tools", "transport": "stdio",
        "command": "wsl.exe",
        "args": ["-d", distro, "-e", py_wsl, server_wsl, "--run-config", common.to_wsl(run_dir / "run_config.json")],
        "cwd": None, "env": None,
        "tool_call_timeout_ms": 660000,
    }
    return Spec(
        scenario="dataagentbench", profile=profile, qid=str(qid), key=key,
        question=question, system_prompt=agents,
        run_dir=run_dir, round_dir=run_dir,
        ndjson_path=run_dir / f"{key}_dlr.ndjson",
        native_path=run_dir / f"{key}_{host}.native.jsonl",
        err_path=run_dir / f"{key}_dlr.err",
        state_path=base / f"{key}.state.json",
        mcp_url=mcp_url, semantic_tools=tools, data_tools=data_tools,
        meta={"dataset": ds_lc, "query_id": int(qid), "query_dir": str(qdir),
              "dab_dir": str(dab_dir), "distro": distro, "py_wsl": py_wsl,
              "query_dir_wsl": common.to_wsl(qdir), "dab_dir_wsl": common.to_wsl(dab_dir),
              "run_dir_wsl": common.to_wsl(run_dir), "yaml_wsl": yaml_wsl},
        stamp=stamp,
    )


def dab_score(spec: Spec) -> tuple[int, dict[str, Any] | None]:
    """WSL 上游 validate.py 判分 → score.json（与 dsh_dab/run_one.sh 同口径、同参数）。"""
    score_py_wsl = common.to_wsl(_dab_file("DAB_SCORE_REL", "eval/score.py"))
    rd_wsl = common.to_wsl(spec.run_dir)
    cmd = [
        "wsl.exe", "-d", spec.meta["distro"], "-e", spec.meta["py_wsl"], score_py_wsl,
        "--run-dir", rd_wsl, "--dab-dir", spec.meta["dab_dir_wsl"],
        "--dataset", spec.meta["dataset"], "--query-id", str(spec.meta["query_id"]),
        "--query-dir", f"query{spec.meta['query_id']}",
        "--ndjson", f"{rd_wsl}/{spec.key}_dlr.ndjson",
        "--answer-file", f"{rd_wsl}/answer.txt",
        "--out", f"{rd_wsl}/score.json",
    ]
    r = common.run(cmd, timeout=600)
    _write_text(spec.run_dir / "score.log", (r.stdout or "") + (r.stderr or ""))
    sp = spec.run_dir / "score.json"
    score = None
    if sp.exists():
        try:
            score = json.loads(sp.read_text(encoding="utf-8"))
        except Exception:
            score = None
    return r.returncode, score


# ── cloudopsbench ───────────────────────────────────────────────────────
def _cob_py() -> str:
    """COB 运行期解释器（cloudopsbench_mcp / runtime.contracts）：只从配置读，代码不写死路径。"""
    py = common.env("COB_PY")
    if not py:
        raise SystemExit(
            "[scenario] 未配置 COB_PY（在 TSM Host Core/config/scenarios/cloudopsbench.env 或 dlr.local.env "
            "设 COB_PY=<解释器绝对路径>）"
        )
    if not Path(py).exists():
        raise SystemExit(f"[scenario] 找不到 COB_PY 解释器: {py}（见 TSM Host Core/config/scenarios/cloudopsbench.env）")
    return py


def cob_instructions(agents_md: Path, sys_name: str) -> str:
    """静态 AGENTS.md + 上游答案契约原文（逐字）+ 本环境提交适配（同 dsh_cob/run_one.sh）。"""
    cob_dir = Path(common.env("COB_DIR"))
    py = _cob_py()
    r = common.run(
        [py, "-c", f"from runtime.contracts import build_expected_output; print(build_expected_output('{sys_name}'))"],
        cwd=cob_dir / "agents" / "cloudops_agent", timeout=120,
    )
    if r.returncode != 0:
        raise SystemExit(f"[scenario] build_expected_output 失败: {r.stderr[-500:]}")
    contract = (r.stdout or "").rstrip("\n")
    adapter = (
        "**提交方式（本环境适配，硬性）**：本组合没有 `Submit` 工具——上面契约中「Submit 的 Action Input」="
        "你的**最终回答**。最终回答**必须以一个 ```json 代码块收尾**，代码块内容 = 契约规定格式的 JSON 对象"
        "（`key_evidence_summary` + `top_3_predictions` 三条，字段名逐字）；诊断报告正文写在代码块之前。"
        "**没有这个 JSON 代码块 = 交付失败。**"
    )
    return (
        _read(agents_md).rstrip("\n")
        + "\n\n---\n\n## 答案契约（Cloud-OpsBench 原文，逐字附上）\n\n"
        + contract
        + "\n\n---\n\n"
        + adapter
        + "\n"
    )


def _prepare_cob(host: str, qid: str, out: str, system: str, category: str, case: str,
                 stamp: str, profile: str, tools: list[str], mcp_url: str) -> Spec:
    case_id = case or qid
    if not system or not category or not case_id:
        raise SystemExit("[scenario] cloudopsbench 需要 --system --category --case")
    sys_name, sys_dir = normalize_cob_system(system)
    cob_dir = Path(common.env("COB_DIR"))
    if not common.env("COB_DIR") or not cob_dir.is_dir():
        raise SystemExit("[scenario] 找不到 Cloud-OpsBench 检出（设 COB_DIR）")
    case_dir = cob_dir / "benchmark" / sys_dir / category / str(case_id)
    if not case_dir.is_dir():
        raise SystemExit(f"[scenario] 案例目录不存在: {case_dir}")
    md = json.loads(_read(case_dir / "metadata.json"))
    query = str(md.get("query") or "")
    if not query.strip():
        raise SystemExit(f"[scenario] metadata.json 无 query: {case_dir}")
    ns = str(md.get("namespace") or "") or sys_name
    question = (
        f"The Kubernetes environment in namespace `{ns}` is experiencing a fault. "
        f"A high-level symptom has been reported: '{query}'. Diagnose the root cause of this incident."
    )
    key = f"{sys_dir}-{category}-{case_id}"
    round_dir = Path(out).resolve() if out else _default_out_root(host, "cloudopsbench").resolve()
    run_dir = round_dir / "raw" / f"{stamp}_{key}"
    run_dir.mkdir(parents=True, exist_ok=True)
    instructions = cob_instructions(Path(common.env("DLR_AGENTS_MD")), sys_name)
    _write_text(run_dir / "instructions.md", instructions)
    shutil.copyfile(case_dir / "metadata.json", run_dir / "case_metadata.json")

    # 语义端点按系统绑定：/mcp/<sysDir>（L1/L2/L3 同作用域）
    base = common.env("TSM_MCP_URL").rstrip("/")
    bound_url = f"{base}/{sys_dir}"
    bench_url = common.env("COB_MCP_URL", "http://127.0.0.1:8000/mcp")

    data_tools = {
        "name": "cloudops-tools", "transport": "http",
        "url": bench_url, "tool_call_timeout_ms": 60000,
    }
    return Spec(
        scenario="cloudopsbench", profile=profile, qid=str(case_id), key=key,
        question=question, system_prompt=instructions,
        run_dir=run_dir, round_dir=round_dir, ndjson_path=run_dir / f"{key}_dlr.ndjson",
        native_path=run_dir / f"{key}_{host}.native.jsonl",
        err_path=run_dir / f"{key}_dlr.err",
        state_path=round_dir / "raw" / f"{key}.state.json",
        mcp_url=bound_url, semantic_tools=tools, data_tools=data_tools,
        meta={"system": sys_name, "sys_dir": sys_dir, "category": category, "case": str(case_id),
              "ns": ns, "query": query, "case_dir": str(case_dir),
              "bench_port": int(common.env("COB_MCP_PORT", "8000")), "bench_url": bench_url},
        stamp=stamp,
    )


@contextlib.contextmanager
def cob_bench_mcp(spec: Spec, *, timeout_s: float = 25.0) -> Iterator[None]:
    """起基准诊断 MCP（cloudopsbench_mcp，一题一进程，:COB_MCP_PORT）；退出即收尸。"""
    port = int(spec.meta["bench_port"])
    if common.port_open(port):
        raise SystemExit(f"[scenario] 端口 {port} 被占用（多为上一题未收尸的基准 MCP）")
    cob_dir = Path(common.env("COB_DIR"))
    py = _cob_py()
    log = (spec.run_dir / "bench_mcp.log").open("w", encoding="utf-8")
    env = {
        "CLOUDOPSBENCH_CASE_PATH": spec.meta["case_dir"],
        "CLOUDOPSBENCH_SYSTEM": spec.meta["system"],
        "CLOUDOPSBENCH_FAULT_CATEGORY": spec.meta["category"],
        "CLOUDOPSBENCH_RUN_ID": f"{spec.stamp}-{spec.key}",
        "CLOUDOPSBENCH_TRACE_PATH": str(spec.run_dir / "mcp.jsonl"),
    }
    full = os.environ.copy()
    full.update(env)
    proc = subprocess.Popen(
        [py, "-m", "cloudopsbench_mcp"], cwd=str(cob_dir), env=full,
        stdin=subprocess.DEVNULL, stdout=log, stderr=subprocess.STDOUT,
    )
    try:
        ok = common.wait_port(port, timeout_s=timeout_s)
        if not ok:
            raise SystemExit(f"[scenario] 基准诊断 MCP 未在 {timeout_s:.0f}s 内就绪（见 {spec.run_dir / 'bench_mcp.log'}）")
        yield
    finally:
        try:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
        except Exception:
            pass
        log.close()


def write_cob_meta(spec: Spec, rc: int) -> None:
    meta = spec.meta
    text = (
        f"system: {meta['system']}\ncategory: {meta['category']}\ncase: {meta['case']}\n"
        f"query: {meta['query']}\nrc: {rc}\nstamp: {spec.stamp}\n"
        f"session_dir: {spec.run_dir}\ntsm_mcp: {spec.mcp_url}\nbench_mcp: {meta['bench_url']}\n"
    )
    _write_text(spec.run_dir / "meta.yml", text)


def is_done(spec: Spec, rc: int, score_rc: int = -1) -> bool:
    """该题是否「跑完且可用」：rc==0 + 产物落盘（DAB 另需 score.json）。断点续跑只跳过 done=true 的题。"""
    if rc != 0:
        return False
    if spec.scenario == "dataagentbench":
        return score_rc == 0 and (spec.run_dir / "score.json").exists()
    try:
        return spec.ndjson_path.exists() and spec.ndjson_path.stat().st_size > 0
    except OSError:
        return False


def write_manifest(spec: Spec, *, host: str, model: str, rc: int, score_rc: int = -1,
                   timeout_sec: int = 0, extra: dict[str, Any] | None = None) -> None:
    man = {
        "host": host, "scenario": spec.scenario, "qid": spec.qid, "key": spec.key,
        "stamp": spec.stamp, "model": model, "mcp_url": spec.mcp_url,
        "rc": rc, "score_rc": score_rc, "timeout_sec": timeout_sec,
        "finished": common.now_iso(),
        "native_log": str(spec.native_path), "ndjson": str(spec.ndjson_path),
    }
    if spec.meta:
        man.update({k: v for k, v in spec.meta.items() if isinstance(v, (str, int, float, bool))})
    if extra:
        man.update(extra)
    # 多题共享轮次目录的场景（bird 的 run_dir == round_dir）manifest 按题命名，避免互相覆盖
    if spec.run_dir == spec.round_dir:
        dest = spec.native_path.parent / f"{spec.native_path.stem}.manifest.json"
    else:
        dest = spec.run_dir / "manifest.json"
    done = is_done(spec, rc, score_rc)
    man["done"] = done
    _write_json_atomic(dest, man)
    # 按题状态文件（批跑断点续跑读它）：一题一份、按 qid/key 命名，不随 stamp 变
    state = dict(man)
    state["state_path"] = str(spec.state_path)
    _write_json_atomic(spec.state_path, state)
