/**
 * 场景形态判别：`dlr`（数据库形态 v1）| `dlr-v2`（统一建模模板：多库 + 多 DBMS）| `dlr-state`（非数据库形态）
 *
 * 依据 `sources/configs/DLR/*.yaml` 的 mapping_type：
 *   - 任一文件为 `dlr-v2` → dlr-v2（新模板；与 dlr 共用数据库型工具面，但语义/加载走 v2）
 *   - 任一文件为 `dlr-state` → dlr-state（对象/观测面形态）
 *   - 否则 → dlr（v1，向后兼容）
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "yaml";
import { YAML_DIR } from "../config.js";

export type ScenarioKind = "dlr" | "dlr-state" | "dlr-v2";

export function scenarioKind(): ScenarioKind {
  try {
    const files = fs.readdirSync(YAML_DIR).filter((f) => f.endsWith(".yaml")).sort();
    let state = false;
    for (const f of files) {
      const raw = parse(fs.readFileSync(path.join(YAML_DIR, f), "utf8")) as { mapping_type?: string };
      if (raw.mapping_type === "dlr-v2") return "dlr-v2";
      if (raw.mapping_type === "dlr-state") state = true;
    }
    if (state) return "dlr-state";
  } catch {
    /* 目录缺失等 → 退回 dlr 形态 */
  }
  return "dlr";
}
