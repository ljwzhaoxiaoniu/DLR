# AgentScope-based Agent Service

npm 包：`agentscope-tsm-agent`（依赖 `tsm-host-core`；打包就绪 0.1.0，未发布）。

DLR 三宿主之一：把场景「操作层（AGENTS.md）+ 三级语义知识（TSM MCP 工具面）+ 数据面工具」
挂到 **AgentScope 2.x** 的 `Agent` 上跑题，产出与 dsh 同形状的 ndjson，`tsm grade` 统一判定。
**不修改 AgentScope 源码**（只用公开 API：`Agent` / `OpenAIChatModel` / `Toolkit` / `MCPClient` / `FunctionTool`）。

## 用法

```bash
# 单题（场景由第一个参数选；环境由 TSM Host Core/dlr-env.sh 一次导出）
bash "AgentScope-based Agent Service/run_one.sh" birdminidev --qid 11 [--out <round_dir>]
bash "AgentScope-based Agent Service/run_one.sh" dataagentbench --dataset bookreview --qid 1 [--out <root>]
bash "AgentScope-based Agent Service/run_one.sh" cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]

# 跑批（并发 / 波次；输出目录默认 tmp_scripts/agentscope_runs/...）
bash "AgentScope-based Agent Service/run_batch.sh" birdminidev --qids 11,12 --jobs 4
bash "AgentScope-based Agent Service/run_batch.sh" dataagentbench --datasets bookreview --qids 1,2
bash "AgentScope-based Agent Service/run_batch.sh" cloudopsbench --cases "boutique/runtime/1"   # 串行
```

前置：对应场景的 TSM 语义后端已在跑（bird `:28795` / DAB `:28798` / COB `:28796`）。
配置全部来自 `TSM Host Core/dlr-env.sh <场景>`（读 `TSM Core Service/.env` + `dsh_dlr/.env` + `TSM Host Core/config/dlr.env` + `TSM Host Core/config/scenarios/<场景>.env`；场景 AGENTS.md 由场景包的 `tsm-scenario.json` 的 `agents` 字段解析）。

## 产物（与 dsh 同布局 → 评测入口原样可用）

| 场景 | run 目录 | 判定 |
|---|---|---|
| birdminidev | `<round>/raw/<stamp>_<qid>_dlr.ndjson` | `TSM_SCENARIO=scenarios/birdminidev node "TSM Core Service/bin/tsm.mjs" grade --run <round>` |
| dataagentbench | `<out>/<dataset>/query<qid>/<stamp>_<key>/`（`score.json`） | `node scenarios/dataagentbench/eval/summarize.mjs …` |
| cloudopsbench | `<round>/raw/<stamp>_<key>/{meta.yml, *_dlr.ndjson}` | `TSM_SCENARIO=scenarios/cloudopsbench node "TSM Core Service/bin/tsm.mjs" grade --run <round>` |

每题另存：`native/<stamp>_<qid>_agentscope.jsonl`（宿主中间事件：session / step_start / thinking /
tool_call / tool_result / step_end(usage) / final）+ `manifest.json`。
`normalize.py <native.jsonl> <out.ndjson>` 可离线重归一（`TSM Host Core/dlr_py/emit.py`）。

## 设计要点

- **一题一进程一 Agent 一 `AgentState`（唯一 session_id）= 一题一个 shard**：不共享会话状态；事件流由本宿主逐条
  flush 落盘（不依赖 AgentScope 自己的按 shard 内存缓冲日志，超时/崩溃也有半截 native 日志）。
- **工具面与 dsh 同名**：AgentScope MCPTool 天然命名 `mcp__{client.name}__{tool}` →
  `semantic-core` / `dab-tools` / `cloudops-tools` 与 dsh 逐字一致；语义面按 `DLR_TOOLS` 白名单 `enable_tools` 收口。
- **permission = BYPASS**（`PermissionContext(mode=PermissionMode.BYPASS)`）：无人工确认的无人值守跑题
  （MCP 工具默认会 ASK）。
- **skill 工具**：`DLR_SKILLS_DIR` 存在时用 `FunctionTool` 提供 `skill(name)`（读 `<skills>/<name>/SKILL.md`），
  对齐 dsh 的 `skill` 工具语义。
- **注入方式**：AGENTS.md 作为 `Agent(system_prompt=...)`（COB 为按题 instructions）；不注入 runtime state
  （`InjectionConfig(inject_runtime_state=False)`）。
- **数据面**：DAB 的 `dab-tools` 走 `wsl.exe -d Ubuntu-22.04 -e <dabench python> dab_mcp_server.py --run-config …`（stdio，一题一进程）；
  COB 的 `cloudops-tools` 走基准诊断 MCP（`:8000`，一题一进程，随 run 起停）。
