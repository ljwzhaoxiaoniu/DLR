/**
 * 场景形态判别（统一模板 profile）
 *
 * 模板（template）：
 *   - `dlr-v2` —— 统一建模模板（同一套 schema / ARCS / 图模型 / 工具信封容纳 table PE 与 state PE）；
 *                 `mapping_type: dlr-state` 是它的 **state profile 读别名**（过渡兼容，永久可读）
 *   - `dlr`    —— v1 数据库形态（向后兼容）
 *
 * 工具面 profile（按 PE 类推出，不再按 mapping_type 名分派）：
 *   - `state` —— 只有 state PE（观测面：resource）→ state 工具面（3 工具）
 *   - `table` —— 只有 table PE（或 v1 dlr）→ 数据库型工具面（dlr 7 / dlr-v2 8，经 excludeTools 裁）
 *   - `mixed` —— 两类 PE 并存 → 数据库型工具面（dlr-v2 8）
 *
 * 依据 `sources/configs/DLR/*.yaml` 的 mapping_type 与 `logical_entities[].physical_entities[]` 的 PE 类
 * （`peKind()`：有 physical_table_id → table；有 resource → state）。
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "yaml";
import { YAML_DIR } from "../config.js";
import { peKind, type V2PhysicalEntity } from "./typesV2.js";

export type ScenarioKind = "dlr" | "dlr-state" | "dlr-v2";
export type ScenarioTemplate = "dlr" | "dlr-v2";
export type ScenarioProfileName = "table" | "state" | "mixed";

export interface ScenarioProfile {
  /** 模板：v1 `dlr` 或统一模板 `dlr-v2` */
  template: ScenarioTemplate;
  /** 工具面 profile：table / state / mixed */
  profile: ScenarioProfileName;
  /** 原始 mapping_type 口径（"dlr-state" 别名命中时为 "dlr-state"） */
  kind: ScenarioKind;
  peKinds: { table: number; state: number };
}

/** `dlr-v2` 与别名 `dlr-state` 同属统一模板 */
export function isUnifiedMappingType(mt: unknown): boolean {
  return mt === "dlr-v2" || mt === "dlr-state";
}

export function scenarioProfile(): ScenarioProfile {
  let unified = false;
  let aliasState = false;
  let table = 0;
  let state = 0;
  try {
    const files = fs.readdirSync(YAML_DIR).filter((f) => f.endsWith(".yaml")).sort();
    for (const f of files) {
      const raw = parse(fs.readFileSync(path.join(YAML_DIR, f), "utf8")) as {
        mapping_type?: string;
        logical_entities?: { physical_entities?: V2PhysicalEntity[] }[];
      };
      if (!isUnifiedMappingType(raw.mapping_type)) continue;
      unified = true;
      if (raw.mapping_type === "dlr-state") aliasState = true;
      for (const le of raw.logical_entities ?? []) {
        for (const pe of le.physical_entities ?? []) {
          if (peKind(pe) === "state") state++;
          else table++;
        }
      }
    }
  } catch {
    /* 目录缺失等 → 退回 dlr 形态 */
  }
  if (!unified) return { template: "dlr", profile: "table", kind: "dlr", peKinds: { table: 0, state: 0 } };
  const profile: ScenarioProfileName = state > 0 && table === 0 ? "state" : state > 0 ? "mixed" : "table";
  const kind: ScenarioKind = aliasState && state > 0 && table === 0 ? "dlr-state" : "dlr-v2";
  return { template: "dlr-v2", profile, kind, peKinds: { table, state } };
}

/** 兼容旧调用：返回 "dlr" | "dlr-v2" | "dlr-state"（state profile 且文件仍写别名时为 "dlr-state"） */
export function scenarioKind(): ScenarioKind {
  return scenarioProfile().kind;
}
