# 场景 · 多数据库数据分析（外部基准 `DataAgentBench`）—— 用 TSM + DLR

[English](README.md) | 中文

> **定位**：把 TSM（三级语义建模）+ DLR 用到**外部、多数据库的数据分析基准**——DataAgentBench（DAB）：12 个数据集 / 54 题 / 9 个领域，横跨 4 种 DBMS（SQLite、DuckDB、PostgreSQL、MongoDB），每题 5 次全新试验，按每题自带的上游 validator 判分。它是演练**分层 L3** 的场景（全局通用类级规则书 `sop_base.md` + 54 条按题精确检索的题级注记 `sop.md`），也是第一个带 **WSL/Docker 数据面**的场景（`dab-tools`：只读 `query_db` + 沙箱 `execute_python`）。
> **规范与原则**（LE / PE / ARCS / PAS、建模规则与自检）：[docs/03-design.zh.md](../../docs/03-design.zh.md)；
> 场景包约定（目录布局、换场景清单）：[docs/04-application.zh.md](../../docs/04-application.zh.md)。

## 1. 数据集介绍（含判分口径）

### 原生语义：原材料在哪

| 原材料 | 位置 | 内容 |
|---|---|---|
| **基准本体** | 上游 [ucbepic/DataAgentBench](https://github.com/ucbepic/DataAgentBench)（UC Berkeley EPIC Data Lab × Hasura PromptQL；论文 [arXiv:2603.20576](https://arxiv.org/abs/2603.20576)） | **基准版本 `baaf30a76ac6466f816e4171368d84237bf0ec4a`**；检出在仓库外（`DAB_DIR`，默认 `<TSM_DATASET_DIR>/DataAgentBench`） |
| **规模** | 12 数据集 · 54 题 · 9 领域 | 4 种 DBMS（SQLite、DuckDB、PostgreSQL、MongoDB）；每题 **5 次全新试验**（run ID 0–4）→ 每条臂 **270 次试验** |
| **逐数据集原材料** | 检出内 `query_<dataset>/` | `db_description.txt` / `db_description_withhint.txt`（hints）、每题 `query<q>/query.json`（题面）+ `ground_truth.csv` + `validate.py`（判分器）、`query_dataset/`（许可数据仓） |
| **判分** | 逐题调用自带的上游 `validate.py`，`validate(llm_output)` 原样 | 每次试验 pass/fail；**Pass@1** = 先按数据集求每题通过率均值，再**在 12 个数据集上取均值**（分层 macro）；无 LLM judge、无人工翻盘口径 |
| ⚠ **不随包分发** | 基准检出及其数据仓在仓库外 | 本包（`scenarios/dataagentbench/`）只放三层源、评测辅助脚本与提交包；数据由 agent 经 `dab-tools` 实查 |

各数据集题数：agnews 4 · bookreview 3 · crmarenapro 13 · deps_dev_v1 2 · github_repos 4 · googlelocal 4 · music_brainz_20k 3 · pancancer_atlas 3 · patents 3 · stockindex 3 · stockmarket 5 · yelp 7（合计 54）。

### 写节 / 复跑前必须知道的判分机制

- **每次试验都算数**：提交的 JSON 每条 `(dataset, query, run)` 一条记录——每条臂 270 条；失败一并计入，不做试验挑选或 best-of-five；
- **Hints = Yes**：`db_description_withhint.txt` 不逐字注入；提示级事实重述在静态 L1/L2 语义层里（DAB rubric 把重述 hint 计为使用 hints）；
- **Tuned prompt 如实披露**：tuned 臂多加 54 条题级注记（`sop.md`）；base（untuned）臂只有通用规则书 `sop_base.md`。两臂是**受控对照**：同一模型、同一 harness、同一数据面、逐字节一致的 L1/L2/sop_base；
- **作答通道**：只有 `return_answer` 算数——不调工具、只在正文里写答案记作失败。

## 2. 建模方式（原材料 → 三层）

### L1 = 数据源级（`dlr`，`sources/configs/DLR/*.yaml`，12 个文件——每数据集一份）

统一 `dlr-v2` 模板：**57 个逻辑实体 · 61 个物理实体 · 70 条 PAS 关系**：

- **LE** = 数据集的业务对象（文章、作者、元数据记录；账号、商机、报价、工单……）；**PE** = 物理表 / 集合（ARCS 锚 `A` = 键 + 基数，`R` = 可选行级展开，`S` = 语义注记，`C` = 公开属性视图）；
- **只公开建模列**：`get_pe_mapping` 只返回建模过的列；库名 / 表名 / 列名只能经 PE 锚取得；
- **重述提示级事实**：hint 描述（`db_description_withhint.txt`）落在 L1/L2 描述里（例如「category 隐含在 title/description 中」「`article_id` 可跨文档重复」）；
- **零实例值**：只写 schema 级事实与观测到的格式画像——不含答案值、行集合或题号。

### L2 = 领域共识（`consensus`，`sources/consensus/*.jsonl`，12 个文件，45 条）

跨表、非 workflow 知识：术语、连接键、存储格式、隐含分类、单复数约定（`kid`、`knowledge`、`source_qids`）。按数据集拆分：agnews 1 · bookreview 1 · crmarenapro 7 · deps_dev_v1 6 · github_repos 4 · googlelocal 2 · music_brainz_20k 2 · pancancer_atlas 5 · patents 5 · stockindex 4 · stockmarket 4 · yelp 4。只重述许可的 hint / schema 事实，绝不写某题答案。

### L3 = 打法（分层：`sop_base` + `sop`）

- **L3-base**（`sources/sop_base.md`，12 类）：全局共用的一本通用类级规则书——不含数据集名、题号、数值、键、阈值或答案形状。12 类：排序 / top-N / 并列 · 数值精度 · 时间窗聚合 · 无分类列时的语义分类 · 跨库连接与去重 · JSON / 嵌套 / 数组数据 · 关系 / 引用遍历 · 实体消歧 / 标识符 · 分数 / 比率 · 输出契约、收题与收口 · 平滑 / 时间序列（EMA、移动平均）· 绑定领域规则与集合完备性。base 臂把它作为 `match=base` 返回；tuned 臂每次响应都附带 `base` 字段（与 exact 节冲突时 exact 优先）。
- **L3 题级**（`sources/sop.md`，54 节——每题一节）：节标题 = 题面**逐字**（空白归一；crmarenapro 标题含附加的 policy / 日期 / 实体上下文）；节正文是题级方法论注记（读题 / 数据位置 / 管线 / 常见陷阱 / 输出契约），不含答案值。按精确检索交付：`dlr_search_sop(question)` 仅在归一后的题面等于节标题（或是其**唯一**的边界对齐前缀 / 后缀扩展——容忍只传首段或带附加上下文）时返回 `match: exact`；`similar` / `none` = 本题无题级 L3。
- **准入**按需（三档：①数据集缺陷 ②无本节跑不对 ③无本节 >15W）：只在有实测陷阱处写节，且范围钉死在该题。

### 工具面

两个本地 MCP server，一套固定组合：

- **`semantic-core`** —— 本场景包的 TSM `dlr-v2` 服务（端口 `:28798`），**7 工具**：`dlr_semantic_query`（L1 召回）、`dlr_search_consensus`（L2）、`dlr_search_sop`（L3）、`get_pe_mapping`（PE 锚 → 库 / 表 / 列 / 连接 / 读法提示；必经的第二跳）、`get_pas_relation`（LE→LE 关系 / 连接键）、`get_le_attrs`、`get_full_data_info`。本场景禁用 `execute_sql`。
- **`dab-tools`** —— 上游 DataAgent 数据面（WSL Python MCP server，`eval/dab_mcp_server.py`）：`query_db`（SQLite / DuckDB / PostgreSQL 只读 SQL，MongoDB 走 JSON find；单条只读 SELECT/WITH、显式列名、禁 schema 窥探、禁写、禁表函数、只许 L1 建模过的 PE 表）、`execute_python`（隔离 Docker 容器 `python-data:3.12` 内 pandas / pyarrow，`--network none`，AST 守卫禁数据库驱动 / subprocess / 网络模块；`__RESULT__:` JSON 输出契约）、`return_answer`（唯一提交通道）。`list_db` 禁用——agent 必须经 `get_pe_mapping` 解析每张表、每一列。

## 3. 应用结果

> 每条臂 5 轮 × 54 题 = 270 次试验（r1–r5 映射 run 0–4）；逐题按上游 `validate.py` 判分；Pass@1 = 12 数据集分层均值。每条臂 270 次试验全部报告，不筛选。

| Run | 结果 | 备注 |
|---|---|---|
| Untuned（base + hints） | **macro Pass@1 0.8052** · raw 224/270（0.8296） | 静态 L1/L2 语义层 + 通用 `sop_base`；无题级注记；逐轮 macro 0.7044–0.8450 |
| Tuned（untuned + `sop.md`） | **macro Pass@1 0.9792** · raw 265/270（0.9815） | untuned + 54 条题级 L3 注记；5 轮全为 0.9792；只有 `agnews:3` 失败（5/5，0.3% 数值差：335.636 vs gold 336.636） |

逐数据集 Pass@1（5 轮合并）：

| 数据集 | 题数 | Untuned | Tuned |
|---|---:|---:|---:|
| agnews | 4 | 11/20（0.5500） | 15/20（0.7500） |
| bookreview | 3 | 15/15（1.0000） | 15/15（1.0000） |
| crmarenapro | 13 | 55/65（0.8462） | 65/65（1.0000） |
| deps_dev_v1 | 2 | 5/10（0.5000） | 10/10（1.0000） |
| github_repos | 4 | 14/20（0.7000） | 20/20（1.0000） |
| googlelocal | 4 | 20/20（1.0000） | 20/20（1.0000） |
| music_brainz_20k | 3 | 12/15（0.8000） | 15/15（1.0000） |
| pancancer_atlas | 3 | 10/15（0.6667） | 15/15（1.0000） |
| patents | 3 | 12/15（0.8000） | 15/15（1.0000） |
| stockindex | 3 | 15/15（1.0000） | 15/15（1.0000） |
| stockmarket | 5 | 20/25（0.8000） | 25/25（1.0000） |
| yelp | 7 | 35/35（1.0000） | 35/35（1.0000） |
| **Macro（分层）** | **54** | **0.8052** | **0.9792** |

- 受控对照只改 `sop.md`（+ tuned `agnews:3` 配方所需的沙箱 `scikit-learn==1.10.0` / `scipy==1.18.1`）：untuned 0.8052 → tuned 0.9792；
- 榜单提交（审核中；agent "TSM (DLR) Core + DSH"，team `DLR Proj`）：untuned [PR #179](https://github.com/ucbepic/DataAgentBench/pull/179) · tuned [PR #180](https://github.com/ucbepic/DataAgentBench/pull/180)；
- 提交包（答案 JSON、轨迹、知识包、校验和）：[`submission/base/`](submission/base/) · [`submission/tuned/`](submission/tuned/)。

## 4. 工作流（这份基准怎么跑）

### 前置（本包外）

1. **基准检出** —— clone 上游 `ucbepic/DataAgentBench` 到仓库外，取版本 `baaf30a76ac6466f816e4171368d84237bf0ec4a`，默认 `<仓库根>/../Dataset/DataAgentBench`（`DAB_DIR` 可覆盖）；SQLite / DuckDB 文件就地只读打开；
2. **WSL 数据面** —— WSL Ubuntu-22.04，Python 环境（`dabench`）要有 `psycopg2`、`pymongo`、`duckdb`、`pyyaml`、`pandas`、`pyarrow`，本机起 PostgreSQL 与 MongoDB 服务。经许可的 PostgreSQL / MongoDB 数据仓加载一次（幂等）：

```bash
# 在 WSL 内（dabench python）
python scenarios/dataagentbench/eval/preload_dbs.py --dab-dir /mnt/d/.../DataAgentBench   # --dataset all|bookreview,yelp
```

3. **Docker 沙箱镜像** `python-data:3.12`（tuned 臂镜像还需 `scikit-learn==1.10.0` + `scipy==1.18.1`）；
4. **Embedding 模型快照** —— HF cache 里的 `BAAI/bge-base-en-v1.5` ONNX 快照（`TSM_MODEL_DIR` 可覆盖）。

### 建语义 store（两臂）

```bash
cd "TSM Core Service"
export TSM_SCENARIO="$PWD/../scenarios/dataagentbench" TSM_MODEL_DIR="<bge-base-en-v1.5 snapshot>"
# base store：entities + consensus + sop_base（无题级 sop 表）→ .store/lance/dataagentbench-base-v1
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-base-v1" npx tsx src/build/buildSop.ts --base-only
# tuned store：entities + consensus + sop_base + sop（54 节）→ .store/lance/dataagentbench-v1
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildSop.ts
```

臂/store 配对受强制校验：base store 不得有 `sop` 表（用 `buildSop.ts --base-only` 建），tuned store 必须有；`start_backend.sh` 拒绝不配对的 store/tier，已在跑但 tier/store 不同的后端会预检失败。安装态按包名解析场景：`TSM_SCENARIO=tsm-scenario-dataagentbench`。

### 跑题与判分

```bash
bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"              # base store，tier=base，:28798（幂等）
bash "DSH-based Agent Service/dsh_dab/run_one.sh" bookreview 1               # 单题（自动预检）→ results/<目录>/
bash scenarios/dataagentbench/eval/run_base_round.sh --round 0 --jobs 3      # base 臂：整轮（按数据集轮转打散）
# tuned 臂：TSM_SOP_TIER=tuned 选默认 tuned store（dataagentbench-v1；DAB_STORE_DIR 可覆盖）
TSM_SOP_TIER=tuned bash "DSH-based Agent Service/dsh_dab/scripts/start_backend.sh"
DAB_TIER=tuned bash scenarios/dataagentbench/eval/run_base_round.sh --round 0 --jobs 3
```

`run_one.sh` 按 `DSH-based Agent Service/dsh_dab/dsh.patch.yml` 跑一个 headless `dsh` 会话（AGENTS.md 作指令文件；`dab-tools` 在 WSL 内走 stdio；`semantic-core` 走 streamable HTTP），再用本题自带的上游 `validate.py` 判分（`eval/score.py` → `score.json`）。`run_base_round.sh` 以 3 并发发一整轮，按数据集 / DBMS 轮转打散，可断点续跑（已有 `score.json` 的题跳过）。

Fail-fast 与臂的单一真相源：`run_one.sh` 读后端 `/status` 的实际 scenario/tier/store 并记入 `manifest.json`（`sop_mode`、`backend`）；若环境里设了 `TSM_SOP_TIER` 且与后端不一致，直接失败而不是把 manifest 标错。预检断言 dlr-v2 的 7 工具面（含 `get_pas_relation`）、scenario `dataagentbench`、tier，以及 headless profile 已装 `dsh-tsm-agent` bundle。`run_base_round.sh` 在 DAB_DIR 缺失 / 未知 dataset / 0 题 / 预检失败时非零退出；`--dry-run` 只打印任务表不派发。

从原始 run 目录聚合（不重跑）：`eval/summarize.mjs` 提供 `summary`（N 轮 pass@k）、`compare-arms`、`compare-runs`。例如 `node scenarios/dataagentbench/eval/summarize.mjs summary --arm base --rounds r1-r5`（以及 `--arm tuned`）可从 `results/<arm>/r1..r5` 复算上表；`compare-arms --rounds r1-r5` 给出 base→tuned 的差值与翻转题；`compare-runs --a <目录> --b <目录>` 比较两个轮次集合并列出回归。`r1`–`r5` 是提交里的 5 次试验；本地 `r0` 是更早的一轮，不在其中。

agent 侧装配在仓库 `DSH-based Agent Service/dsh_dab/`（不随本包分发）。

## 5. 实测

> 与 §3 同源（每条臂 5 轮；每条臂 270 次试验）。

| 指标 | Untuned | Tuned |
|---|---:|---:|
| macro Pass@1（分层） | 0.8052 | 0.9792 |
| raw 通过率 | 224/270（0.8296） | 265/270（0.9815） |
| 逐轮 macro 范围 | 0.7044–0.8450 | 0.9792（5 轮全同） |
| 失败试验数 | 46 | 5（全是 `agnews:3`） |

- 单题耗时：约 132 s（5 轮全量、3 并发；单题超时 30 分钟）；
- 运行中断（已披露；无答案质量重试）：base r3 在 37/54 题后清锁续跑；tuned r3 在 38 题后暂停，为沙箱镜像加 `scikit-learn` / `scipy` 后补跑余下 16 题；已完成试验保留。

## 6. 目录速查

```
scenarios/dataagentbench/
├── tsm-scenario.json          # 场景清单（yamlDir / consensusDir / sop / sopBase / excludeTools）
├── README.md · README.zh.md   # ← 场景说明（英文主 + 中文对照）
├── README.i18n.yaml           # 双语成对哈希登记
├── AGENTS.md                  # agent 运行层（工具面 / 次序 / 纪律）
├── sources/
│   ├── configs/DLR/           # L1 建模源（12 数据集，dlr-v2）
│   ├── consensus/             # L2 领域共识（12 jsonl，45 条）
│   ├── sop_base.md            # L3-base 通用类级规则书（12 类）
│   └── sop.md                 # L3 题级注记（54 节；题面逐字）
├── eval/                      # dab_mcp_server.py · preload_dbs.py · score.py · run_base_round.sh · summarize.mjs
├── submission/
│   ├── base/                  # untuned 提交包（答案、轨迹、知识包、校验和）
│   └── tuned/                 # tuned 提交包（+ sop.md、notes、校验和）
├── results/                   # 跑批留档（base/r*、tuned/r*；本地，gitignored）
├── backup/                    # 工作副本（标题修复前的 sop、sources v1）
└── package.json               # npm 打包（tsm-scenario-dataagentbench）
```

## License

MIT。
