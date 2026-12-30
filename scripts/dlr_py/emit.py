"""统一轨迹归一：宿主无关事件 → dsh `--json` 事件流形状（`tsm grade` 唯一认的形状）。

宿主原生日志（每行一个 JSON）→ 宿主无关中间事件 → dsh 形状 ndjson：

  中间事件                                       dsh 形状（raw/*_dlr.ndjson）
  ─────────────────────────────────────────────  ──────────────────────────────────────────────
  {"type":"session","sessionId":..,"cwd":..}     {"type":"session","sessionId":..,"cwd":..}
  {"type":"thinking","text":..}                  {"type":"thinking","text":..}
  {"type":"tool_call","callId":..,"tool":..,     {"type":"tool_call","callId":..,"tool":..,
       "input":{..}}                                   "input":{..}}
  {"type":"tool_result","callId":..,             {"type":"tool_result","callId":..,
       "status":"completed|error","result":..}         "status":..,"result":..}
  {"type":"step_start"}                          {"type":"status","phase":"step_start","turn":1,"step":N}
  {"type":"step_end","usage":{..}}               {"type":"status","phase":"step_end","turn":1,"step":N,
                                                       "usage":{"inputTokens",..,"totalTokens"}}
  {"type":"final","text":..}                     {"type":"final","text":..}

`tsm grade`（TSM Core Service/src/dev/results.ts readRunQuestions）只读 dsh 形状：
type=session/final/tool_call/tool_result/status(step_end + usage)。所以只要把宿主轨迹
归一到这一层，三宿主就共用同一条判定链（gold 比对 → SOP 裁定 → 汇总）。
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any


def usage_dict(*, input_tokens: int, output_tokens: int,
               cache_read: int = 0, cache_write: int = 0) -> dict[str, int]:
    """dsh 口径：inputTokens = 未命中缓存的提示 token；total = input + cacheRead + cacheWrite + output。

    宿主若给的是 prompt_tokens（含缓存），调用方先减掉 cache_read/cache_write 再传 input_tokens。
    """
    input_tokens = max(0, int(input_tokens))
    cache_read = max(0, int(cache_read))
    cache_write = max(0, int(cache_write))
    output_tokens = max(0, int(output_tokens))
    return {
        "inputTokens": input_tokens,
        "outputTokens": output_tokens,
        "cacheReadTokens": cache_read,
        "cacheWriteTokens": cache_write,
        "totalTokens": input_tokens + cache_read + cache_write + output_tokens,
    }


def read_jsonl(path: str | Path) -> list[dict[str, Any]]:
    """读 JSONL（容忍半行 / 坏行）。"""
    out: list[dict[str, Any]] = []
    p = Path(path)
    if not p.exists():
        return out
    for line in p.read_text(encoding="utf-8", errors="replace").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            o = json.loads(line)
        except Exception:
            continue
        if isinstance(o, dict):
            out.append(o)
    return out


def write_jsonl(path: str | Path, rows: list[dict[str, Any]], *, append: bool = False) -> None:
    p = Path(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    with p.open("a" if append else "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")


def to_dsh_events(events: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """中间事件 → dsh ndjson 事件（补 status.phase/turn/step 计数）。"""
    out: list[dict[str, Any]] = []
    step = 0
    for ev in events:
        t = ev.get("type")
        if t == "step_start":
            step += 1
            out.append({"type": "status", "phase": "step_start", "turn": 1, "step": step})
        elif t == "step_end":
            out.append({"type": "status", "phase": "step_end", "turn": 1, "step": step,
                        "usage": ev.get("usage") or {}})
        elif t == "session":
            out.append({"type": "session", "sessionId": str(ev.get("sessionId") or ""),
                        "cwd": str(ev.get("cwd") or "")})
        elif t == "thinking":
            if ev.get("text"):
                out.append({"type": "thinking", "text": ev["text"]})
        elif t == "tool_call":
            out.append({"type": "tool_call", "callId": str(ev.get("callId") or ""),
                        "tool": str(ev.get("tool") or ""), "input": ev.get("input") if ev.get("input") is not None else {}})
        elif t == "tool_result":
            st = str(ev.get("status") or "completed")
            out.append({"type": "tool_result", "callId": str(ev.get("callId") or ""),
                        "status": st if st in ("completed", "error") else ("error" if st else "completed"),
                        "result": str(ev.get("result") or "")})
        elif t == "final":
            out.append({"type": "final", "text": str(ev.get("text") or "")})
        elif t in ("session_start", "error"):
            # 错误事件不写入 dsh 形状（dsh 流没有 error 类型）；由调用方写 .err
            continue
    return out


def write_dsh_ndjson(path: str | Path, events: list[dict[str, Any]]) -> int:
    rows = to_dsh_events(events)
    write_jsonl(path, rows)
    return len(rows)
