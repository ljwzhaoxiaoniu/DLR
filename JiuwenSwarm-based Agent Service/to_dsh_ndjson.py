#!/usr/bin/env python3
"""JiuwenSwarm 轨迹归一：`jiuwenswarm chat --jsonl` 网关事件帧 → 宿主无关中间事件 → dsh 形状 ndjson。

用法: to_dsh_ndjson.py <frames.jsonl> <out.ndjson> [--native <events.jsonl>]

帧形状（gateway --jsonl，实核）::
  {"type":"event","event":"chat.reasoning","payload":{"event_type":"chat.reasoning","content":"..."}}
  {"type":"event","event":"chat.delta",    "payload":{"event_type":"chat.delta","content":"..."}}
  {"type":"event","event":"chat.tool_call","payload":{"event_type":"chat.tool_call","tool_call":{...}}}
  {"type":"event","event":"chat.tool_result","payload":{"event_type":"chat.tool_result",...}}
  {"type":"event","event":"chat.usage_metadata","payload":{"event_type":"chat.usage_metadata","metadata":{"usage_metadata":{...}}}}
  {"type":"event","event":"chat.final",    "payload":{"event_type":"chat.final","content":"..."}}
  （chat.final 也用作 llm_call_start / output_phase / llm_call_end 等控制事件的信封，只有 inner event_type
    为空或 "chat.final" 时才是最终回答——与 jiuwenswarm.channels.cli.events.is_content_final 同口径）
"""
from __future__ import annotations

import json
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

_OK = {"completed", "ok", "success", "done", "true", "toolresultstate.success"}


def _as_input(args) -> dict:
    if isinstance(args, dict):
        return args
    if isinstance(args, str) and args.strip():
        try:
            v = json.loads(args)
            return v if isinstance(v, dict) else {"_raw": args}
        except Exception:
            return {"_raw": args}
    return {}


def _as_text(v) -> str:
    if v is None:
        return ""
    if isinstance(v, str):
        return v
    try:
        return json.dumps(v, ensure_ascii=False)
    except Exception:
        return str(v)


def _result_ok(payload: dict) -> bool:
    if payload.get("is_error") is True:
        return False
    if payload.get("success") is False:
        return False
    if payload.get("error"):
        return False
    st = str(payload.get("status") or "").lower()
    if st and st not in _OK:
        return False
    return True


def _usage_from_payload(payload: dict) -> dict | None:
    md = payload.get("metadata") if isinstance(payload.get("metadata"), dict) else {}
    um = md.get("usage_metadata") if isinstance(md.get("usage_metadata"), dict) else payload.get("usage_metadata")
    if not isinstance(um, dict):
        um = payload if "input_tokens" in payload else None
    if not isinstance(um, dict):
        return None
    inp = int(um.get("input_tokens") or 0)
    out = int(um.get("output_tokens") or 0)
    cr = int(um.get("cache_read_tokens") or 0)
    cw = int(um.get("cache_write_tokens") or 0)
    return emit.usage_dict(
        input_tokens=inp - cr - cw, output_tokens=out, cache_read=cr, cache_write=cw,
    )


def frames_to_events(frames: list[dict]) -> tuple[list[dict], str]:
    """→ (宿主无关中间事件列表, session_id)。"""
    events: list[dict] = []
    session_id = ""
    reasoning_buf: list[str] = []
    text_all = ""
    final_text = ""
    pending_calls: list[tuple[str, str]] = []
    call_seq = 0
    error_msg = ""

    def flush_reasoning() -> None:
        nonlocal reasoning_buf
        if reasoning_buf:
            txt = "".join(reasoning_buf)
            reasoning_buf = []
            if txt.strip():
                events.append({"type": "thinking", "text": txt})

    for fr in frames:
        if not isinstance(fr, dict):
            continue
        ev = fr.get("event") or fr.get("type") or ""
        payload = fr.get("payload")
        if not isinstance(payload, dict):
            payload = fr if ev not in ("event",) else {}
        sid = payload.get("session_id")
        if sid and not session_id:
            session_id = str(sid)
        inner = payload.get("event_type") or ""

        if ev == "chat.reasoning":
            c = payload.get("content")
            if isinstance(c, str) and c:
                reasoning_buf.append(c)
        elif ev == "chat.delta":
            flush_reasoning()
            c = payload.get("content")
            if isinstance(c, str) and c:
                text_all += c
        elif ev == "chat.final":
            if inner in ("", "chat.final"):
                flush_reasoning()
                c = payload.get("content")
                if isinstance(c, str) and c:
                    final_text = c
        elif ev in ("chat.usage_metadata", "chat.llm_usage"):
            flush_reasoning()
            u = _usage_from_payload(payload)
            if u:
                events.append({"type": "step_start"})
                events.append({"type": "step_end", "usage": u})
        elif ev == "chat.tool_call":
            flush_reasoning()
            tc = payload.get("tool_call") if isinstance(payload.get("tool_call"), dict) else payload
            name = str(tc.get("tool_name") or tc.get("name") or tc.get("tool") or payload.get("tool_name") or "?")
            args = tc.get("tool_args") if "tool_args" in tc else (
                tc.get("arguments") if "arguments" in tc else (
                    tc.get("input") if "input" in tc else tc.get("args")))
            cid = str(tc.get("tool_call_id") or tc.get("id") or payload.get("tool_call_id") or f"call_{call_seq}")
            if cid == f"call_{call_seq}":
                call_seq += 1
            pending_calls.append((cid, name))
            events.append({"type": "tool_call", "callId": cid, "tool": name, "input": _as_input(args)})
        elif ev == "chat.tool_result":
            flush_reasoning()
            name = str(payload.get("tool_name") or payload.get("name") or "")
            result = payload.get("rendered_result")
            if result is None:
                result = payload.get("result")
            if result is None:
                result = payload.get("tool_result")
            if result is None:
                result = payload.get("content")
            # callId：优先显式；缺失时按名字配对，再退化为 FIFO
            cid = payload.get("tool_call_id") or payload.get("tool_callId")
            if not cid:
                pick = None
                for i, (c_id, c_name) in enumerate(pending_calls):
                    if not name or c_name == name:
                        pick = i
                        break
                if pick is None and pending_calls:
                    pick = 0
                if pick is not None:
                    cid = pending_calls.pop(pick)[0]
                else:
                    cid = f"call_{call_seq}"
                    call_seq += 1
            events.append({
                "type": "tool_result", "callId": str(cid),
                "status": "completed" if _result_ok(payload) else "error",
                "result": _as_text(result),
            })
        elif ev == "chat.error":
            error_msg = _as_text(payload.get("error") or payload.get("message") or payload)
        # 其余（chat.processing_status / context.usage / todo.updated / chat.tool_update …）忽略

    flush_reasoning()
    final = final_text if final_text else text_all
    out: list[dict] = [{"type": "session", "sessionId": session_id or "jiuwen-cli", "cwd": ""}]
    out.extend(events)
    out.append({"type": "final", "text": final})
    return out, error_msg


def normalize_file(frames_path: str | Path, out_ndjson: str | Path,
                   native_path: str | Path | None = None) -> tuple[int, str]:
    frames = emit.read_jsonl(frames_path)
    events, error_msg = frames_to_events(frames)
    if native_path:
        emit.write_jsonl(native_path, events)
    n = emit.write_dsh_ndjson(out_ndjson, events)
    return n, error_msg


def main() -> int:
    args = sys.argv[1:]
    if len(args) < 2:
        print("用法: to_dsh_ndjson.py <frames.jsonl> <out.ndjson> [--native <events.jsonl>]", file=sys.stderr)
        return 2
    native = None
    if "--native" in args:
        i = args.index("--native")
        native = args[i + 1] if i + 1 < len(args) else None
    n, err = normalize_file(args[0], args[1], native)
    print(f"[to_dsh_ndjson] {args[0]} → {args[1]}  ({n} events)" + (f"  error={err[:200]}" if err else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
