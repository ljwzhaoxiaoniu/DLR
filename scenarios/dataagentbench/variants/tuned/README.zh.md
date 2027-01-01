# DAB tuned 知识底座（`variants/tuned`）

[English](README.md) | 中文

跑出 **5 轮 53/54**（macro Pass@1 **0.9792**，raw 265/270；唯一失败 `agnews:3`，5/5）的那套 **tuned** 三层知识快照 —— DataAgentBench PR #180 的提交包（PR 已关：DAB 不再接收 tuned 提交；结果保留作记录）。

文件与 `submission/tuned/knowledge_l1_l2_sop_base_sop/`（以及 `backup/sources-v2-submitted/`）逐字节一致，按场景形态摆放，可直接指向：

- `tsm-scenario.json` —— 与场景根同一份清单（`yamlDir` / `consensusDir` / `sop` / `sopBase` / `excludeTools` / `agents`）
- `sources/configs/DLR/*.yaml` —— L1 建模，12 个数据集（清洗前那版）
- `sources/consensus/*.jsonl` —— L2 领域共识
- `sources/sop_base.md` —— 通用 L3 基础规则书
- `sources/sop.md` —— L3 逐题 note，54 节
- `AGENTS.md` —— 操作层（与场景根一致）

这套**不是**场景当前的 `sources/`：当前 `sources/` 是 sanctioned-only **clean base**（一轮建模，macro 0.7567）。tuned = 早期 L1/L2/sop_base **加上** `sop.md`。

## 用法

构建 tuned store（本机已有 `TSM Core Service/.store/lance/dataagentbench-v1`）：

```bash
cd "TSM Core Service"
export TSM_SCENARIO="$PWD/../scenarios/dataagentbench/variants/tuned" TSM_MODEL_DIR="<bge-base-en-v1.5 snapshot>"
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildLance.ts --all
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildConsensus.ts
TSM_STORE_DIR="$PWD/.store/lance/dataagentbench-v1" npx tsx src/build/buildSop.ts
```

DAB 的跑题脚本（`DSH-based Agent Service/dsh_dab/run_one.sh`、`scenarios/dataagentbench/eval/run_base_round.sh`）直接读 `scenarios/dataagentbench/sources/`，要用这套就把 sources 换进来：

```bash
cd scenarios/dataagentbench
mv sources sources.clean        # 把 clean base 挪开留用
cp -r variants/tuned/sources sources
```

结果在 `results/tuned/r1` … `r5`（每轮 53/54）。
