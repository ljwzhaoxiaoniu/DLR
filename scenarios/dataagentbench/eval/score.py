#!/usr/bin/env python3
"""Score one DAB run with the upstream validate.py and write score.json.

Runs inside WSL (dabench python). Usage:
  python score.py --run-dir <run_dir_wsl>
  # or reference-style explicit args:
  python score.py --dab-dir <DAB_DIR> --dataset <dataset> --query-id <id> \
      --ndjson <events.ndjson> --answer-file <answer.txt> --out <score.json>

Answer source: <answer.txt> written by dab-tools return_answer; if missing/empty, extracts the
last return_answer tool call argument from the dsh --json ndjson stream. Grading always calls
the query's own upstream validate.py `validate(llm_output)` verbatim (no custom judge).
Exit code: 0 when scoring ran (valid or invalid); non-zero on infra/config error.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import importlib.util
import json
import sys
from pathlib import Path


def extract_return_answer(ndjson_path: Path | None) -> str:
    if not ndjson_path or not ndjson_path.exists():
        return ""
    found = ""
    for line in ndjson_path.read_text(encoding="utf-8", errors="ignore").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            ev = json.loads(line)
        except Exception:
            continue
        if not isinstance(ev, dict):
            continue
        # dsh --json tool_call events: {"type":"tool_call","tool":"mcp__dab-tools__return_answer","input":{"answer": ...}}
        tool = str(ev.get("tool") or ev.get("name") or "")
        if ev.get("type") in ("tool_call", "tool_use") and tool.endswith("return_answer"):
            inp = ev.get("input") or ev.get("arguments") or {}
            if isinstance(inp, str):
                try:
                    inp = json.loads(inp)
                except Exception:
                    inp = {}
            if isinstance(inp, dict) and "answer" in inp:
                found = str(inp.get("answer") or "")
    return found


def resolve_query_dir(args, cfg: dict) -> Path:
    if cfg.get("query_dir_wsl"):
        return Path(cfg["query_dir_wsl"])
    if args.query_dir:
        qd = Path(args.query_dir)
        if qd.is_absolute():
            return qd
        return Path(args.dab_dir) / f"query_{args.dataset}" / qd
    if args.dab_dir and args.dataset and args.query_id:
        return Path(args.dab_dir) / f"query_{args.dataset}" / f"query{args.query_id}"
    raise SystemExit("cannot resolve query dir (need --run-dir or --dab-dir/--dataset/--query-id)")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--run-dir", default="")
    ap.add_argument("--dab-dir", default="")
    ap.add_argument("--dataset", default="")
    ap.add_argument("--query-id", default="")
    ap.add_argument("--query-dir", default="")
    ap.add_argument("--ndjson", default="")
    ap.add_argument("--answer-file", default="")
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    run_dir = Path(args.run_dir) if args.run_dir else None
    cfg: dict = {}
    if run_dir and (run_dir / "run_config.json").exists():
        cfg = json.loads((run_dir / "run_config.json").read_text(encoding="utf-8"))

    dataset = args.dataset or cfg.get("dataset") or ""
    query_id = args.query_id or str(cfg.get("query_id") or "")
    query_dir = resolve_query_dir(args, cfg)

    answer_file = Path(args.answer_file) if args.answer_file else (run_dir / "answer.txt" if run_dir else None)
    answer = answer_file.read_text(encoding="utf-8") if answer_file and answer_file.exists() else ""
    if not answer.strip():
        ndjson = Path(args.ndjson) if args.ndjson else (run_dir / f"{dataset}-q{query_id}_dlr.ndjson" if run_dir else None)
        if ndjson and not ndjson.exists() and run_dir:
            cands = sorted(run_dir.glob("*_dlr.ndjson"))
            ndjson = cands[-1] if cands else ndjson
        answer = extract_return_answer(ndjson)

    out_path = Path(args.out) if args.out else (run_dir / "score.json" if run_dir else Path("score.json"))

    if not answer.strip():
        result = {
            "timestamp": _dt.datetime.now().strftime("%Y%m%d_%H%M%S"),
            "dataset": dataset,
            "query_id": int(query_id) if str(query_id).isdigit() else query_id,
            "is_valid": False,
            "reason": "no_return_answer (empty or missing answer)",
            "llm_answer": "",
        }
    else:
        validate_py = query_dir / "validate.py"
        if not validate_py.exists():
            raise SystemExit(f"validate.py not found: {validate_py}")
        # validators may import `common_scaffold.validate...` from the DAB root
        dab_root = Path(args.dab_dir) if args.dab_dir else query_dir.parents[1]
        if str(dab_root) not in sys.path:
            sys.path.insert(0, str(dab_root))
        spec = importlib.util.spec_from_file_location("dab_validate", str(validate_py))
        mod = importlib.util.module_from_spec(spec)
        assert spec and spec.loader
        spec.loader.exec_module(mod)
        try:
            ok, reason = mod.validate(answer)
        except Exception as e:  # validator crash -> not valid, keep evidence
            ok, reason = False, f"validator error: {type(e).__name__}: {e}"
        result = {
            "timestamp": _dt.datetime.now().strftime("%Y%m%d_%H%M%S"),
            "dataset": dataset,
            "query_id": int(query_id) if str(query_id).isdigit() else query_id,
            "is_valid": bool(ok),
            "reason": str(reason),
            "llm_answer": answer.strip(),
        }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    main()
