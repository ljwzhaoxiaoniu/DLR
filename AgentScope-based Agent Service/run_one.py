#!/usr/bin/env python3
"""AgentScope 单题运行器（DLR 三宿主之一：dsh / AgentScope / JiuwenSwarm）

把场景「操作层（AGENTS.md）+ 三级语义知识（TSM MCP 工具面）+ 数据面工具」挂到一个
AgentScope Agent 上跑一题，产出与 dsh 同形状的 ndjson（tsm grade 统一判定）。

不修改 AgentScope 任何源码：只用公开 API（Agent / OpenAIChatModel / Toolkit / MCPClient /
FunctionTool / reply_stream 事件流）。

用法（先由 run_one.sh 经 TSM Host Core/dlr-env.sh 导出场景环境变量）:
  run_one.py --scenario birdminidev --qid 11 [--out <round_dir>]
  run_one.py --scenario dataagentbench --dataset bookreview --qid 1 [--out <root>]
  run_one.py --scenario cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]

产物（与 dsh 同布局，评测入口原样可用）:
  birdminidev    <round>/raw/<stamp>_<qid>_dlr.ndjson     → tsm grade --run <round>
  dataagentbench <out>/<dataset>/query<qid>/<stamp>_<key>/ → score.py → score.json
  cloudopsbench  <round>/raw/<stamp>_<key>/{meta.yml, *.ndjson} → tsm grade --run <round>
  + native/<...>_agentscope.jsonl（宿主中间事件日志：可重归一 / 取证）
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
import time
import traceback
from pathlib import Path

HOST = "agentscope"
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

from dlr_py import common, emit, scenario  # noqa: E402


class NativeLog:
    """宿主中间事件日志（一行一个 JSON；同时攒在内存里给归一器用）。"""

    def __init__(self, path: Path):
        path.parent.mkdir(parents=True, exist_ok=True)
        self.path = path
        self.f = path.open("w", encoding="utf-8")
        self.events: list[dict] = []

    def write(self, ev: dict) -> None:
        self.events.append(ev)
        self.f.write(json.dumps(ev, ensure_ascii=False) + "\n")
        self.f.flush()

    def close(self) -> None:
        try:
            self.f.close()
        except Exception:
            pass


def parse_args() -> argparse.Namespace:
    ap = argparse.ArgumentParser(description="AgentScope DLR runner")
    ap.add_argument("--scenario", default=os.environ.get("DLR_SCENARIO", ""))
    ap.add_argument("--qid", default="")
    ap.add_argument("--dataset", default="")
    ap.add_argument("--system", default="")
    ap.add_argument("--category", default="")
    ap.add_argument("--case", default="")
    ap.add_argument("--out", default="")
    ap.add_argument("--max-iters", type=int, default=int(os.environ.get("DLR_AGENT_MAX_ITERS", "60")))
    ap.add_argument("--stamp", default="")
    return ap.parse_args()


def _make_skill_tool():
    """AGENTS.md 提到的 `skill` 工具：加载 skills/<name>/SKILL.md（对齐 dsh 的 skill 工具语义）。"""
    from agentscope.tool import FunctionTool

    skills_dir = common.env("DLR_SKILLS_DIR")
    if not skills_dir or not Path(skills_dir).is_dir():
        return None

    def skill(name: str) -> str:
        """Load the full instructions for a named skill (e.g. `paradigm`)."""
        p = Path(skills_dir) / str(name) / "SKILL.md"
        if not p.exists():
            return f"skill {name!r} not found"
        return p.read_text(encoding="utf-8")

    return FunctionTool(
        skill,
        name="skill",
        description=(
            "Load the full instructions for a skill. Call it before acting on a task that names or clearly "
            "matches a skill in the session skill catalog (available: paradigm)."
        ),
        input_schema={
            "type": "object",
            "properties": {"name": {"type": "string", "description": "The exact skill name."}},
            "required": ["name"],
        },
        is_read_only=True,
    )


async def _connect_clients(spec: scenario.Spec):
    """建语义面 + 数据面 MCP 客户端（stateful），返回 (clients, toolkit)。"""
    from agentscope.mcp import HttpMCPConfig, MCPClient, StdioMCPConfig
    from agentscope.tool import Toolkit

    clients: list = []

    sem = MCPClient(
        name="semantic-core",
        is_stateful=True,
        mcp_config=HttpMCPConfig(url=spec.mcp_url, timeout=120.0),
        enable_tools=list(spec.semantic_tools) if spec.semantic_tools else None,
    )
    await sem.connect()
    clients.append(sem)

    if spec.data_tools:
        dt = spec.data_tools
        if dt.get("transport") == "stdio":
            cfg = StdioMCPConfig(command=dt["command"], args=list(dt.get("args") or []),
                                 cwd=dt.get("cwd"), env=dt.get("env"))
        else:
            cfg = HttpMCPConfig(url=dt["url"], timeout=120.0)
        dc = MCPClient(name=dt["name"], is_stateful=True, mcp_config=cfg)
        await dc.connect()
        clients.append(dc)

    tools = []
    skill = _make_skill_tool()
    if skill is not None:
        tools.append(skill)
    tk = Toolkit(mcps=clients, tools=tools)
    return clients, tk


async def _run_agent(spec: scenario.Spec, args: argparse.Namespace, native: NativeLog) -> int:
    from agentscope.agent import Agent, ContextConfig, InjectionConfig, ReActConfig
    from agentscope.credential import OpenAICredential
    from agentscope.event import EventType
    from agentscope.message import UserMsg
    from agentscope.model import OpenAIChatModel
    from agentscope.permission import PermissionContext, PermissionMode
    from agentscope.state import AgentState

    api_key = common.env("AGENTSCOPE_API_KEY") or common.env("DEEPSEEK_API_KEY")
    if not api_key:
        raise SystemExit("[agentscope] 缺 API key（AGENTSCOPE_API_KEY / DEEPSEEK_API_KEY；检查 TSM Host Core/dlr-env.sh）")
    base_url = common.env("AGENTSCOPE_BASE_URL", "https://api.deepseek.com")
    model_name = common.env("AGENTSCOPE_MODEL", "deepseek-flash")
    ctx_window = int(common.env("DLR_CONTEXT_WINDOW", "1048576"))
    # 429 退避：必须大退避（配额窗口 30 成功 + 40 请求/分钟，贴着重试 = 自我锁死）；默认 8 次 × 15s 起
    max_retries = int(common.env("DLR_LLM_MAX_RETRIES", "8"))
    retry_delay = float(common.env("DLR_LLM_RETRY_DELAY", "15.0"))

    credential = OpenAICredential(api_key=api_key, base_url=base_url)
    model = OpenAIChatModel(
        credential=credential,
        model=model_name,
        stream=True,
        max_retries=max_retries,
        retry_delay=retry_delay,
        context_size=ctx_window,
        client_kwargs={"timeout": 600.0},
    )

    clients, tk = await _connect_clients(spec)
    st = AgentState(permission_context=PermissionContext(mode=PermissionMode.BYPASS))
    agent = Agent(
        name="tsm-agent",
        system_prompt=spec.system_prompt,
        model=model,
        toolkit=tk,
        state=st,
        react_config=ReActConfig(max_iters=int(args.max_iters)),
        context_config=ContextConfig(trigger_ratio=0.8, reserve_ratio=0.1),
        injection_config=InjectionConfig(inject_runtime_state=False),
    )

    session_id = str(st.session_id)
    native.write({"type": "session", "sessionId": session_id, "cwd": os.getcwd()})

    thinking: dict[str, str] = {}
    text_buf: dict[str, str] = {}
    tc_name: dict[str, str] = {}
    tc_args: dict[str, str] = {}
    tc_emitted: set[str] = set()
    tr_text: dict[str, str] = {}
    final_text = ""
    rc = 0

    def flush_tool_call(cid: str) -> None:
        if cid in tc_emitted:
            return
        tc_emitted.add(cid)
        raw = tc_args.get(cid, "")
        inp: object
        try:
            inp = json.loads(raw) if raw.strip() else {}
        except Exception:
            inp = {"_raw": raw}
        native.write({"type": "tool_call", "callId": cid, "tool": tc_name.get(cid, "?"), "input": inp})

    try:
        stream = agent.reply_stream(UserMsg(name="user", content=spec.prompt), yield_final_msg=True)
        async for item in stream:
            if not hasattr(item, "type") or not isinstance(item.type, str) or item.type not in EventType.__members__.values():
                # 最终 Msg（yield_final_msg=True 时产出）——取文本块拼 final
                blocks = getattr(item, "content", None) or []
                texts = [b.text for b in blocks if getattr(b, "type", "") == "text" and getattr(b, "text", None)]
                if texts:
                    final_text = "".join(texts)
                continue
            et = item.type
            if et == EventType.MODEL_CALL_START:
                native.write({"type": "step_start"})
            elif et == EventType.MODEL_CALL_END:
                usage = emit.usage_dict(
                    input_tokens=int(item.input_tokens) - int(item.cache_input_tokens) - int(item.cache_creation_input_tokens),
                    output_tokens=int(item.output_tokens),
                    cache_read=int(item.cache_input_tokens),
                    cache_write=int(item.cache_creation_input_tokens),
                )
                native.write({"type": "step_end", "usage": usage})
            elif et == EventType.THINKING_BLOCK_DELTA:
                thinking[item.block_id] = thinking.get(item.block_id, "") + (item.delta or "")
            elif et == EventType.THINKING_BLOCK_END:
                txt = thinking.pop(item.block_id, "")
                if txt.strip():
                    native.write({"type": "thinking", "text": txt})
            elif et == EventType.TEXT_BLOCK_DELTA:
                text_buf[item.block_id] = text_buf.get(item.block_id, "") + (item.delta or "")
            elif et == EventType.TEXT_BLOCK_END:
                text_buf.pop(item.block_id, None)
            elif et == EventType.TOOL_CALL_START:
                tc_name[item.tool_call_id] = item.tool_call_name
                tc_args[item.tool_call_id] = ""
            elif et == EventType.TOOL_CALL_DELTA:
                tc_args[item.tool_call_id] = tc_args.get(item.tool_call_id, "") + (item.delta or "")
            elif et == EventType.TOOL_CALL_END:
                flush_tool_call(item.tool_call_id)
            elif et == EventType.TOOL_RESULT_START:
                flush_tool_call(item.tool_call_id)
                tr_text.setdefault(item.tool_call_id, "")
            elif et == EventType.TOOL_RESULT_TEXT_DELTA:
                tr_text[item.tool_call_id] = tr_text.get(item.tool_call_id, "") + (item.delta or "")
            elif et == EventType.TOOL_RESULT_END:
                flush_tool_call(item.tool_call_id)
                state = str(getattr(item, "state", "") or "")
                ok = state in ("success", "ToolResultState.SUCCESS", "")
                native.write({
                    "type": "tool_result", "callId": item.tool_call_id,
                    "status": "completed" if ok else "error",
                    "result": tr_text.pop(item.tool_call_id, ""),
                })
            elif et in (EventType.REQUIRE_USER_CONFIRM, EventType.REQUIRE_EXTERNAL_EXECUTION):
                common.append_err(spec.err_path, f"[agentscope] unexpected interactive event: {et}")
            elif et == EventType.REPLY_END:
                fr = str(getattr(item, "finished_reason", "") or "")
                if fr and fr not in ("completed", "ReplyFinishedReason.COMPLETED"):
                    common.append_err(spec.err_path, f"[agentscope] reply finished_reason={fr} error={getattr(item, 'error', None)}")
                    if "error" in fr.lower():
                        rc = 1
    except Exception:
        common.append_err(spec.err_path, traceback.format_exc())
        rc = 1
    finally:
        for cid in list(tc_name):
            if cid not in tc_emitted and tr_text.get(cid) is not None:
                flush_tool_call(cid)
        # final：优先 reply_stream 的最终 Msg；没有就用已产出的文本块拼
        if not final_text:
            final_text = "".join(v for v in text_buf.values())
        native.write({"type": "final", "text": final_text})
        for c in clients:
            try:
                await c.close()
            except Exception:
                pass
    return rc


def main() -> int:
    args = parse_args()
    spec = scenario.prepare(
        args.scenario, host=HOST, qid=args.qid, out=args.out,
        dataset=args.dataset, system=args.system, category=args.category, case=args.case,
        stamp=args.stamp,
    )
    native = NativeLog(spec.native_path)
    rc = 1
    started = time.time()
    try:
        if spec.scenario == "cloudopsbench":
            with scenario.cob_bench_mcp(spec):
                rc = asyncio.run(_run_agent(spec, args, native))
        else:
            rc = asyncio.run(_run_agent(spec, args, native))
    except SystemExit:
        raise
    except Exception:
        common.append_err(spec.err_path, traceback.format_exc())
        print(traceback.format_exc(), file=sys.stderr)
        rc = 1
    finally:
        native.close()

    # 归一：宿主中间事件 → dsh ndjson 形状（tsm grade / convert.mjs 吃的唯一形状）
    events = emit.read_jsonl(spec.native_path)
    n = emit.write_dsh_ndjson(spec.ndjson_path, events)

    extra: dict = {"elapsed_sec": round(time.time() - started, 1), "events": n}
    score_rc = -1
    if spec.scenario == "cloudopsbench":
        scenario.write_cob_meta(spec, rc)
    elif spec.scenario == "dataagentbench":
        if rc == 0:
            score_rc, score = scenario.dab_score(spec)
            if score is not None:
                extra["is_valid"] = bool(score.get("is_valid"))
                extra["reason"] = score.get("reason", "")
        else:
            # 跑挂了也落一份 invalid score.json（summarize 口径：无 return_answer）
            score_rc, score = scenario.dab_score(spec)
            if score is not None:
                extra["is_valid"] = bool(score.get("is_valid"))

    scenario.write_manifest(
        spec, host=HOST, model=common.env("DLR_MODEL", "deepseek-flash"),
        rc=rc, score_rc=score_rc, timeout_sec=int(common.env("TIMEOUT", common.env("DLR_TIMEOUT", "600"))),
        extra=extra,
    )
    print(f"rc={rc} scenario={spec.scenario} key={spec.key} ndjson={spec.ndjson_path} events={n}")
    if rc != 0:
        print("--- stderr 末尾 ---")
        tail = spec.err_path.read_text(encoding="utf-8", errors="replace").splitlines()[-15:] if spec.err_path.exists() else []
        print("\n".join(tail))
    return rc


if __name__ == "__main__":
    sys.exit(main())
