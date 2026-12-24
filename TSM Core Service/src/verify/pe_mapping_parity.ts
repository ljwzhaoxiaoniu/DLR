/**
 * get_pe_mapping 对齐：TS（Neo4j + YAML db 映射）vs Python 服务真值
 * 前置：tmp_scripts/py_pe_mapping.json
 * 跑法: npx tsx src/spike/pe_mapping_parity.ts ["PHYSICAL.YearMonth"]
 */
import * as fs from "node:fs";
import { openGraph } from "../graph/backend.js";
import { getPeMapping } from "../queries/peMapping.js";
import { scenarioProfile } from "../model/scenarioKind.js";
import { resolveSqlitePath } from "../graph/physicalSchema.js";

import { FIXTURES_DIR, DATASET_ROOT } from "../config.js";
const peId = process.argv[2] ?? "PHYSICAL.YearMonth";

const g = await openGraph(); // 按 TSM_GRAPH_BACKEND 选后端（auto/内存/Neo4j）
const ts = await getPeMapping(g, peId);
const gEntity = await g.getPhysicalEntityById(peId);
await g.close();

const py = JSON.parse(fs.readFileSync(`${FIXTURES_DIR}/py_pe_mapping.json`, "utf8"));
// 统一模板（dlr-v2）返回 PeAnchor 信封：归一回 Python 真值（v1）形状再逐字段比对
const comparable =
  scenarioProfile().template === "dlr-v2" && !("message" in (ts as Record<string, unknown>))
    ? (() => {
        const anchor = ts as unknown as {
          physical_entity_id: string;
          attributes: { key: string; value: string | null; description: string; data_type: string | null }[];
          source: { table_id?: string; database_url?: string; db_type?: string; resource?: string };
          row_expansion?: unknown;
        };
        const src = anchor.source ?? {};
        const dbUrl =
          src.db_type === "sqlite" && src.database_url
            ? (resolveSqlitePath(src.database_url, DATASET_ROOT) ?? src.database_url)
            : (src.database_url ?? "");
        return {
          success: true,
          physical_entity_id: anchor.physical_entity_id,
          entity: gEntity,
          attributes: anchor.attributes.map((a) => ({
            attr_id: a.value ?? a.key,
            name: a.key,
            description: a.description,
            physical_column_id: a.value ?? "",
            data_type: a.data_type,
          })),
          arcs: gEntity?.arcs,
          database_url: dbUrl,
          ...(anchor.row_expansion ? { row_expansion: anchor.row_expansion } : {}),
        };
      })()
    : ts;
const a = JSON.stringify(comparable);
const b = JSON.stringify(py);
console.log(`pe_id=${peId}`);
if (a === b) {
  console.log("✅ 完全一致（含 database_url）");
  console.log("   " + a.slice(0, 400));
} else {
  const flat = (v: unknown, p = ""): Record<string, string> => {
    if (v === null || typeof v !== "object") return { [p || "$"]: JSON.stringify(v) };
    const out: Record<string, string> = {};
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) Object.assign(out, flat(x, p ? `${p}.${k}` : k));
    return out;
  };
  const fa = flat(comparable), fb = flat(py);
  const keys = [...new Set([...Object.keys(fa), ...Object.keys(fb)])];
  const diffs = keys.filter((k) => fa[k] !== fb[k]);
  console.log(`⚠️ 差异字段 ${diffs.length} 处（键序/顺序不计）：`);
  for (const k of diffs.slice(0, 12)) console.log(`   ${k}\n     TS=${fa[k] ?? "(缺)"}\n     Py=${fb[k] ?? "(缺)"}`);
}
