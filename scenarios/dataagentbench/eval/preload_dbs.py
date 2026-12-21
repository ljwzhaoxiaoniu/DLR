#!/usr/bin/env python3
"""Preload PostgreSQL / MongoDB databases needed by DataAgentBench datasets.

Runs inside WSL (dabench python). Idempotent: skips a target database if it already exists
(unless --force). SQLite / DuckDB files need no preload (read-only files opened by dab_mcp_server).

Usage:
  python preload_dbs.py [--dab-dir <DAB_DIR>] [--dataset all|bookreview,yelp] [--force]
DAB_DIR: env DAB_DIR first; else probed relative to the repo (sibling Dataset/ or Benchmark/).
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
from pathlib import Path

import yaml


def default_dab_dir() -> str:
    """DAB checkout: env DAB_DIR first, else probe sibling Dataset/Benchmark (repo-relative)."""
    env = os.environ.get("DAB_DIR")
    if env:
        return env
    here = Path(__file__).resolve().parent
    repo_root = here.parents[2]  # eval -> dataagentbench -> scenarios -> repo root
    cands: list[Path] = []
    tsd = os.environ.get("TSM_DATASET_DIR")
    if tsd:
        cands += [Path(tsd) / "DataAgentBench", Path(tsd) / "DataAgentBench-main"]
    cands += [
        repo_root.parent / "Dataset" / "DataAgentBench-main",
        repo_root.parent / "Dataset" / "DataAgentBench",
        repo_root.parent / "Benchmark" / "DataAgentBench-main",
    ]
    for c in cands:
        if c.is_dir():
            return str(c)
    return ""


def find_query_dirs(dab_dir: Path) -> dict[str, Path]:
    out = {}
    for p in sorted(dab_dir.iterdir()):
        if p.is_dir() and p.name.lower().startswith("query_"):
            key = p.name[len("query_"):].lower()
            out[key] = p
    return out


def pg_db_exists(db: str) -> bool:
    import psycopg2

    conn = psycopg2.connect(dbname="postgres", user=os.environ.get("PG_USER", "postgres"),
                            password=os.environ.get("PG_PASSWORD", ""),
                            host=os.environ.get("PG_HOST", "127.0.0.1"),
                            port=int(os.environ.get("PG_PORT", "5432")))
    try:
        conn.set_isolation_level(psycopg2.extensions.ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()
        cur.execute("SELECT 1 FROM pg_database WHERE datname=%s", (db,))
        ok = cur.fetchone() is not None
        cur.close()
        return ok
    finally:
        conn.close()


def pg_create_and_load(db: str, sql_file: Path) -> None:
    import psycopg2

    conn = psycopg2.connect(dbname="postgres", user=os.environ.get("PG_USER", "postgres"),
                            password=os.environ.get("PG_PASSWORD", ""),
                            host=os.environ.get("PG_HOST", "127.0.0.1"),
                            port=int(os.environ.get("PG_PORT", "5432")))
    try:
        conn.set_isolation_level(psycopg2.extensions.ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()
        cur.execute("SELECT 1 FROM pg_database WHERE datname=%s", (db,))
        if cur.fetchone():
            cur.execute('SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname=%s AND pid <> pg_backend_pid()', (db,))
            cur.execute(f'DROP DATABASE "{db}"')
        cur.execute(f'CREATE DATABASE "{db}" WITH ENCODING = \'UTF8\' LC_COLLATE=\'C\' LC_CTYPE=\'C\' TEMPLATE=template0')
        cur.close()
    finally:
        conn.close()

    env = os.environ.copy()
    env["PGPASSWORD"] = os.environ.get("PG_PASSWORD", "")
    env["PGCLIENTENCODING"] = "UTF8"
    cmd = ["psql", f"-h{os.environ.get('PG_HOST', '127.0.0.1')}", f"-U{os.environ.get('PG_USER', 'postgres')}",
           "-d", db, "-v", "ON_ERROR_STOP=1", "-q", "-f", str(sql_file)]
    r = subprocess.run(cmd, env=env, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"psql failed for {db}: {r.stderr[-1500:]}")


def mongo_db_exists(db: str) -> bool:
    import pymongo

    with pymongo.MongoClient(os.environ.get("MONGO_URI", "mongodb://localhost:27017/"), serverSelectionTimeoutMS=10000) as mc:
        return db in mc.list_database_names()


def mongo_restore(db: str, dump_folder: Path) -> None:
    import pymongo

    with pymongo.MongoClient(os.environ.get("MONGO_URI", "mongodb://localhost:27017/"), serverSelectionTimeoutMS=10000) as mc:
        if db in mc.list_database_names():
            mc.drop_database(db)
    cmd = ["mongorestore", f"--nsInclude={db}.*", str(dump_folder)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"mongorestore failed for {db}: {r.stderr[-1500:]}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dab-dir", default=None)
    ap.add_argument("--dataset", default="all")
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()
    dab_dir = Path(args.dab_dir) if args.dab_dir else Path(default_dab_dir())
    if not str(dab_dir) or not dab_dir.is_dir():
        raise SystemExit(f"[ERR] 找不到 DataAgentBench 检出: {dab_dir or '<unresolved>'}（--dab-dir 或 DAB_DIR 指定）")
    qdirs = find_query_dirs(dab_dir)
    wanted = None if args.dataset == "all" else {x.strip().lower() for x in args.dataset.split(",") if x.strip()}
    failures = []
    for key, qdir in qdirs.items():
        if wanted is not None and key not in wanted:
            continue
        cfg_path = qdir / "db_config.yaml"
        if not cfg_path.exists():
            continue
        clients = (yaml.safe_load(cfg_path.read_text(encoding="utf-8")) or {}).get("db_clients", {}) or {}
        for logical, c in clients.items():
            t = str(c.get("db_type", "")).lower()
            try:
                if t in ("postgres", "postgresql"):
                    db = c["db_name"]
                    sql_file = (qdir / c["sql_file"]).resolve()
                    if pg_db_exists(db) and not args.force:
                        print(f"[skip] pg {key}/{logical} -> {db} (exists)")
                        continue
                    print(f"[load] pg {key}/{logical} -> {db} from {sql_file.name}")
                    pg_create_and_load(db, sql_file)
                    print(f"[ok]   pg {db}")
                elif t == "mongo":
                    db = c["db_name"]
                    dump = (qdir / c["dump_folder"]).resolve()
                    if mongo_db_exists(db) and not args.force:
                        print(f"[skip] mongo {key}/{logical} -> {db} (exists)")
                        continue
                    print(f"[load] mongo {key}/{logical} -> {db} from {dump}")
                    mongo_restore(db, dump)
                    print(f"[ok]   mongo {db}")
            except Exception as e:
                print(f"[FAIL] {key}/{logical} ({t}): {e}", file=sys.stderr)
                failures.append(f"{key}/{logical}")
    if failures:
        print("FAILED:", failures, file=sys.stderr)
        sys.exit(1)
    print("preload done")


if __name__ == "__main__":
    main()
