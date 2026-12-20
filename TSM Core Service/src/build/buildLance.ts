/**
 * 构建 LanceDB 向量表：DLR YAML → 向量行 → embedding → LanceDB（+ FTS 索引）
 * 支持两种 mapping_type：`dlr` 与 `dlr-state`（按文件分派；dlr 路径逐字节不变）
 *
 * 跑法:
 *   npx tsx src/build/buildLance.ts --all          # 全部 11 库（应产出 948 行，与 Python 侧一致）
 *   npx tsx src/build/buildLance.ts <db名>         # 单库
 *   [--store <dir>] [--model <onnx目录>]
 */
import * as fs from "node:fs";
import * as path from "node:path";
import * as lancedb from "@lancedb/lancedb";
import { TextEncoder } from "../embed/encoder.js";
import { parse } from "yaml";
import { toVectorRows } from "../model/loadDlr.js";
import { toStateVectorRows } from "../model/loadState.js";
import type { DlrScenarioYaml, StateScenarioYaml, VectorRow } from "../model/types.js";
import type { V2ScenarioYaml } from "../model/typesV2.js";

import { YAML_DIR, STORE_DIR as DEFAULT_STORE, MODEL_DIR as DEFAULT_MODEL_DIR } from "../config.js";

function arg(name: string, fallback: string): string {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const STORE = arg("--store", DEFAULT_STORE);
const MODEL_DIR = arg("--model", DEFAULT_MODEL_DIR);
const TABLE = "entities";
const WANT_ALL = process.argv.includes("--all");
const DBS = WANT_ALL
  ? fs
      .readdirSync(YAML_DIR)
      .filter((f) => f.endsWith(".yaml"))
      .map((f) => f.replace(/\.yaml$/, ""))
  : process.argv.slice(2).filter((a) => !a.startsWith("--") && !a.includes("/") && !a.includes("\\"));

if (DBS.length === 0) {
  console.error("用法: npx tsx src/build/buildLance.ts --all | <db名> [--store dir] [--model dir]");
  process.exit(1);
}

// ── 1) 装载全部向量行 ────────────────────────────────────────────────
const rows: VectorRow[] = [];
for (const dbName of DBS) {
  const yamlPath = path.join(YAML_DIR, `${dbName}.yaml`);
  if (!fs.existsSync(yamlPath)) {
    console.warn(`  [skip] 无 YAML: ${dbName}`);
    continue;
  }
  const sc = parse(fs.readFileSync(yamlPath, "utf8")) as DlrScenarioYaml | V2ScenarioYaml | StateScenarioYaml;
  const rs = sc.mapping_type === "dlr-state" ? toStateVectorRows(sc) : toVectorRows(sc, dbName);
  rows.push(...rs);
  console.log(`  ${dbName}: ${rs.length} 行`);
}
console.log(`[build] 共 ${rows.length} 行，开始编码…`);

// ── 2) 编码（分批，避免一次喂太多）────────────────────────────────────
const encoder = await TextEncoder.load(MODEL_DIR);
const BATCH = 64;
const t0 = Date.now();
const vectors: number[][] = [];
for (let i = 0; i < rows.length; i += BATCH) {
  const batch = rows.slice(i, i + BATCH).map((r) => r.text);
  vectors.push(...(await encoder.encode(batch)));
}
console.log(`[build] 编码完成 (${Date.now() - t0}ms, ${vectors[0].length} 维)`);

// ── 3) 写入 LanceDB（overwrite 重建）+ FTS 索引 ──────────────────────
fs.mkdirSync(STORE, { recursive: true });
const db = await lancedb.connect(STORE);
const data = rows.map((r, i) => ({
  id: r.id,
  name: r.name,
  type: r.type,
  description: r.description,
  db: r.db,
  text: r.text,
  vector: vectors[i],
}));
const tbl = await db.createTable(TABLE, data, { mode: "overwrite" });
await tbl.createIndex("text", { config: lancedb.Index.fts() });

const counts = rows.reduce<Record<string, number>>((a, r) => {
  const k = `${r.db}/${r.type}`;
  a[k] = (a[k] ?? 0) + 1;
  return a;
}, {});
console.log(`[build] 写入 ${STORE} 表 ${TABLE}: ${await tbl.countRows()} 行`);
for (const [k, n] of Object.entries(counts).sort()) console.log(`   ${k.padEnd(42)} ${n}`);
