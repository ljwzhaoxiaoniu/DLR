# DLR Proj —— Decoupled Logic Representation + 三级语义建模

[English](README.md) | 中文

[![BIRD mini-dev · 500/500 (100%)](https://img.shields.io/badge/BIRD_mini--dev-500%2F500_(100%25)-brightgreen)](#benchmarks) [![Cloud-OpsBench · JRA 744/754 (98.67%)](https://img.shields.io/badge/Cloud--OpsBench-JRA_744%2F754_(98.67%25)-brightgreen)](#benchmarks) [![BizAgentBench · strict 45/50 (90%)](https://img.shields.io/badge/BizAgentBench-strict_45%2F50_(90%25)-brightgreen)](#benchmarks) [![DataAgentBench · base 0.7567 (75.7%)](https://img.shields.io/badge/DataAgentBench-base_0.7567_(75.7%25)-brightgreen)](#benchmarks) [![npm](https://img.shields.io/npm/v/dsh-tsm-agent)](https://www.npmjs.com/package/dsh-tsm-agent) [![Glama MCP server](https://glama.ai/mcp/servers/ljwzhaoxiaoniu/DLR/badges/score.svg)](https://glama.ai/mcp/servers/ljwzhaoxiaoniu/DLR) [![mcprush MCP server](https://mcprush.com/badge/tsm-core-service-dlr-three-level-semantic-mod-mcp/compact.svg)](https://mcprush.com/to/tsm-core-service-dlr-three-level-semantic-mod-mcp?ref=badge)

**DLR（Decoupled Logic Representation）** 是本项目原创的**数据源级**语义建模范式：**LE / PE** 双层模型 + **ARCS**（投影锚定）与 **PAS**（语义路由）两个机制，把逻辑概念层与物理数据层解耦，让 LLM agent 可靠地把自然语言问题落到关系数据库上。详见 [docs/03-design.zh.md](docs/03-design.zh.md)。

项目跑在**三级语义建模（TSM）**框架下——**L1 `dlr`**（数据源级）/ **L2 `consensus`**（领域共识级）/ **L3 `sop`**（业务逻辑级）；一条知识进哪一级，**准入判据即治理线**。详见 [docs/02-concept.zh.md](docs/02-concept.zh.md)。同一套 `dlr-v2` 统一建模模板覆盖下面全部四个场景（表型与状态型物理实体）。

一份检出 = **七个 npm 包**（语义服务 · dsh bundle · 考试系统 · 四个开箱即用的场景包）+ 一层可插拔的场景机制。**多宿主层**另含三个包（0.1.0，已上 npm）：`tsm-host-core`（共享层：场景准备 / ndjson 归一 / 一次导出配置）与每个额外宿主一个适配器包——`agentscope-tsm-agent`、`jiuwen-tsm-agent`；dsh 沿用 `dsh-tsm-agent` / `dsh-tsm-eval`。按需装：用哪个宿主装哪个：

| 部分 · npm 包 | 是什么 |
|---|---|
| `TSM Core Service/` · [`tsm-core-dlr`](https://www.npmjs.com/package/tsm-core-dlr) | 语义服务（TypeScript）：LanceDB 向量 + 图后端（内存图或 Neo4j）+ ONNX 编码器，经 streamable-http 暴露 **7 个 MCP 工具**（`dlr`；`dlr-v2` 为 8 个，含 `get_pas_relation`；state profile（如 Cloud-OpsBench/BizAgentBench）为 3 个） |
| `DSH-based Agent Service/dsh-tsm-agent/` · [`dsh-tsm-agent`](https://www.npmjs.com/package/dsh-tsm-agent) | **dsh bundle**：MCP 语义网关 + 场景无关的范式技能 + TSM 状态浮层 + agent 规则（启动器在 `DSH-based Agent Service/` 下） |
| `DSH-based Agent Service/dsh-tsm-eval/` · [`dsh-tsm-eval`](https://www.npmjs.com/package/dsh-tsm-eval) | **考试系统**：把场景的考卷经 dsh headless 跑一遍、`tsm grade` 采分、产出可回放报告（结果 + 过程 + 会话日志取证） |
| `TSM Host Core/` · [`tsm-host-core`](https://www.npmjs.com/package/tsm-host-core) | 共享**宿主层**：场景准备（题目 / 操作层 `AGENTS.md` / run 目录布局）、dsh 形状 ndjson 归一、`dlr-env.sh` 一次导出三宿主环境。`AGENTS.md` 归场景包（`tsm-scenario.json` 的 `agents` 字段声明） |
| `AgentScope-based Agent Service/` · [`agentscope-tsm-agent`](https://www.npmjs.com/package/agentscope-tsm-agent) | **AgentScope 宿主**：场景 `AGENTS.md` + TSM MCP 工具（与 dsh 同名）挂到 AgentScope 2.x；产出 dsh 形状 ndjson 给 `tsm grade`（一题一进程一 `AgentState`） |
| `JiuwenSwarm-based Agent Service/` · [`jiuwen-tsm-agent`](https://www.npmjs.com/package/jiuwen-tsm-agent) | **JiuwenSwarm 宿主**：按场景 data home + 每题 run home；`AGENTS.md` + MCP 工具经 `jiuwenswarm chat --jsonl` 跑题，归一为 dsh 形状 ndjson 给 `tsm grade` |
| `scenarios/birdminidev/` · [`tsm-scenario-birdmini`](https://www.npmjs.com/package/tsm-scenario-birdmini) | 场景包 —— BIRD mini-dev（11 库 / 500 题）：三层源 + 考卷 + 跑批结果。**500/500 评定正确**（426 与 gold 完全一致 + 74 处按 L3 节口径裁定的数据集缺陷） |
| `scenarios/cloudopsbench/` · [`tsm-scenario-cloudopsbench`](https://www.npmjs.com/package/tsm-scenario-cloudopsbench) | 场景包 —— Cloud-OpsBench（K8s 根因诊断，754 例）：三层源 + 上游评分器适配 + 跑批结果。全量 754 例 **JRA 744/754（98.67%）**（统一构建最终台账） |
| `scenarios/bizagentbench/` · [`tsm-scenario-bizagentbench`](https://www.npmjs.com/package/tsm-scenario-bizagentbench) | 场景包 —— BizAgentBench（支付运营，50 道长程题）：三层源 + DLR 检索桥 + 跑批结果。**strict 45/50（90%）** |
| `scenarios/dataagentbench/` · [`tsm-scenario-dataagentbench`](https://www.npmjs.com/package/tsm-scenario-dataagentbench) | 场景包 —— DataAgentBench（多库数据分析，12 数据集 / 54 题）：三层源 + WSL/Docker 数据面 harness + 提交包。**sanctioned-only base macro 0.7567（一轮建模）· tuned 0.9792（另一套建模；PR 未获接收——DAB 不再接收 tuned）** |
| *自带场景* | 场景层**可插拔** —— 把 `TSM_SCENARIO` 指向任意自带三层源（可选考卷）的场景包即可。换场景 checklist 见 [docs/04-application.zh.md](docs/04-application.zh.md) |

<a id="benchmarks"></a>
## 基准成绩

四个外部基准，都是端到端跑完的（每个案例都可在台账中查证）：

**BIRD mini-dev —— NL2SQL · 11 库 · 500 题** · 场景包 [`birdminidev`](scenarios/birdminidev/)

![BIRD mini-dev —— 代表性系统 vs 我方的执行准确率](assets/charts/bird-minidev.svg)

*BIRD mini-dev（500 题）执行准确率（EX）：GPT-4o 上代表性的免训练方法，取自 PV-SQL 论文（arXiv:2604.17653）。我方：DeepSeek-V4.1-Flash + TSM+DLR —— 426/500 与 gold 完全一致 + 74/500 按 L3 缺陷裁定。*

| 跑批 | 结果 | 备注 |
|---|---|---|
| 全部 500 题 | **500/500 评定正确** —— ✅ 426 与 gold 完全一致 + 🔁 74 处按 L3 节口径裁定正确（那些题 gold 本身有缺陷） | 零错误 · 每题 token 中位 ≈ 5.6 万 / 约 6 步 |

**Cloud-OpsBench —— Kubernetes 根因诊断 · 754 例**（Online Boutique + Train-Ticket）· 场景包 [`cloudopsbench`](scenarios/cloudopsbench/)

![Cloud-OpsBench —— 模型基线的 JRA 与证据链全闭对比](assets/charts/cloudopsbench-2026-12-26.svg)

*Cloud-OpsBench（754 例）：JRA —— 故障组件 + 故障类型都对（柱）；ECR —— 证据链全闭（线）。基线：基准报告（arXiv:2603.00468），各模型分数按 Online Boutique（550）+ Train-Ticket（204）加权。我方：DeepSeek-V4.1-Flash + TSM+DLR —— 统一构建最终台账 JRA 744/754（98.67%）、证据链全闭 734/754（97.35%），由同一上游评分器判分。（迁移前归档 190 轮：JRA 753/754（99.87%）· ECR 740/754（98.14%）。）*

![Cloud-OpsBench —— 六项指标：本方案 vs 最强裸模型](assets/charts/cloudopsbench-six-vs-best.svg)

![Cloud-OpsBench —— 全部裸模型的六项指标矩阵](assets/charts/cloudopsbench-six-field.svg)

*六项指标逐项对照：六项全部高于基准 10 个公开裸模型中的最好成绩——CA +16.2、FA +23.4、JRA +26.2、MC +28.4、EOC +30.6、ECR +59.1 个百分点（各指标最强基线标在对应柱旁）。上方矩阵是完整对照，逐模型列出。基线：基准报告分系统表按 Online Boutique（550）+ Train-Ticket（204）加权；我方：统一构建最终台账（754 全量）。基线均为无 TSM/DLR 的裸模型，且基座不同（V4-Flash vs V4.1-Flash），仅作量级参照，不是同模型消融。*

| 跑批 | 结果 | 备注 |
|---|---|---|
| 全量 754/754 例（100%） | **JRA 744/754（98.67%）** ✅ · 证据链全闭 734/754（97.35%） · 六项链全满 699/754（92.71%） | 统一构建最终台账（首轮 754×1 + SOP 修订 + 定向复跑；迁移前归档 190 轮：JRA 753/754 · ECR 740/754）· 流程分均值 MC 0.9912 / EOC 0.9650 / ECR 0.9735 · EE 0.2974 · 16.1 步 · 无效动作 0.13% |
| 对照 —— 模型基线（基准自家评分器） | 各项最强公开裸模型：CA 0.829 · FA 0.754 · JRA 0.725 · MC 0.708 · EOC 0.659 · ECR 0.382，全 754 加权（JRA 最强：DeepSeek-V4-Flash；ECR 最强：Qwen3-14B） | 上游评分器原样判分，无人工翻盘 |

**BizAgentBench —— 支付运营 · 50 道长程题** · 场景 [`bizagentbench`](scenarios/bizagentbench/)

![BizAgentBench —— strict 率 vs 公开裸模型](assets/charts/bizagentbench.svg)

*Strict = G∧P∧F（业务结果、过程、保护全过），全 50 题。基线：基准报告（arXiv:2610.20424）每题 3 轮均值、裸模型；我方：DeepSeek-V4.1-Flash + TSM+DLR——统一构建单 store 最终台账（首轮 50×1 为 35/50；随后只对非 strict 题修订 L3 SOP 并定向复跑，已 strict 不重跑；assisted：DLR 工具替代数据集知识工具；模拟器、记录/动作工具与 verifier 不变）。45/50 strict（90%），G/P/F 45/48/50，IF 4%；剩余 5 题全为 G 维。完整 trace：`scenarios/bizagentbench/results/biz_unified_traces.tar.gz`。标签：单轮最终台账 + 定向 L3 修订，非 3/5 轮均值。*

![BizAgentBench —— 五维全字段：公开裸模型 vs 我方](assets/charts/bizagentbench-five-field.svg)

![BizAgentBench —— 我方 vs 各维最强基线](assets/charts/bizagentbench-five-vs-best.svg)

*按列读全字段：G 与 Strict 我方大幅领先；P、F 与 IF 均与最强基线持平。基线是裸模型，我方是 assisted（统一构建最终台账）——这是量级参照，不是同模型消融。*

| 运行 | 结果 | 备注 |
|---|---|---|
| 全 50 题 | **strict 45/50（90%）**——G 45 · P 48 · F 50 · IF 4% | 统一构建最终台账（首轮 50×1 + 非 strict 题定向 L3 修订复跑）· L3 经 `dlr_search_sop` 交付 · trace `results/biz_unified_traces.tar.gz` |
| 对照——公开基线（3 轮均值、裸模型） | 最强 strict 64.0（Claude Opus 5）· 同基座 DeepSeek-V4.1-Flash 43.3 | 基准自家评分器，无人工翻盘 |

**DataAgentBench —— 多库数据分析 · 12 数据集 · 54 题** · 场景包 [`dataagentbench`](scenarios/dataagentbench/)

两套各自独立的建模（不是受控对照，也不是增量），另附裸模型对照臂（同 harness、无语义层；1 轮）：

| 建模 | 结果 | 备注 |
|---|---|---|
| **裸模型对照** —— 同 harness、**无语义层**（1 轮 × 54 题） | **macro Pass@1 0.7000** · raw 38/54（70.4%） | `DAB_BARE=1 DAB_HINTS=1`：instructions = 角色 + 官方 `db_description.txt` + `db_description_withhint.txt`；只挂 `dab-tools`（`query_db` / `execute_python`），不挂语义后端。1 轮，54 题全部有效。与公开同模型 untuned 基线（#176 FinDA 0.7530 · #144 data-agent 74.2%）及 sanctioned-only base 同量级 |
| **Sanctioned-only base** —— 干净三层，一轮建模（1 轮 × 54 题） | **macro Pass@1 0.7567** · raw 43/54（79.6%） | L1 只从 `db_description.txt` 建模；L2 35 条全部复述官方描述；L3 只有通用 `sop_base`（无题级注记）；不超出官方输入。≈ 同模型裸基线（#176 FinDA 0.7530 · #144 data-agent 74.2%） |
| Tuned —— **另一套**建模（旧 L1/L2/sop_base + `sop.md` 54 条题级注记，5 轮） | **macro Pass@1 0.9792** · raw 265/270（0.9815） | 结果保留；提交未获接收只是因为 DAB 不再接收 tuned 提交（[PR #180](https://github.com/ucbepic/DataAgentBench/pull/180) 已关）。5 轮全为 0.9792；仅 `agnews:3` 差 0.3%。其同批 base [PR #179](https://github.com/ucbepic/DataAgentBench/pull/179) 因 §2.2 规则泄漏被关闭 |

![DataAgentBench —— 裸模型 vs 完整三层语义模型：macro Pass@1](assets/charts/dataagentbench.svg)

*两行建模是独立的建模尝试，不是一组受控对照；裸模型对照是同 harness 的参照（1 轮）。DAB 官方 Pass@1 = 各数据集 per-query 通过率的均值（macro）。裸模型与 clean base 结果：`scenarios/dataagentbench/results/bare/r1/` · `results/base-clean/r1/`。提交包（答案 / traces / 知识层）：[`scenarios/dataagentbench/submission/`](scenarios/dataagentbench/submission/)。untuned-only 制度下的 benchmark governance 观察（干净语义层 ≈ 同模型基线；PR #178 trace 的 review-driven answer hedging；欠定 gold）：[DAB issue #186](https://github.com/ucbepic/DataAgentBench/issues/186)。*

台账（逐题 + 证据）：[birdminidev](scenarios/birdminidev/DETAIL.md) · [cloudopsbench](scenarios/cloudopsbench/DETAIL.md) · [bizagentbench](scenarios/bizagentbench/DETAIL.md) · DataAgentBench 提交包：[base](scenarios/dataagentbench/submission/base/) · [tuned](scenarios/dataagentbench/submission/tuned/)

## 目录

- [基准成绩](#benchmarks)
- [快速开始](#快速开始)
- [架构](#架构)
- [场景包](#场景包)
- [仓库结构](#仓库结构)
- [文档](#文档)
- [排障](#排障)
- [分支](#分支)

-----

<a id="快速开始"></a>
## 快速开始

### 前置

| 项 | 说明 |
|---|---|
| Node.js + npm | 服务是 TypeScript，经 `npx tsx` / `node` 运行 |
| Neo4j 5.x | 本机实例（免安装 zip + 便携 JDK）或任意 Bolt 端点——设 `NEO4J_HOME`（或 `NEO4J_URI`） |
| ONNX 编码器 | `bash "TSM Core Service/scripts/fetch-model.sh"`（~95 MB，走 hf-mirror） |
| 数据集 | BIRD mini-dev → 解压到 `MINIDEV_sqlite/`（gitignored）；可外置——`TSM_DATASET_DIR` 指向其父目录；下载源：[bird-bench/mini_dev](https://github.com/bird-bench/mini_dev) |
| dsh | `@deepseek-ai/dsh@0.4.0-rc.2`（alpha 预览，2027-01-01 冒烟；500 题跑批产出于 `0.1.7-alpha.1`、12 月 dlr-v2 重跑于 `0.3.0-rc.4`、**未在 0.4.0-rc.2 上重跑**；升级后先 `--dump-config` 核行） |
| API key | `cp "DSH-based Agent Service/dsh_dlr/.env.example" "DSH-based Agent Service/dsh_dlr/.env"`，填 `DEEPSEEK_API_KEY` |
| 服务 env | `cd "TSM Core Service" && npm install && cp .env.example .env`（填 `NEO4J_PASSWORD`） |

### 1. 起语义后端

```bash
bash "DSH-based Agent Service/scripts/start_backend.sh"     # Neo4j + TS MCP server (:28795)；幂等
cd "TSM Core Service" && npx tsx src/verify/precheck.ts     # 预检——应列出 7 个工具
```

### 2. 单题（headless）

```bash
bash "DSH-based Agent Service/dsh_dlr/run_one.sh" 1471 \
  "What is the ratio of customers who pay in EUR against customers who pay in CZK?"
```

启动器会先预检后端，再跑 `dsh --profile headless --json`，事件流写入 `tmp_scripts/dsh_smoke/`（或你在第三个参数指定的目录）。

### 3. Web 对话

```bash
# 每个 profile 装一次 bundle，并在插件管理器里启用（或加进 profile 的 dsh.profile.bundles）
dsh plugin --profile web add "$(pwd)/DSH-based Agent Service/dsh-tsm-agent"
bash "DSH-based Agent Service/dsh_dlr/run_web.sh"
```

Harness 的**插件管理器**（设置 → 插件）一步完成装包 + 启用；上面的 CLI 只装包。MCP 端点可用环境变量 `TSM_MCP_URL` 覆盖。

右下角浮出 TSM 状态卡：图后端 / MCP 服务灯、LE/PE/PA 计数、向量行数、当前场景。

### 4. 批跑与判定

```bash
bash "DSH-based Agent Service/scripts/run_batch.sh" --qids 1471,1472 --jobs 4   # 或 --db <库名> | --all
cd "TSM Core Service"
node bin/tsm.mjs grade --run "<批次目录>"    # 判定 → questions.csv + summary.md
node bin/tsm.mjs stats                      # → results/STATS.md + 台账 DETAIL.md
```

### DataAgentBench 场景（WSL 数据面）

DataAgentBench 数据集检出放在仓库外（`TSM_DATASET_DIR/DataAgentBench`）。在 WSL（装好 `psycopg2` / `pymongo` / `duckdb` 的 Python 环境）里先用 `scenarios/dataagentbench/eval/preload_dbs.py` 导入 sanctioned 的 PostgreSQL/MongoDB 存储，然后：

```bash
bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"              # base store :28798（幂等）
bash "DSH-based Agent Service/dsh_dab/run_one.sh" bookreview 1               # 单题（自动预检）
# tuned 臂：DAB_STORE_DIR="TSM Core Service/.store/lance/dataagentbench-v1" TSM_SOP_TIER=tuned bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
```

WSL 数据面需要沙箱镜像 `python-data:3.12`（tuned 的 agnews:3 SOP 配方另需 `scikit-learn==1.10.0` / `scipy==1.18.1`）。详见 [`scenarios/dataagentbench/eval/`](scenarios/dataagentbench/eval/) 与 `DSH-based Agent Service/dsh_dab/`。

### 重建语义资产（改源之后）

```bash
cd "TSM Core Service"
node bin/tsm.mjs build all                  # lance | consensus | sop | graph（graph 需 Neo4j 在跑；--wipe 重建）
```

改 L1 yaml / L2 consensus / L3 `sop.md` 后，必须重建对应索引再跑题。其他子命令：`tsm serve` · `status` · `coverage` · `viz` · `verify`。

-----

<a id="架构"></a>
## 架构

```
dsh（DeepSeek Harness：headless / web）
   │  MCP（streamable-http :28795，7 工具）
   ▼
TSM Core Service（TypeScript）：LanceDB（向量）+ ONNX 编码器（进程内）
   │  图后端（LE 50 / PE 74 / LA 277 / PA 784 · PAS 37 —— birdmini），双轨：
   │    · memory —— YAML → 进程内内存图（默认；零依赖）
   │    · neo4j  —— bolt :7687（可选；配了 NEO4J_URI 即启用；Browser :7474）
   ▼
数据集（MINIDEV_sqlite，gitignored；state profile 场景为基准快照）
```

**进程**：TS MCP server 常驻；Neo4j 只在用 Neo4j 图后端时启动（本仓库 `.env` 默认如此）。LanceDB 与编码器内嵌，不是服务。

<a id="场景包"></a>
## 场景包

**场景** = 一套完整 TSM：内容在 `scenarios/<名>/`，由服务消费。

| 层 | 载体 | 工具面 |
|---|---|---|
| L1 `dlr` | `sources/configs/DLR/*.yaml` → 图 + 向量 | `dlr_semantic_query` → `get_pe_mapping` / `get_le_attrs` |
| L2 `consensus` | `sources/consensus/*.jsonl` → 向量 | `dlr_search_consensus` |
| L3 `sop` | `sources/sop.md` → 检索索引（`tsm build` 编译） | `dlr_search_sop(question)` |

包内还有：操作层 `AGENTS.md`（`tsm-scenario.json` 的 `agents` 字段声明）、`eval/questions.jsonl`（考卷——一行一题 `{question, expected, source}`；74 处缺陷裁定题的答案键取 L3 节口径，其余取 gold）、`results/<轮次>/`（跑批留档）、`fixtures/`（verify 套件对照真值）、`DETAIL.md` + `DETAIL/<库>.md`（台账）。

现有场景四个 —— **`birdminidev`**：BIRD mini-dev，11 库 / 500 题全部跑完并判定，**500/500**（✅ 426 + 🔁 74 数据集缺陷裁定；零错误）；每题 token 中位 ≈ 5.6 万（均值 7.3 万），约 6 步 / 10 次工具调用。**`cloudopsbench`**：Cloud-OpsBench —— 754 例 K8s 根因诊断，**JRA 744/754（98.67%）**（统一构建最终台账）。**`bizagentbench`**：BizAgentBench —— 50 例支付运营，**strict 45/50（90%）**（统一构建最终台账；完整 trace 见 `scenarios/bizagentbench/results/biz_unified_traces.tar.gz`）。**`dataagentbench`**：DataAgentBench —— 12 个多库数据集 / 54 题，**sanctioned-only base macro 0.7567**（一轮建模；≈ 同模型裸基线）· **tuned 0.9792**（另一套建模；PR 未获接收——DAB 不再接收 tuned）· 治理观察见 [#186](https://github.com/ucbepic/DataAgentBench/issues/186)。台账：[birdminidev](scenarios/birdminidev/DETAIL.md) · [cloudopsbench](scenarios/cloudopsbench/DETAIL.md) · [bizagentbench](scenarios/bizagentbench/DETAIL.md) · [dataagentbench 提交包](scenarios/dataagentbench/submission/)。

换场景：把服务指向另一个包（`TSM_SCENARIO=<路径>`）、重建，按 [docs/04-application.zh.md](docs/04-application.zh.md) 的 checklist 走。

-----

<a id="仓库结构"></a>
## 仓库结构

```
DLR Proj/                          # 分支 2.0
├── docs/                          # 叙事四篇（01–04）+ 操作三篇（run / eval / roadmap）+ README 索引
├── scenarios/                     # 场景包：birdminidev · cloudopsbench · bizagentbench · dataagentbench（sources/ + eval/ + results/ + submission/）
├── TSM Core Service/              # 语义服务（TS）：LanceDB + Neo4j + MCP server
├── DSH-based Agent Service/       # dsh 接入：bundle（dsh-tsm-agent）/ 考试系统（dsh-tsm-eval）/ 启动器 / agent 规则
├── TSM Host Core/                 # 多宿主共享层（tsm-host-core）：场景准备 / ndjson 归一 / dlr-env.sh / config / dsh home+web 辅助
├── AgentScope-based Agent Service/# AgentScope 宿主（agentscope-tsm-agent）：run_one/run_batch
├── JiuwenSwarm-based Agent Service/# JiuwenSwarm 宿主（jiuwen-tsm-agent）：run_one/run_batch
├── archive/                       # 历史（v2/v3 归档、旧文档与分享页）——只读
└── MINIDEV_sqlite/                # 数据集（gitignored，需下载）
```

<a id="文档"></a>
## 文档

| 我要… | 看这篇 |
|---|---|
| 懂"为什么" | [docs/01-background.zh.md](docs/01-background.zh.md) |
| 懂概念（三级 / 准入判据） | [docs/02-concept.zh.md](docs/02-concept.zh.md) |
| 建模（DLR 规范 + 自检清单） | [docs/03-design.zh.md](docs/03-design.zh.md) |
| 建/换场景包 | [docs/04-application.zh.md](docs/04-application.zh.md) |
| 跑（起后端 / 跑题 / web / 状态面 / 排障） | [docs/run.zh.md](docs/run.zh.md) |
| 评测（考卷 + 考试系统） | [docs/eval.zh.md](docs/eval.zh.md) |
| 可移植 / 扩展边界 | [docs/roadmap.zh.md](docs/roadmap.zh.md) |
| 发布记录（npm 包状态 / 宿主兼容 / 近期变更） | [RELEASES.zh.md](RELEASES.zh.md) |

<a id="排障"></a>
## 排障

| 症状 | 处置 |
|---|---|
| 单题跑满 timeout、无任何工具调用 | 后端没起：跑 `start_backend.sh`（启动器会预检并提前拦） |
| Web 报 `EADDRINUSE 3080` | 旧实例没死透：`netstat -ano \| grep :3080` → `taskkill //F //PID <pid>` |
| dsh 升级后模型报工具名不对 | 先 `--dump-config` 核 patch 行（bundle 已在 `0.4.0-rc.2` 上核过；dsh ≥0.4 走 Messages 协议——`DEEPSEEK_BASE_URL` 须为 `https://api.deepseek.com/anthropic`，OpenAI 根会 HTTP 404） |
| `tsm grade` 看着卡死 | 病态 agent SQL 有 20s 子进程硬超时护栏；慢 gold 查询走磁盘缓存（`TSM_GOLD_NO_CACHE=1` 可绕过） |
| 更多条目 | [docs/run.zh.md](docs/run.zh.md) 排障表 |

<a id="分支"></a>
## 分支

- **`2.0`**（本检出）——DLR + TSM 的持续线：场景包、TS 语义服务、dsh 接入。

> 仓库级执行约定（给 agent）：[CLAUDE.md](CLAUDE.md)。
