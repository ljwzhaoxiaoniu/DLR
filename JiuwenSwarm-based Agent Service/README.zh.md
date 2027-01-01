# JiuwenSwarm-based Agent Service

[English](README.md) | 中文

npm 包：`jiuwen-tsm-agent@0.1.0`（依赖 `tsm-host-core`；已上 npm）。

DLR 三宿主之一：用 **JiuwenSwarm（openjiuwen）** 跑场景题——操作层 AGENTS.md + 三级语义知识（TSM MCP 工具面）
+ 数据面工具，产出与 dsh 同形状的 ndjson，`tsm grade` 统一判定。
**不修改 jiuwenswarm / openjiuwen 源码**：只走配置面（`config.yaml` 的 `mcp.servers` / `config/.env` /
`profile/agent/workspace/AGENT.md`）+ 官方入口（`jiuwenswarm-init` / `jiuwenswarm-start` / `jiuwenswarm chat`）。

## work home 隔离（按场景 + 按题）

- **场景 base home**：`$JIUWEN_DATA_DIR` = `JiuwenSwarm-based Agent Service/.jiuwen-home/<场景>/`（`dlr-env.sh` 导出）。
  `jiuwenswarm-init` 只在这里跑一次（不启动服务，保持干净）。换场景 = 换 home。
- **每题 run home**：`<base>/runs/<stamp>_<key>[_slotN]/` —— 从 base 拷贝（~3MB，<1s），写入本题的：
  - `profile/agent/workspace/AGENT.md` ← 场景操作层（bird = `dsh-tsm-agent/AGENTS.md`，DAB = `scenarios/dataagentbench/AGENTS.md`，
    COB = `dsh_cob/AGENTS.md` + 按题答案契约）——openjiuwen 的 `context.agent` 段每次模型调用前按 mtime/size 重读；
  - `config/config.yaml` 的 `mcp.servers`：`_semantic-core_`（工具名 `mcp__semantic-core__<tool>`，与 dsh 同名）
    + `_dab-tools_`（DAB，stdio via `wsl.exe`）/ `_cloudops-tools_`（COB，HTTP `:8000`）；
  - `config/.env`：`API_BASE / API_KEY / MODEL_NAME / MODEL_PROVIDER / ENDPOINT_PROFILE`。
- 每题用**专属端口组**（场景端口组 + `slot*1000`：agent_server / gateway / web / frontend / office_tls）起
  `jiuwenswarm-start app`，跑完 `chat --jsonl` 即停（`--slot N` 供并发槽位；`run_batch.sh` 按波次分槽）。

## 用法

```bash
# 首次：base home 会在 run_one 里自动 init（也可手动；并发首次调用有目录锁 .init.lock，只 init 一次）
#   source "TSM Host Core/dlr-env.sh" birdminidev && JIUWENSWARM_DATA_DIR="$JIUWEN_DATA_DIR" \
#     "$JIUWEN_PY" -m jiuwenswarm.init_workspace

bash "JiuwenSwarm-based Agent Service/run_one.sh" birdminidev --qid 11 [--out <round_dir>] [--slot N]
bash "JiuwenSwarm-based Agent Service/run_one.sh" dataagentbench --dataset bookreview --qid 1 [--out <root>]
bash "JiuwenSwarm-based Agent Service/run_one.sh" cloudopsbench --system boutique --category runtime --case 1 [--out <round_dir>]

bash "JiuwenSwarm-based Agent Service/run_batch.sh" birdminidev --qids 11,12 --jobs 4            # 断点续跑；--force 重跑
bash "JiuwenSwarm-based Agent Service/run_batch.sh" dataagentbench --datasets bookreview --qids 1,2
bash "JiuwenSwarm-based Agent Service/run_batch.sh" cloudopsbench --cases "boutique/runtime/1"   # 串行（基准 MCP 单端口）
```

## 健壮性

- **429 限流重试**：dsh / AgentScope 的退避在模型客户端里；jiuwenswarm 的模型客户端不暴露重试配置 →
  宿主侧按题重试兜底：stderr 或 `chat.error` 帧出现 429 / rate limit / quota 时整题重跑，最多
  `DLR_LLM_MAX_RETRIES`（默认 8）次，第 n 次失败后等 `n × DLR_LLM_RETRY_DELAY`（默认 15s）；
  失败尝试的帧另存 `<key>_jiuwen.frames.tryN.jsonl`，过程记进 `.err`。
- **初始化锁**：base home 首次 `jiuwenswarm-init` 用目录锁（`.init.lock`，原子 `mkdir`）跨进程串行，
  只 init 一次；陈锁 15 分钟回收，异常路径也释放。
- **断点续跑**：每题结束写按题状态文件（`raw/<qid>.state.json` 等，`done=true` = rc 0 且产物落盘）；
  同一 `--out` 再跑 `run_batch.sh` 自动跳过已完成题，`--force` 强制重跑；失败/中断的题照常重试。
- **解释器路径**：`JIUWEN_PY` 只在 config（`TSM Host Core/config/dlr.env` / `dlr.local.env`），代码不写死；
  manifest 的 `model` 三宿主统一取 `DLR_MODEL`。

## 产物与归一

- 原生日志：`<run_dir>/<key>_jiuwen.frames.jsonl`（`jiuwenswarm chat --jsonl` 网关事件帧）
- 归一：`to_dsh_ndjson.py <frames.jsonl> <out.ndjson> [--native <events.jsonl>]`（run_one.py 跑完自动做）
  → 中间事件 `native/<key>_jiuwen.native.jsonl` → dsh 形状 `<key>_dlr.ndjson`
- 评测入口与 dsh / AgentScope 完全相同（见 `AgentScope-based Agent Service/README.md` 的表）

## 帧口径（实核）

- `chat.reasoning` / `chat.delta`：流式 thinking / 文本增量
- `chat.tool_call`：`tool_call`（`tool_name` + `tool_args`）；`chat.tool_result`：`rendered_result` / `tool_result`（+ status）
- `chat.usage_metadata`：`metadata.usage_metadata.input_tokens/output_tokens/cache_read_tokens/cache_write_tokens`
  → dsh `usage`（`inputTokens` = 未命中缓存的提示 token；`total` = input + cacheRead + cacheWrite + output）
- `chat.final`：信封复用（`llm_call_start` / `output_phase` / `llm_call_end` / …），只有 `event_type` 为空或
  `chat.final` 的才是最终回答（与 `jiuwenswarm.channels.cli.events.is_content_final` 同口径）
- `chat.error` → `.err` + rc 非 0

## 与 dsh / AgentScope 的已知差异（框架行为，未改 harness 源码）

- **内置工具面**：JiuwenSwarm `--mode agent` 的 deep agent 自带一批内置工具（bash / 读写文件 / 技能等），
  无法通过 config 关闭（`modes.*` 的 `tools` 只对 code/team 生效；工具白名单只在请求带 `agent_definition` 时安装，
  CLI 不透传）。语义面工具本身与 dsh 同名、数量一致（8/7/3，`progressive_tool_enabled: false` 后直接暴露，
  不再折叠进 `tool_search`/`tool_call` 元工具）。AGENTS.md 仍声明"本组合没有 shell、文件读写…"——
  实际是否越界使用内置工具属于 E4 的 compliance/框架差异记录项（不改 harness、不做 per-framework prompt 调优）。
- **config.yaml 的 `mcp.servers` 按题改写**（DAB 的 dab-tools `--run-config` 路径每题不同；COB 的 cloudops-tools
  端口固定）——所以一题一个 run home（拷贝自场景 base home），而不是共享一个 home。
