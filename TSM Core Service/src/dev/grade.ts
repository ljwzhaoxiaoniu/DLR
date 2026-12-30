/**
 * tsm grade —— 跑批结果判定与汇总（开发态；按场景分派）
 *
 * 判据由场景决定（`tsm-scenario.json`）：
 *   · 声明 `"grade": "<脚本>"` → 委托场景评分适配器（如 cloudopsbench 的 eval/grade.sh = 上游 scorer）
 *   · 未声明且形态为 `dlr`（BIRD）→ 内置 gold SQL 判定（`dev/gradeBird.ts`：三层判据，见 docs/eval）
 *   · 其他形态未声明适配器 → 明确报错（不套 BIRD 判据）
 *
 * 用法: tsm grade --run <run_dir>
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { spawnSync } from "node:child_process";
import { GRADE_ADAPTER, SCENARIO, SCENARIO_NAME } from "../config.js";
import { scenarioProfile } from "../model/scenarioKind.js";

const arg = (name: string, fallback = ""): string => {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
if (!arg("--run")) {
  console.error("用法: tsm grade --run <run_dir>（run_batch.sh 的产物目录；COB 为含 raw/*/meta.yml 的轮次目录）");
  process.exit(1);
}
const RUN_DIR = path.resolve(arg("--run"));
if (!fs.existsSync(RUN_DIR)) {
  console.error(`[ERR] 找不到目录：${RUN_DIR}`);
  process.exit(1);
}

function resolveBash(): string {
  if (process.env.TSM_BASH) return process.env.TSM_BASH;
  if (process.platform === "win32") {
    for (const base of [process.env.ProgramFiles, process.env["ProgramFiles(x86)"], process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Programs")]) {
      if (!base) continue;
      for (const rel of ["Git/bin/bash.exe", "Git/usr/bin/bash.exe"]) {
        const p = path.join(base, rel);
        if (fs.existsSync(p)) return p;
      }
    }
  }
  return "bash";
}

if (GRADE_ADAPTER) {
  if (!fs.existsSync(GRADE_ADAPTER)) {
    console.error(`[ERR] 场景 ${SCENARIO_NAME} 的评分适配器不存在：${GRADE_ADAPTER}`);
    process.exit(1);
  }
  const rel = path.relative(SCENARIO, GRADE_ADAPTER).replace(/\\/g, "/");
  const ext = path.extname(GRADE_ADAPTER).toLowerCase();
  const script = GRADE_ADAPTER.replace(/\\/g, "/");
  let cmd: string;
  let args: string[];
  if (ext === ".sh") {
    cmd = resolveBash();
    args = [script, "--run", RUN_DIR];
  } else if (ext === ".mjs" || ext === ".js") {
    cmd = process.execPath;
    args = [script, "--run", RUN_DIR];
  } else {
    console.error(`[ERR] 不支持的评分适配器类型：${GRADE_ADAPTER}（支持 .sh / .mjs）`);
    process.exit(1);
  }
  console.log(`[grade] 场景 ${SCENARIO_NAME}：委托评分适配器 ${rel}（场景自有口径）`);
  const r = spawnSync(cmd, args, { cwd: SCENARIO, stdio: "inherit" });
  if (r.error) {
    console.error(`[ERR] 评分适配器启动失败（${cmd}）：${r.error.message}`);
    process.exit(1);
  }
  if (r.status !== 0) process.exit(r.status ?? 1);
  for (const f of ["questions.csv", "summary.md"]) {
    if (!fs.existsSync(path.join(RUN_DIR, f))) {
      console.error(`[ERR] 评分适配器 exited 0 但未产出 ${path.join(RUN_DIR, f)}`);
      process.exit(1);
    }
  }
  console.log(`[grade] 完成（${SCENARIO_NAME} 适配器）→ ${path.join(RUN_DIR, "questions.csv")}`);
  process.exit(0);
}

const prof = scenarioProfile();
// 未声明适配器时：内置 BIRD gold SQL 判定适用于 v1 dlr 形态，以及带 BIRD 考卷（eval/questions.jsonl）
// 的 table profile 统一模板场景（birdminidev 迁到 dlr-v2 后仍走内置判定）。
const birdLike =
  prof.template === "dlr" ||
  (prof.profile === "table" && fs.existsSync(path.join(SCENARIO, "eval", "questions.jsonl")));
if (!birdLike) {
  console.error(
    `[ERR] 场景 ${SCENARIO_NAME}（模板 ${prof.template} / profile ${prof.profile}）没有声明评分适配器——在 tsm-scenario.json 加 "grade": "<脚本相对路径>"；\n` +
      `      内置 gold SQL 判定只适用于 BIRD 类 table 场景`,
  );
  process.exit(1);
}
const { runBirdGrade } = await import("./gradeBird.js");
await runBirdGrade(RUN_DIR);
