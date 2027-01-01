# 发布记录（Releases）

TSM / DLR 各 npm 包的发布状态、宿主框架兼容性与近期变更。
最后更新：2027-01-01。（English: [RELEASES.md](RELEASES.md)）

状态说明：**published** = npm 上已发布该版本 · **local ahead** = 仓库在已发布版本之后还有改动（下一版待发） · **pack-ready** = 从未发布。

当前发布：**[v2.1.0](https://github.com/ljwzhaoxiaoniu/DLR/releases/tag/v2.1.0)**（2027-01-01）——GitHub Release 正文 = 下方「近期变更」的 v2.1.0 节。

## npm 包

| 包 | 目录 | npm | 本地 | 状态 | 说明 / 下一版 |
|---|---|---|---|---|---|
| `tsm-core-dlr` | `TSM Core Service/` | 1.1.4 | 1.1.4 | published · 同步 | 1.1.4：`agentJudge` v2 —— `PENDING`/`UNCERTAIN` 行的可选 LLM 仲裁 → `agent_judge` / `judge_reason` 两列（档位 CORRECT/WRONG/UNCERTAIN/OVERTURNED；SOP `Expected` 以 ANSWER KEY 传入；最终回答上限 30000 字；每次 run 缓存；`TSM_AGENT_JUDGE_APPLY=1` 写回 `ruling`；`TSM_AGENT_JUDGE=0` / `--no-judge` 关）、安装态默认场景规则（检出不带 `scenarios/` 时必须显式 `TSM_SCENARIO`） |
| `tsm-scenario-birdmini` | `scenarios/birdminidev/` | 1.0.7 | 1.0.7 | published · 同步 | 1.0.7：场景包自带 `AGENTS.md` + `tsm-scenario.json` 的 `agents` 字段 |
| `tsm-scenario-cloudopsbench` | `scenarios/cloudopsbench/` | 0.1.7 | 0.1.7 | published · 同步 | 0.1.7：`AGENTS.md` + `agents` 字段、`eval/convert.mjs` 的 ndjson 轨迹回退 + `meta.yml` 仅按 LF 解析 |
| `tsm-scenario-dataagentbench` | `scenarios/dataagentbench/` | 0.2.2 | 0.2.2 | published · 同步 | 0.2.2：`agents` 字段 + README |
| `tsm-scenario-bizagentbench` | `scenarios/bizagentbench/` | 0.1.2 | 0.1.2 | published · 同步 | — |
| `dsh-tsm-agent` | `DSH-based Agent Service/dsh-tsm-agent/` | 0.2.8 | 0.2.8 | published · 同步 | 0.2.8：仅文档 —— README 按 dsh `0.4.0-rc.2` 复核（bundle 代码未变） |
| `dsh-tsm-eval` | `DSH-based Agent Service/dsh-tsm-eval/` | 0.1.3 | 0.1.3 | published · 同步 | — |
| `tsm-host-core` | `TSM Host Core/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 待发 | 0.1.1：README 双语（英文主 `README.md` + `README.zh.md` + `README.i18n.yaml`）；共享宿主层：场景准备、dsh 形状 ndjson 写出/归一、按题状态 + 批跑续跑、429 退避配置、按场景 `dlr-env.sh`、按场景隔离的宿主 home |
| `agentscope-tsm-agent` | `AgentScope-based Agent Service/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 待发 | 0.1.1：README 双语（同上）；AgentScope 2.x 宿主：一题一进程一 `AgentState`、PID 队列批跑、429 退避、`--force` 续跑 |
| `jiuwen-tsm-agent` | `JiuwenSwarm-based Agent Service/` | 0.1.0 | **0.1.1** | local ahead · 0.1.1 待发 | 0.1.1：README 双语（同上）；JiuwenSwarm 宿主：每题 run home + 端口槽位、base home 初始化锁、429 重试、`--force` 续跑 |

## 宿主框架兼容性

| 宿主 | 版本 | 已验证 | 备注 |
|---|---|---|---|
| dsh | `@deepseek-ai/dsh@0.4.0-rc.2`（npm `latest`，2027-01-01） | 2027-01-01 冒烟：`--dump-config` 对 `dsh_dlr` / `dsh_cob` / `dsh_dab` 三个 patch 零告警（`dsh_dlr/dsh-web.patch.yml` 也是）；bird q11 端到端 rc=0（7 步 · 9 次工具调用 · 44 行事件 · final completed）；`dsh-eval doctor` 宿主侧检查在 0.4.0-rc.2 上全过（后端停着时 9/11，2 项失败只是后端/MCP 可达性探测） | dsh ≥ 0.4 走 **Messages（Anthropic 兼容）协议**：`DEEPSEEK_BASE_URL` 必须是 Messages 根 —— `https://api.deepseek.com/anthropic`（`TSM Host Core/config/dlr.env` 的 `DLR_DSH_BASE_URL`；写成 OpenAI 根会 HTTP 404）。**未在该版本上重跑成绩**：500 题跑批产出于 `0.1.7-alpha.1`，12 月 dlr-v2 重跑于 `0.3.0-rc.4`。 |
| AgentScope | 2.0.13 | 2026-12-30 冒烟：bird q11 PASS；DAB `bookreview` q1 `is_valid`；COB `boutique/runtime/1` JRA 1.0 | `agentscope-tsm-agent`；模型客户端按 `DLR_LLM_MAX_RETRIES` × `DLR_LLM_RETRY_DELAY` 做 429 退避 |
| JiuwenSwarm | openjiuwen 0.1.23.post1 | 2026-12-30 冒烟：bird q11 PASS；DAB `bookreview` q1 `is_valid`；COB `boutique/runtime/1` MC/EOC/ECR 判 1.0（模型漏写最终 JSON 契约 → CA/FA/JRA 0） | `jiuwen-tsm-agent`；宿主侧 429 重试 |

冒烟跑是宿主适配的集成检查，不是基准成绩。

## 近期变更

### v2.1.0 — 2027-01-01

多宿主层 · `agentJudge` · 健壮性加固 · dsh 0.4.0-rc.2 兼容。

**本次发布的包**

| 包 | 版本 | 要点 |
|---|---|---|
| `tsm-core-dlr` | 1.1.4 | `agentJudge` —— `tsm grade` 对 `PENDING`/`UNCERTAIN` 行的可选 LLM 仲裁（`agent_judge` / `judge_reason` 两列；档位 `CORRECT`/`WRONG`/`UNCERTAIN`/`OVERTURNED`；SOP `Expected` 以 ANSWER KEY 传入；最终回答上限 30000 字；每次 run 缓存；`TSM_AGENT_JUDGE_APPLY=1` 把裁定写回 `ruling`；`TSM_AGENT_JUDGE=0` / `--no-judge` 关闭）；安装态默认场景规则（检出不带 `scenarios/` 时须显式 `TSM_SCENARIO`） |
| `tsm-host-core` | 0.1.0（新） | 共享宿主层：场景准备、dsh 形状 ndjson 写出/归一、按题状态文件 + 批跑续跑、429 退避配置、按场景 `dlr-env.sh`、按场景隔离的宿主 home |
| `agentscope-tsm-agent` | 0.1.0（新） | AgentScope 2.x 宿主：一题一进程一 `AgentState`、PID 队列批跑、429 退避、`--force` 续跑 |
| `jiuwen-tsm-agent` | 0.1.0（新） | JiuwenSwarm 宿主：每题 run home + 端口槽位、base home 初始化锁、429 重试、`--force` 续跑 |
| `tsm-scenario-birdmini` | 1.0.7 | 场景包自带 `AGENTS.md` + `tsm-scenario.json` 的 `agents` 字段 |
| `tsm-scenario-cloudopsbench` | 0.1.7 | `AGENTS.md` + `agents` 字段；`eval/convert.mjs` 的 ndjson 轨迹回退 + `meta.yml` 仅按 LF 解析 |
| `tsm-scenario-dataagentbench` | 0.2.2 | `agents` 字段 + README |
| `dsh-tsm-agent` | 0.2.8 | 仅文档 —— README 按 `@deepseek-ai/dsh@0.4.0-rc.2` 复核 |

**要点**

- **三宿主一层**：`dsh`、AgentScope、JiuwenSwarm 共用同一份场景操作层（`AGENTS.md` 归场景包）、同一套 TSM MCP 工具面、同一条 ndjson → `tsm grade` 判定链路。
- **健壮性**：按题状态文件（`raw/<qid>.state.json` 等）+ 批跑续跑（`--force` 重跑）、429 退避（`DLR_LLM_MAX_RETRIES=8`、`DLR_LLM_RETRY_DELAY=15.0`）、显式 PID 队列并发、Jiuwen base home 初始化锁、解释器路径只在 config。
- **dsh 0.4.0-rc.2 兼容**：`DEEPSEEK_BASE_URL` 默认改为 Messages（Anthropic 兼容）根 `https://api.deepseek.com/anthropic`（`DLR_DSH_BASE_URL`）；dsh patch 清理（`--dump-config` 零告警）。
- 未在 dsh 0.4.0-rc.2 上重跑基准成绩：500 题跑批产出于 `0.1.7-alpha.1`，12 月 dlr-v2 重跑于 `0.3.0-rc.4`。

### 2027-01-01 — 宿主层三包 0.1.1（README 双语化）

- `tsm-host-core` / `agentscope-tsm-agent` / `jiuwen-tsm-agent` 0.1.1：README 改为双语 —— 英文主 `README.md` + `README.zh.md` + `README.i18n.yaml`（与 `dsh-tsm-agent` / `dsh-tsm-eval` 同约定）；`files` 含两侧 README；无代码改动。

### 2027-01-01 — agentJudge v2（档位 · ANSWER KEY · 不截断 · 缓存）

- **答案不截断**：判分员看到最终回答上限 30 000 字（旧版 6000 头尾 7:3 截断会把列表题中段切掉 → 把对的判成 WRONG）；gold 4000、SOP 口径节 6000（原 1500）。
- **档位与判据**：新增 `OVERTURNED` 档；SOP 的 `Expected` 以 ANSWER KEY 传入（权威依据，SOP 口径 > gold）；列表题要求全枚举；计数 / 取前 N 条类按 Expected 判 WRONG（不判部分对或 UNCERTAIN）。
- **缓存**：`<run>/agent_judge_cache.json`，键 `sha256(PROMPT_VERSION + model + SYSTEM_PROMPT + user prompt)`；同一份 run 重判零调用、可复现；`TSM_AGENT_JUDGE_CACHE=0` 关；`TSM_AGENT_JUDGE_CONCURRENCY`（默认 3）；失败调用不缓存。
- **清单与写回**：「Agent 改判清单」表改为 `qid | 库 | gold 判定 | 原评定 | agent 裁定 | 理由`；`TSM_AGENT_JUDGE_APPLY=1` 把非 `UNCERTAIN` 的裁定写回 `ruling`（默认只写旁证列）。

### 2027-01-01 — dsh 0.4.0-rc.2 兼容
- `TSM Host Core/dlr-env.sh`：`DEEPSEEK_BASE_URL` 改由新的 `DLR_DSH_BASE_URL`（`TSM Host Core/config/dlr.env`）默认导出 `https://api.deepseek.com/anthropic`。dsh 0.4.0-rc.2 的 `deepseek-official` 路由走 Messages 协议，旧的 OpenAI 根会 `HTTP_404`。AgentScope / Jiuwen 仍用 OpenAI 兼容的 `DLR_API_BASE`。
- dsh patch（`dsh_dlr`、`dsh_cob`、`dsh_dab`）：删去 3 个上游已移除的 id（`tool-subagent-list-agents` 自 0.2.1-rc.2；`tool-workflow` / `workflow-ptc` 自 0.3.0-rc.3），并禁掉 `agent-team` / `tool-agent-team`；0.4.0-rc.2 上 `--dump-config` 零告警。
- `agentJudge` 不再回退读 `DEEPSEEK_BASE_URL`（它现在是 Messages 根）：`TSM_AGENT_JUDGE_BASE_URL` | `DLR_API_BASE` | `https://api.deepseek.com`。
- 文档：dsh 版本引用从 `0.2.0-rc.2` 更新为 `0.4.0-rc.2`；`dsh_dlr/.env.example` 注明 Messages 根。

### 2026-12-31 — 多宿主健壮性加固
- 429 退避配置 `DLR_LLM_MAX_RETRIES=8` / `DLR_LLM_RETRY_DELAY=15.0`（AgentScope 传给 `OpenAIChatModel`；Jiuwen 遇 429/配额信号按题重试，失败帧另存 `.tryN.jsonl`）。
- 按题状态文件（`raw/<qid>.state.json` 等；`done` = rc 0 且产物落盘）+ 批跑续跑：同 `--out` 跳过已完成题，`--force` 重跑；AgentScope 批跑改显式 PID 队列（不用 bash `wait -n`）；Jiuwen base home 初始化锁。
- manifest 的 `model` 统一取 `DLR_MODEL`；解释器路径（`AGENTSCOPE_PY` / `JIUWEN_PY` / `COB_PY` / `DAB_PY_WSL`）只从配置读。

### 2026-12-30 — 多宿主层、npm 打包、agentJudge
- 新包 `tsm-host-core`、`agentscope-tsm-agent`、`jiuwen-tsm-agent`（v2.1.0 中以 0.1.0 发布）；`AGENTS.md` 归场景包（`tsm-scenario.json` → `agents`）；按场景隔离的 `DSH_HOME` / Jiuwen data home。
- `tsm grade` 接入 `agentJudge`（bird）；COB `convert.mjs` 增加无会话日志时的 ndjson 轨迹回退。
- `docs/paper/` 取消仓库跟踪（本地保留）。

## 发布方式

版本号 bump 后在各包目录走 npm staged publish：`npm stage publish` → `npm stage approve`（2FA）。
先发 `tsm-host-core` —— 两个宿主适配包依赖 `tsm-host-core`（`^0.1.0`）。
