#!/usr/bin/env python3
"""DataAgentBench data-plane MCP server (dab-tools).

Runs inside WSL (dabench Python) and is spawned over stdio by dsh via wsl.exe.
Tools exposed to the agent:
  - query_db(db_name, query)     read-only SQL / Mongo query (DLR L1 allowlist + guards)
  - execute_python(code)         pandas/pyarrow sandbox (Docker python-data:3.12, no network)
  - return_answer(answer)        the ONLY submission channel (writes answer.txt)
  - list_db(db_name)             bare arm only (disabled with --no-list-db)

State (storage keys var_1..N, tool trace, answer) is persisted under the run dir so a
fresh server process (dsh MCP startup probe / reconnect) sees the same state.
All logs go to stderr / run_dir/mcp_server.log — stdout is the JSON-RPC channel.
"""
from __future__ import annotations

import argparse
import ast
import datetime as _dt
import decimal as _decimal
import json
import logging
import os
import re
import subprocess
import sys
import time
import traceback
from pathlib import Path

import yaml
from mcp.server.mcpserver import MCPServer

PREVIEW_LENGTH = 10000
DEFAULT_SQL_TIMEOUT = 60
DEFAULT_PYTHON_TIMEOUT = 600


def _localize_db_path(path: str) -> str:
    """Prefer a fast WSL ext4 mirror of query_dataset files (DAB_LOCAL_MIRROR, default
    /opt/dab-datasets). SQLite/DuckDB on /mnt/d (drvfs) does many small reads and is
    >10x slower; reading from ext4 keeps full scans inside the SQL timeout."""
    mirror = os.environ.get("DAB_LOCAL_MIRROR", "/opt/dab-datasets")
    if not mirror or not os.path.isdir(mirror):
        return path
    m = re.search(r"(?:^|/)DataAgentBench/(query_[^/]+)/query_dataset/(.+)$", str(path))
    if not m:
        return path
    cand = os.path.join(mirror, m.group(1), m.group(2))
    try:
        # guard against a partial copy: only use the mirror when sizes match
        if os.path.exists(cand) and os.path.getsize(cand) == os.path.getsize(path):
            return cand
    except OSError:
        pass
    return path

# ── run config / state ───────────────────────────────────────────────────────


class RunContext:
    def __init__(self, config_path: str):
        self.config_path = os.path.abspath(config_path)
        with open(self.config_path, encoding="utf-8") as f:
            self.cfg = json.load(f)
        self.dataset = str(self.cfg.get("dataset", ""))
        self.query_id = int(self.cfg.get("query_id", 0))
        self.query_dir = Path(self.cfg["query_dir_wsl"])
        self.dab_dir = Path(self.cfg["dab_dir_wsl"])
        self.dlr_yaml = Path(self.cfg["dlr_yaml_wsl"]) if self.cfg.get("dlr_yaml_wsl") else None
        self.run_dir = Path(self.cfg["run_dir_wsl"])
        self.arm = str(self.cfg.get("arm", "dlr"))
        self.no_list_db = bool(self.cfg.get("no_list_db", self.arm == "dlr"))
        self.sql_timeout = int(self.cfg.get("sql_timeout", DEFAULT_SQL_TIMEOUT))
        self.python_timeout = int(self.cfg.get("execute_python_timeout", DEFAULT_PYTHON_TIMEOUT))
        self.docker_image = str(self.cfg.get("docker_image", "python-data:3.12"))

        self.exec_dir = self.run_dir / "exec_tool_work_dir"
        self.file_storage = self.exec_dir / "file_storage"
        self.state_path = self.run_dir / "mcp_state.json"
        self.tool_log = self.run_dir / "tool_calls.jsonl"
        self.answer_path = self.run_dir / "answer.txt"

        self.exec_dir.mkdir(parents=True, exist_ok=True)
        self.file_storage.mkdir(parents=True, exist_ok=True)

        self.state = self._load_state()
        self.db_cfg_dir = self.query_dir.parent  # .../query_<dataset>
        self.db_clients = self._load_db_clients()
        self.allow = self._load_l1_allowlist()

    def _load_state(self) -> dict:
        if self.state_path.exists():
            try:
                st = json.loads(self.state_path.read_text(encoding="utf-8"))
                st.setdefault("seq", 0)
                st.setdefault("storage", {})
                st.setdefault("answered", False)
                return st
            except Exception:
                pass
        return {"seq": 0, "storage": {}, "answered": False}

    def save_state(self) -> None:
        tmp = self.state_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.state, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, self.state_path)

    def _load_db_clients(self) -> dict:
        cfg = self.db_cfg_dir / "db_config.yaml"
        if not cfg.exists():
            return {}
        data = yaml.safe_load(cfg.read_text(encoding="utf-8")) or {}
        clients = data.get("db_clients", {}) or {}
        # resolve relative paths against the query_<dataset> directory (same as upstream load_db_clients)
        for c in clients.values():
            for key in ("db_path", "dump_folder", "sql_file"):
                if key in c and c[key] and not os.path.isabs(str(c[key])):
                    c[key] = str((self.db_cfg_dir / str(c[key])).resolve())
            if c.get("db_path"):
                c["db_path"] = _localize_db_path(c["db_path"])
        return clients

    def _load_l1_allowlist(self) -> dict | None:
        """L1 YAML → {db_name: {"tables": set, "patterns": [regex]}}; None = no YAML (no restriction)."""
        if not self.dlr_yaml or not self.dlr_yaml.exists():
            return None
        try:
            doc = yaml.safe_load(self.dlr_yaml.read_text(encoding="utf-8")) or {}
        except Exception:
            return None
        allow: dict[str, dict] = {}
        for le in doc.get("logical_entities", []) or []:
            for pe in le.get("physical_entities", []) or []:
                tid = pe.get("physical_table_id")
                if not tid or "." not in str(tid):
                    continue
                db, table = str(tid).split(".", 1)
                slot = allow.setdefault(db, {"tables": set(), "patterns": []})
                if "<" in table or "{" in table:
                    # template family (e.g. stocktrade_database.<ticker>)
                    parts = re.split(r"(<[^<>]+>|\{[^{}]+\})", table)
                    pat = "".join(
                        ".+" if re.fullmatch(r"<[^<>]+>|\{[^{}]+\}", p) else re.escape(p)
                        for p in parts
                    )
                    slot["patterns"].append(re.compile(f"^{pat}$"))
                else:
                    slot["tables"].add(table.lower())
        return allow


CTX: RunContext | None = None
LOG = logging.getLogger("dab-mcp")


def jsonable(v):
    if v is None or isinstance(v, (str, int, float, bool)):
        return v
    if isinstance(v, (_dt.datetime, _dt.date, _dt.time)):
        return v.isoformat()
    if isinstance(v, _decimal.Decimal):
        return float(v)
    if isinstance(v, bytes):
        try:
            return v.decode("utf-8")
        except Exception:
            return v.hex()
    if isinstance(v, dict):
        return {str(k): jsonable(x) for k, x in v.items()}
    if isinstance(v, (list, tuple, set)):
        return [jsonable(x) for x in v]
    try:
        import pandas as _pd

        if isinstance(v, (_pd.Timestamp, _pd.Timedelta)):
            return str(v)
        if v is _pd.NA:
            return None
    except Exception:
        pass
    # bson ObjectId etc.
    if type(v).__name__ == "ObjectId":
        return str(v)
    return str(v)


# ── result storage / response templates (mirror upstream DataAgent) ──────────


def _success_content(tool: str, key: str, serialized: str, value) -> str:
    if len(serialized) > PREVIEW_LENGTH:
        return (
            f"\nThe tool {tool} was executed successfully.\n\n"
            f"The result is too large, so it is stored in a file. The file path is stored under key:\n"
            f"{key}\n\n"
            f"The preview (first {PREVIEW_LENGTH} characters) of the result is:\n"
            f"{serialized[:PREVIEW_LENGTH]}"
        )
    return (
        f"\nThe tool {tool} was executed successfully.\n\n"
        f"The result is stored under key:\n{key}\n\n"
        f"The result is:\n{serialized}"
    )


def _fail_content(tool: str, msg: str) -> str:
    s = str(msg)
    if len(s) > PREVIEW_LENGTH:
        s = s[:PREVIEW_LENGTH] + "\n... (too long, truncated)"
    return f"\nThe tool {tool} execution failed. The error message is:\n{s}"


def store_result(tool: str, result) -> str:
    assert CTX is not None
    CTX.state["seq"] += 1
    n = CTX.state["seq"]
    key = f"var_{n}"
    serialized = json.dumps(jsonable(result), ensure_ascii=False)
    if len(serialized) > PREVIEW_LENGTH:
        rel = f"file_storage/{key}.json"
        (CTX.exec_dir / rel).write_text(json.dumps(jsonable(result), ensure_ascii=False, indent=2), encoding="utf-8")
        CTX.state["storage"][key] = rel
    else:
        CTX.state["storage"][key] = jsonable(result)
    CTX.save_state()
    return _success_content(tool, key, serialized, result)


def log_tool(name: str, args: dict, ok: bool, elapsed: float, preview: str, extra: dict | None = None) -> None:
    assert CTX is not None
    entry = {
        "ts": _dt.datetime.now().isoformat(timespec="seconds"),
        "tool": name,
        "args": args,
        "ok": ok,
        "time": round(elapsed, 3),
        "preview": preview[:2000],
    }
    if extra:
        entry.update(extra)
    with open(CTX.tool_log, "a", encoding="utf-8") as f:
        f.write(json.dumps(jsonable(entry), ensure_ascii=False) + "\n")


# ── SQL guards ───────────────────────────────────────────────────────────────

_BANNED_PATTERNS = [
    r"\bPRAGMA\b",
    r"\bsqlite_master\b",
    r"\bsqlite_schema\b",
    r"\bsqlite_temp_master\b",
    r"\binformation_schema\b",
    r"\bpg_catalog\b",
    r"\bpg_class\b",
    r"\bpg_tables\b",
    r"\bpg_read_file\b",
    r"\bpg_ls_dir\b",
    r"\bDESCRIBE\b",
    r"\bEXPLAIN\b",
    r"\bATTACH\b",
    r"\bDETACH\b",
    r"\bCOPY\b",
    r"\bINSTALL\b",
    r"\bLOAD\s+EXTENSION\b",
    r"\bINSERT\b",
    r"\bUPDATE\b",
    r"\bDELETE\b",
    r"\bDROP\b",
    r"\bCREATE\b",
    r"\bALTER\b",
    r"\bTRUNCATE\b",
    r"\bREPLACE\s+INTO\b",
    r"\bMERGE\b",
    r"\bCALL\b",
    r"\bDO\b",
    r"\bGRANT\b",
    r"\bREVOKE\b",
    r"\bVACUUM\b",
    r"\bread_csv(_auto)?\s*\(",
    r"\bread_parquet\s*\(",
    r"\bread_json(_auto)?\s*\(",
    r"\bread_text\s*\(",
    r"\bread_blob\s*\(",
    r"\bparquet_scan\s*\(",
    r"\bcsv_scan\s*\(",
    r"\bglob\s*\(",
    r"\bSELECT\s+(?:DISTINCT\s+)?(?:[A-Za-z_]\w*\.)?\*",
    r"\bSHOW\s+(?:TABLES|DATABASES|COLUMNS|ALL|SEARCH_PATH)\b",
]


def strip_sql_literals(sql: str) -> str:
    """Replace single-quoted string literals with '' and strip comments (for guard matching)."""
    out = []
    i, n = 0, len(sql)
    while i < n:
        ch = sql[i]
        if ch == "'":
            out.append("''")
            i += 1
            while i < n:
                if sql[i] == "'":
                    if i + 1 < n and sql[i + 1] == "'":
                        i += 2
                        continue
                    i += 1
                    break
                i += 1
            continue
        if ch == "-" and i + 1 < n and sql[i + 1] == "-":
            while i < n and sql[i] != "\n":
                i += 1
            out.append(" ")
            continue
        if ch == "/" and i + 1 < n and sql[i + 1] == "*":
            i += 2
            while i + 1 < n and not (sql[i] == "*" and sql[i + 1] == "/"):
                i += 1
            i += 2
            out.append(" ")
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def extract_table_refs(sql: str) -> list[str]:
    """Extract table identifiers referenced after FROM / JOIN (recursing into CTE/subqueries)."""
    import sqlparse
    from sqlparse import tokens as T

    refs: list[str] = []

    def add_identifier(tok):
        from sqlparse.sql import Identifier, IdentifierList, Function

        if isinstance(tok, IdentifierList):
            for t in tok.get_identifiers():
                add_identifier(t)
            return
        if isinstance(tok, Function):
            refs.append("__FUNC__:" + str(tok.get_name()))
            return
        if isinstance(tok, Identifier):
            name = tok.get_real_name() or tok.get_name()
            if name:
                refs.append(name)
            return
        if tok.ttype in T.Name or tok.ttype in T.Name.Builtin:
            refs.append(str(tok.value))

    def scan(seq):
        from sqlparse.sql import Comment

        tokens = [t for t in seq if not t.is_whitespace and not isinstance(t, Comment)]
        i = 0
        while i < len(tokens):
            tok = tokens[i]
            norm = str(getattr(tok, "normalized", "") or "").upper()
            if norm in ("FROM", "JOIN"):
                j = i + 1
                if j < len(tokens):
                    nt = tokens[j]
                    if getattr(nt, "tokens", None):
                        from sqlparse.sql import Parenthesis

                        if isinstance(nt, Parenthesis):
                            scan(nt.tokens)
                        else:
                            add_identifier(nt)
                            # CTE identifier contains subquery tokens too
                            if not isinstance(nt, (type(None),)) and hasattr(nt, "get_name") and "SELECT" in str(nt.value).upper():
                                scan(nt.tokens)
                    else:
                        add_identifier(nt)
                i = j
                continue
            if hasattr(tok, "tokens") and tok.tokens is not None:
                # recurse into nested structures (CTE bodies, subqueries, WHERE subqueries)
                if not (hasattr(tok, "get_name") and str(tok.ttype) == "None" and False):
                    scan(tok.tokens)
            i += 1

    for stmt in sqlparse.parse(sql):
        scan(stmt.tokens)
    return refs


def validate_sql(query: str, db_name: str, db_type: str) -> tuple[str, list[str]]:
    """Return (clean_sql, tables). Raise ValueError on guard violation."""
    assert CTX is not None
    sql = query.strip()
    if not sql:
        raise ValueError("Empty query")
    clean = strip_sql_literals(sql)
    # single statement only
    body = clean.rstrip().rstrip(";")
    if ";" in body:
        raise ValueError("Multiple statements are not allowed")
    first = re.match(r"\s*([A-Za-z_]+)", body)
    if not first or first.group(1).upper() not in ("SELECT", "WITH"):
        raise ValueError("Only read-only SELECT/WITH queries are allowed")
    for pat in _BANNED_PATTERNS:
        if re.search(pat, body, re.IGNORECASE):
            raise ValueError(f"Query rejected by guard: matches forbidden pattern {pat}")
    if re.search(r"\bSHOW\b", body, re.IGNORECASE):
        raise ValueError("Query rejected by guard: schema introspection (SHOW) is not allowed")
    tables = extract_table_refs(sql)
    for t in tables:
        if t.startswith("__FUNC__:"):
            raise ValueError(f"Query rejected by guard: table function not allowed ({t[9:]})")
    # CTE names are allowed (not physical tables)
    cte_names = {
        m.group(1).lower()
        for m in re.finditer(r"(?:\bWITH\b|,)\s*([A-Za-z_][\w$]*)\s+AS\s*\(", body, re.IGNORECASE)
    }
    # L1 allowlist
    allow = CTX.allow
    if allow is not None:
        if db_name not in allow:
            raise ValueError(
                f"db_name '{db_name}' is not a modeled database in the DLR L1 model "
                f"(modeled: {', '.join(sorted(allow))})"
            )
        slot = allow[db_name]
        for raw_t in tables:
            tname = raw_t.strip().strip('"').strip("`").strip("[]")
            tname = tname.split(".")[-1]
            low = tname.lower()
            if low in cte_names:
                continue
            ok = low in slot["tables"] or any(p.match(tname) for p in slot["patterns"])
            if not ok:
                raise ValueError(
                    f"Table '{tname}' in database '{db_name}' is not a modeled PE table "
                    f"(modeled tables: {', '.join(sorted(slot['tables']))}"
                    + (", + template families" if slot["patterns"] else "")
                    + ")"
                )
    return sql.rstrip().rstrip(";"), tables


def _db_cfg(db_name: str) -> dict:
    assert CTX is not None
    if db_name not in CTX.db_clients:
        raise ValueError(f"Unknown db_name '{db_name}' (available: {', '.join(CTX.db_clients)})")
    return CTX.db_clients[db_name]


# ── DB execution ─────────────────────────────────────────────────────────────

def _rows_to_records(columns, rows):
    cols = [str(c) for c in columns]
    out = []
    for r in rows:
        out.append({cols[i]: jsonable(r[i]) for i in range(len(cols))})
    return out


def exec_sqlite(cfg: dict, sql: str, timeout: int):
    import sqlite3

    path = cfg["db_path"]
    if not os.path.exists(path):
        raise ValueError(f"SQLite file not found: {path}")
    con = sqlite3.connect(f"file:{path}?mode=ro", uri=True, timeout=10)
    try:
        deadline = time.time() + timeout

        def _progress():
            return 1 if time.time() > deadline else 0

        con.set_progress_handler(_progress, 1000)
        cur = con.execute(sql)
        cols = [d[0] for d in (cur.description or [])]
        rows = cur.fetchall()
        return _rows_to_records(cols, rows)
    except Exception as e:
        if "interrupted" in str(e).lower():
            raise TimeoutError(f"query exceeded {timeout}s and was aborted")
        raise
    finally:
        con.close()


def exec_duckdb(cfg: dict, sql: str, timeout: int):
    import threading
    import duckdb

    path = cfg["db_path"]
    if not os.path.exists(path):
        raise ValueError(f"DuckDB file not found: {path}")
    con = duckdb.connect(path, read_only=True)
    timer = threading.Timer(timeout, con.interrupt)
    timer.daemon = True
    timer.start()
    try:
        cur = con.execute(sql)
        cols = [d[0] for d in (cur.description or [])]
        rows = cur.fetchall()
        return _rows_to_records(cols, rows)
    except Exception as e:
        if "interrupt" in str(e).lower():
            raise TimeoutError(f"query exceeded {timeout}s and was aborted")
        raise
    finally:
        timer.cancel()
        con.close()


def exec_postgres(cfg: dict, sql: str, timeout: int):
    import psycopg2

    target_db = cfg.get("db_name") or cfg.get("db")
    conn = psycopg2.connect(
        dbname=target_db,
        user=os.environ.get("PG_USER", "postgres"),
        password=os.environ.get("PG_PASSWORD", ""),
        host=os.environ.get("PG_HOST", "127.0.0.1"),
        port=int(os.environ.get("PG_PORT", "5432")),
        connect_timeout=10,
    )
    try:
        conn.set_session(readonly=True, autocommit=True)
        cur = conn.cursor()
        cur.execute(f"SET statement_timeout = {int(timeout * 1000)}")
        cur.execute(sql)
        cols = [d[0] for d in (cur.description or [])]
        rows = cur.fetchall() if cur.description else []
        cur.close()
        return _rows_to_records(cols, rows)
    finally:
        conn.close()


def exec_mongo(cfg: dict, query: str, db_name: str | None = None):
    import pymongo

    logical = db_name or str(cfg.get("db_name") or cfg.get("db") or "")
    target_db = cfg.get("db_name") or cfg.get("db")
    try:
        spec = json.loads(query)
    except Exception as e:
        raise ValueError(f"Mongo query must be a JSON string: {e}")
    if not isinstance(spec, dict):
        raise ValueError("Mongo query must be a JSON object")
    if "$where" in query or "$function" in query or "$accumulator" in query:
        raise ValueError("Mongo query rejected by guard: JavaScript operators are not allowed")
    allowed_keys = {"collection", "filter", "projection", "limit", "sort"}
    extra = set(spec) - allowed_keys
    if extra:
        raise ValueError(f"Unsupported Mongo query fields: {sorted(extra)}")
    coll = spec.get("collection")
    if not coll or not isinstance(coll, str):
        raise ValueError("Mongo query requires 'collection'")
    filt = spec.get("filter", {}) or {}
    proj = spec.get("projection")
    limit = spec.get("limit", 5)
    sort = spec.get("sort")
    assert CTX is not None
    allow = CTX.allow
    if allow is not None:
        slot = allow.get(logical)
        if slot is None:
            raise ValueError(
                f"db_name '{logical}' is not a modeled database in the DLR L1 model "
                f"(modeled: {', '.join(sorted(allow))})"
            )
        ok = coll.lower() in {t.lower() for t in slot["tables"]} or any(p.match(coll) for p in slot["patterns"])
        if not ok:
            raise ValueError(f"Mongo collection '{coll}' is not a modeled PE collection")
    uri = os.environ.get("MONGO_URI", "mongodb://localhost:27017/")
    with pymongo.MongoClient(uri, serverSelectionTimeoutMS=10000) as mc:
        db = mc[target_db]
        if coll not in db.list_collection_names():
            raise ValueError(f"Collection does not exist: {coll}")
        try:
            cursor = db[coll].find(filt, proj)
            if sort:
                cursor = cursor.sort(list(sort.items()) if isinstance(sort, dict) else sort)
            if limit is not None:
                cursor = cursor.limit(int(limit))
            docs = list(cursor)
        except Exception as e:
            raise ValueError(f"MongoDB query execution error: {e}")
    return [jsonable(d) for d in docs]


# ── execute_python sandbox ───────────────────────────────────────────────────

_BANNED_IMPORTS = {
    "sqlite3", "duckdb", "psycopg2", "psycopg", "pymongo", "bson", "sqlalchemy", "mysql",
    "subprocess", "socket", "requests", "httpx", "urllib", "urllib2", "urllib3", "http",
    "ctypes", "multiprocessing", "docker", "paramiko", "ftplib", "smtplib", "telnetlib",
    "importlib", "pty", "shlex", "webbrowser",
}
_BANNED_ATTR_CALLS = {
    ("os", "system"), ("os", "popen"), ("os", "execv"), ("os", "execl"), ("os", "execve"),
    ("os", "execvp"), ("os", "spawnv"), ("os", "spawnl"), ("os", "fork"), ("os", "kill"),
    ("os", "remove"), ("os", "unlink"), ("os", "rmdir"), ("os", "rename"),
}


def guard_python(code: str) -> None:
    try:
        tree = ast.parse(code)
    except SyntaxError as e:
        raise ValueError(f"Python syntax error: {e}")
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for a in node.names:
                root = a.name.split(".")[0]
                if root in _BANNED_IMPORTS:
                    raise ValueError(f"execute_python rejected: import '{a.name}' is not allowed")
        elif isinstance(node, ast.ImportFrom):
            root = (node.module or "").split(".")[0]
            if root in _BANNED_IMPORTS:
                raise ValueError(f"execute_python rejected: import from '{node.module}' is not allowed")
        elif isinstance(node, ast.Call):
            fn = node.func
            if isinstance(fn, ast.Name) and fn.id in ("__import__", "exec", "eval", "compile"):
                if fn.id == "__import__":
                    raise ValueError("execute_python rejected: __import__ is not allowed")
            if isinstance(fn, ast.Attribute) and isinstance(fn.value, ast.Name):
                if (fn.value.id, fn.attr) in _BANNED_ATTR_CALLS:
                    raise ValueError(f"execute_python rejected: {fn.value.id}.{fn.attr} is not allowed")
                if fn.value.id == "os" and fn.attr in ("system", "popen", "execv", "spawnv"):
                    raise ValueError(f"execute_python rejected: os.{fn.attr} is not allowed")


_RUNNER_SRC = r'''
import json, os, sys, traceback
os.chdir("/workspace")
env = {"__builtins__": __builtins__}
sp = "/workspace/_dab_env.json"
if os.path.exists(sp):
    try:
        env.update(json.load(open(sp, encoding="utf-8")))
    except Exception:
        pass
code = open("/workspace/_dab_code.py", encoding="utf-8").read()
try:
    exec(compile(code, "<execute_python>", "exec"), env)
except Exception:
    traceback.print_exc()
    sys.exit(1)
'''


def parse_python_result(stdout: str):
    marker = "__RESULT__:"
    idx = stdout.rfind(marker)
    if idx < 0:
        raise ValueError("__RESULT__: not found in the printed output.")
    payload = stdout[idx + len(marker):].strip()
    try:
        return json.loads(payload)
    except Exception as e:
        raise ValueError(f"Failed to parse the printed result ({type(e).__name__}):\nPrinted result:\n{payload}\nError:\n{e}")


def run_execute_python(code: str) -> str:
    assert CTX is not None
    guard_python(code)
    env_dump = {k: v for k, v in CTX.state["storage"].items()}
    (CTX.exec_dir / "_dab_env.json").write_text(json.dumps(env_dump, ensure_ascii=False), encoding="utf-8")
    (CTX.exec_dir / "_dab_code.py").write_text(code, encoding="utf-8")
    (CTX.exec_dir / "_dab_runner.py").write_text(_RUNNER_SRC, encoding="utf-8")
    cmd = [
        "docker", "run", "--rm", "--network", "none",
        "--memory", "2g", "--cpus", "2",
        "-v", f"{CTX.exec_dir}:/workspace",
        "-w", "/workspace",
        CTX.docker_image,
        "python", "/workspace/_dab_runner.py",
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=CTX.python_timeout)
    except subprocess.TimeoutExpired:
        raise TimeoutError(f"execute_python exceeded {CTX.python_timeout}s and was aborted")
    stdout = proc.stdout or ""
    stderr = proc.stderr or ""
    if proc.returncode != 0:
        tail = (stderr or stdout).strip()
        raise ValueError(f"Execution failed with exit code {proc.returncode}\n{tail[-2000:]}")
    parsed = parse_python_result(stdout)
    return store_result("execute_python", parsed)


# ── MCP server / tools ───────────────────────────────────────────────────────

def _ts() -> float:
    return time.time()


mcp = MCPServer(
    name="dab-tools",
    instructions=(
        "DataAgentBench data tools. query_db runs read-only SQL/JSON queries against modeled tables; "
        "execute_python runs pandas/pyarrow code in an isolated Python 3.12 container (print results with "
        "print('__RESULT__:') then json.dumps(result)); return_answer is the ONLY way to submit the final answer."
    ),
)


@mcp.tool(
    name="query_db",
    description=(
        "Execute a read-only query against a logical database. For SQLite/DuckDB/PostgreSQL pass a SQL SELECT/WITH "
        "query (explicit columns only; SELECT * and schema introspection are rejected; only modeled tables are allowed). "
        'For MongoDB pass a JSON string {"collection": "...", "filter": {...}, "projection": {...}, "limit": N}. '
        "db_name comes from get_pe_mapping source.db_name. Results are stored under a var_<n> key."
    ),
)
def query_db(db_name: str, query: str) -> str:
    t0 = _ts()
    assert CTX is not None
    try:
        if CTX.state.get("answered"):
            return _fail_content("query_db", "The answer was already submitted; no more tool calls are allowed.")
        cfg = _db_cfg(db_name)
        db_type = str(cfg.get("db_type", "")).lower()
        if db_type == "mongo":
            res = exec_mongo(cfg, query, db_name)
        else:
            clean, _tables = validate_sql(query, db_name, db_type)
            if db_type == "sqlite":
                res = exec_sqlite(cfg, clean, CTX.sql_timeout)
            elif db_type == "duckdb":
                res = exec_duckdb(cfg, clean, CTX.sql_timeout)
            elif db_type in ("postgres", "postgresql"):
                res = exec_postgres(cfg, clean, CTX.sql_timeout)
            else:
                raise ValueError(f"Unsupported db_type: {db_type}")
        content = store_result("query_db", res)
        log_tool("query_db", {"db_name": db_name, "query": query[:4000]}, True, _ts() - t0, content)
        return content
    except Exception as e:
        msg = f"{type(e).__name__}: {e}"
        log_tool("query_db", {"db_name": db_name, "query": query[:4000]}, False, _ts() - t0, msg)
        return _fail_content("query_db", msg)


@mcp.tool(
    name="execute_python",
    description=(
        "Run Python 3.12 (pandas + pyarrow) in an isolated container in the run directory. All previous tool "
        "results are available as variables var_<n> (large results are relative file paths such as "
        "file_storage/var_3.json; check isinstance(var_n, str) and load them). Print the result using:\n"
        'print("__RESULT__:")\nprint(json.dumps(result))\n'
        "Do not use triple double-quotes. Direct database access / subprocess are rejected."
    ),
)
def execute_python(code: str) -> str:
    t0 = _ts()
    assert CTX is not None
    try:
        if CTX.state.get("answered"):
            return _fail_content("execute_python", "The answer was already submitted; no more tool calls are allowed.")
        content = run_execute_python(code)
        log_tool("execute_python", {"code": code[:4000]}, True, _ts() - t0, content)
        return content
    except Exception as e:
        msg = f"{type(e).__name__}: {e}"
        log_tool("execute_python", {"code": code[:4000]}, False, _ts() - t0, msg)
        return _fail_content("execute_python", msg)


@mcp.tool(
    name="return_answer",
    description="Submit the final answer (plain text) and finish the task. This is the only valid submission channel.",
)
def return_answer(answer: str) -> str:
    t0 = _ts()
    assert CTX is not None
    try:
        if CTX.state.get("answered"):
            return _fail_content("return_answer", "The answer was already submitted.")
        CTX.answer_path.write_text(str(answer), encoding="utf-8")
        CTX.state["answered"] = True
        CTX.state["answer"] = str(answer)
        CTX.save_state()
        content = (
            "\nThe tool return_answer was executed successfully.\n\n"
            "The final answer has been recorded. Do not call any more tools; end your turn now."
        )
        log_tool("return_answer", {"answer": str(answer)[:4000]}, True, _ts() - t0, content)
        return content
    except Exception as e:
        msg = f"{type(e).__name__}: {e}"
        log_tool("return_answer", {"answer": str(answer)[:4000]}, False, _ts() - t0, msg)
        return _fail_content("return_answer", msg)


if CTX is not None and not CTX.no_list_db:
    @mcp.tool(
        name="list_db",
        description="Return the tables or collections in a logical database.",
    )
    def list_db(db_name: str) -> str:
        t0 = _ts()
        assert CTX is not None
        try:
            cfg = _db_cfg(db_name)
            db_type = str(cfg.get("db_type", "")).lower()
            if db_type == "sqlite":
                import sqlite3

                con = sqlite3.connect(f"file:{cfg['db_path']}?mode=ro", uri=True)
                names = [r[0] for r in con.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]
                con.close()
            elif db_type == "duckdb":
                import duckdb

                con = duckdb.connect(cfg["db_path"], read_only=True)
                names = [r[0] for r in con.execute("SELECT table_name FROM information_schema.tables WHERE table_schema='main'").fetchall()]
                con.close()
            elif db_type in ("postgres", "postgresql"):
                import psycopg2

                conn = psycopg2.connect(
                    dbname=cfg.get("db_name") or cfg.get("db"),
                    user=os.environ.get("PG_USER", "postgres"),
                    password=os.environ.get("PG_PASSWORD", ""),
                    host=os.environ.get("PG_HOST", "127.0.0.1"),
                    port=int(os.environ.get("PG_PORT", "5432")),
                )
                cur = conn.cursor()
                cur.execute("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'")
                names = [r[0] for r in cur.fetchall()]
                conn.close()
            elif db_type == "mongo":
                import pymongo

                with pymongo.MongoClient(os.environ.get("MONGO_URI", "mongodb://localhost:27017/")) as mc:
                    names = mc[cfg.get("db_name") or cfg.get("db")].list_collection_names()
            else:
                raise ValueError(f"Unsupported db_type: {db_type}")
            content = store_result("list_db", names)
            log_tool("list_db", {"db_name": db_name}, True, _ts() - t0, content)
            return content
        except Exception as e:
            msg = f"{type(e).__name__}: {e}"
            log_tool("list_db", {"db_name": db_name}, False, _ts() - t0, msg)
            return _fail_content("list_db", msg)


def main() -> None:
    global CTX
    ap = argparse.ArgumentParser()
    ap.add_argument("--run-config", required=True)
    args = ap.parse_args()
    CTX = RunContext(args.run_config)

    log_file = CTX.run_dir / "mcp_server.log"
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
        handlers=[logging.FileHandler(log_file, encoding="utf-8")],
    )
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
