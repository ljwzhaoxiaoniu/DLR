/**
 * dlr-v2 场景索引（统一建模模板的运行时辅助）
 *
 * 一数据集一份 YAML；逻辑库（databases）可多种 DBMS；PE / 属性 id 均可能跨 dataset 重名
 * （如 metadata_database、review_database），所以运行时按 dataset（YAML 文件名）作用域解析：
 *   PE id（PHYSICAL.<dataset>.<...>）→ 所属 YAML / LE / databases 映射。
 * 单源：get_pe_mapping / get_full_data_info / get_pas_relation 共用。
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "yaml";
import { YAML_DIR } from "../config.js";
import type {
  V2LogicalEntity,
  V2PhysicalEntity,
  V2ScenarioYaml,
} from "./typesV2.js";
import { peTableId } from "./typesV2.js";
import { isUnifiedMappingType } from "./scenarioKind.js";

export type DbType = "sqlite" | "duckdb" | "postgres" | "mongo" | string;

export interface V2PeEntry {
  dataset: string;
  le: V2LogicalEntity;
  pe: V2PhysicalEntity;
  databases: Record<string, string>;
}

export interface V2DatasetEntry {
  dataset: string;
  sc: V2ScenarioYaml;
}

export interface V2Index {
  datasets: Map<string, V2DatasetEntry>;
  byPeId: Map<string, V2PeEntry>;
  byTableId: Map<string, V2PeEntry[]>;
}

let cache: V2Index | null = null;

export function loadV2Index(force = false): V2Index {
  if (cache && !force) return cache;
  const idx: V2Index = { datasets: new Map(), byPeId: new Map(), byTableId: new Map() };
  let files: string[] = [];
  try {
    files = fs.readdirSync(YAML_DIR).filter((f) => f.endsWith(".yaml")).sort();
  } catch {
    files = [];
  }
  for (const f of files) {
    const dataset = f.replace(/\.yaml$/, "");
    let sc: V2ScenarioYaml;
    try {
      sc = parse(fs.readFileSync(path.join(YAML_DIR, f), "utf8")) as V2ScenarioYaml;
    } catch {
      continue;
    }
    if (!isUnifiedMappingType(sc.mapping_type)) continue;
    idx.datasets.set(dataset, { dataset, sc });
    const databases = sc.databases ?? {};
    for (const le of sc.logical_entities ?? []) {
      for (const pe of le.physical_entities ?? []) {
        const entry: V2PeEntry = { dataset, le, pe, databases };
        idx.byPeId.set(pe.physical_entity_id, entry);
        const list = idx.byTableId.get(peTableId(pe)) ?? [];
        list.push(entry);
        idx.byTableId.set(peTableId(pe), list);
      }
    }
  }
  cache = idx;
  return idx;
}

/** scheme → 场景 db_type 口径（AGENTS：sqlite / duckdb / postgres / mongo） */
export function dbTypeFromUrl(url: string): DbType {
  const scheme = String(url ?? "").split("://")[0].toLowerCase();
  if (scheme === "postgresql" || scheme === "postgres") return "postgres";
  if (scheme === "mongodb" || scheme === "mongo") return "mongo";
  if (scheme === "sqlite" || scheme === "duckdb" || scheme === "mysql" || scheme === "mariadb") return scheme;
  return scheme || "unknown";
}

/** 数据面 query_db 的方言提示（由 db_type 派生；场景 YAML 可用 query_hint 覆盖） */
export function queryHintFor(dbType: DbType, pe?: V2PhysicalEntity): string {
  const custom = (pe as unknown as { query_hint?: unknown } | undefined)?.query_hint;
  if (typeof custom === "string" && custom.trim()) return custom.trim();
  switch (dbType) {
    case "sqlite":
      return "SQLite SQL string (read-only). Use explicit columns; do not use SELECT *.";
    case "duckdb":
      return "DuckDB SQL string (read-only). Use explicit columns; quote identifiers that need it.";
    case "postgres":
      return 'PostgreSQL SQL string (read-only). Quote mixed-case or uppercase column/table identifiers with double quotes (e.g. "AccountId").';
    case "mongo":
      return 'MongoDB query: pass a JSON string {"collection": "...", "filter": {...}, "projection": {...}, "limit": N} (not SQL).';
    default:
      return "Query string in the database's native dialect (read-only).";
  }
}

/** v2 LE 语义锚：capabilities / consensus_refs / lifecycle（按 LE id 在场景 YAML 中查） */
export function getV2LogicalEntityMeta(leId: string): {
  capabilities: unknown[];
  consensus_refs: unknown[];
  lifecycle: unknown | null;
} {
  for (const { sc } of loadV2Index().datasets.values()) {
    for (const le of sc.logical_entities ?? []) {
      if (le.logical_entity_id !== leId) continue;
      return {
        capabilities: le.capabilities ?? [],
        consensus_refs: le.consensus_refs ?? [],
        lifecycle: le.lifecycle ?? null,
      };
    }
  }
  return { capabilities: [], consensus_refs: [], lifecycle: null };
}
