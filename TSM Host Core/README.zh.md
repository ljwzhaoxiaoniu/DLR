# TSM Host Core (`tsm-host-core`)

[English](README.md) | 中文

TSM/DLR 多宿主层的共享包：**场景准备 + 轨迹归一 + 统一配置**。三个宿主包
（`dsh-tsm-agent` / `agentscope-tsm-agent` / `jiuwen-tsm-agent`）都只做「把工具挂到 harness」，
其余都在这层：

- `dlr_py/scenario.py` — 三场景（birdminidev / dataagentbench / cloudopsbench）的题目解析、
  操作层 AGENTS.md 解析、run 目录布局（与 dsh 同布局）、数据面 MCP 连接描述、DAB `score.py`（WSL）、COB 基准 MCP 起停；
- `dlr_py/emit.py` — 宿主无关事件 → dsh `--json` 形状 ndjson（`tsm grade` 唯一认的形状）；
- `dlr_py/state.py` — 按题状态文件（断点续跑：`raw/<qid>.state.json` 等，一题一份、不随 stamp 变；
  `done=true` = rc 0 且产物落盘；`run_batch.sh` 据此跳过已完成题，`--force` 强制重跑）；
- `dlr_py/common.py` — 路径 / WSL 路径 / 端口 / 子进程小工具；
- `dlr-env.sh <场景>` — 一次导出三宿主原生变量（dsh `DEEPSEEK_*` / AgentScope `AGENTSCOPE_*` /
  Jiuwen `API_* MODEL_*`）+ `TSM_MCP_URL` / `DLR_AGENTS_MD` / 场景隔离的 `DSH_HOME` / `JIUWEN_DATA_DIR`；
  并定义 `dlr_precheck`（仓库内走 `TSM Core Service/bin/tsm.mjs`，安装态走 `tsm` CLI）；
- `config/dlr.env` — 公共层（模型 / 429 退避 `DLR_LLM_MAX_RETRIES`·`DLR_LLM_RETRY_DELAY` / 解释器路径）；
  `config/scenarios/<场景>.env` — 场景层（端口 / store / 工具面 / 数据面 / 宿主 patch）。
  解释器与数据面路径（`AGENTSCOPE_PY` / `JIUWEN_PY` / `COB_PY` / `DAB_PY_WSL` / `DAB_WSL_DISTRO`）只从 config 读，代码不写死；
- `dlr-dsh-home.sh` / `dlr-web.sh` — dsh 场景化 work home 预置与场景专属 web 启动。

## 配置读取顺序（系统环境变量永不覆盖）

1. `$DLR_ROOT/TSM Core Service/.env`（机器路径，仓库内才有）
2. `$DLR_ROOT/DSH-based Agent Service/dsh_dlr/.env`（`DEEPSEEK_API_KEY`，仓库内才有）
3. `config/.env`（安装态本地凭据）/ `config/dlr.local.env`（本机覆盖，gitignored）
4. `config/dlr.env`（公共层）
5. `config/scenarios/<场景>.env`（场景层）

## 场景与 AGENTS.md

- 场景目录：仓库内 `scenarios/<场景>`；安装态按场景包 `DLR_SCENARIO_PKG`（如 `tsm-scenario-birdmini`，node 解析）。
- 操作层 AGENTS.md 的解析顺序：`DLR_AGENTS_MD` 显式 env > 场景包 `tsm-scenario.json` 的 `agents` 字段
  （缺省 `AGENTS.md`）> 场景 env 的 `DLR_AGENTS_MD_FALLBACK`（宿主包 / 仓库自带副本）。
- 宿主 work home 按场景隔离：仓库内落 `DSH-based Agent Service/.dsh-homes/<场景>` /
  `JiuwenSwarm-based Agent Service/.jiuwen-home/<场景>`；安装态落 `$TSM_DATA_DIR/hosts/…`（默认 `~/.tsm/hosts`）。

## 用法（仓库内）

```bash
source "TSM Host Core/dlr-env.sh" birdminidev
bash "AgentScope-based Agent Service/run_one.sh" birdminidev --qid 11
bash "JiuwenSwarm-based Agent Service/run_one.sh" birdminidev --qid 11
```
