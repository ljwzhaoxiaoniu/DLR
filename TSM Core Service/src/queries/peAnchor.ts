/**
 * dlr-v2 统一 PE 锚定信封（PeAnchor）—— get_pe_mapping 在 v2 场景的唯一返回形状
 *
 * 同一套信封容纳两类 PE（kind 判别；调用方只认一套字段）：
 *   - table：source = { table_id, database_url, db_name, db_type }，附 query.hint（方言提示）
 *   - state：source = { resource }，附 read（S 里的读法模板）
 *
 * {
 *   physical_entity_id, kind, name,
 *   le: { id, name },
 *   A, R, S,
 *   attributes: [{ key, value, description, data_type }],
 *   source,
 *   query?, read?
 * }
 */
import type { V2PeEntry } from "../model/loadV2.js";
import { dbTypeFromUrl, queryHintFor } from "../model/loadV2.js";
import { readScenario } from "../model/graphData.js";
import {
  peAttrs,
  peDisplayName,
  peKind,
  peTableId,
  v2AttrDataType,
  v2AttrFullColumn,
  v2AttrName,
  type V2Attribute,
} from "../model/typesV2.js";

export interface PeAnchorAttribute {
  key: string;
  value: string | null;
  description: string;
  data_type: string | null;
}

export interface PeAnchorSourceTable {
  table_id: string;
  database_url: string;
  db_name: string;
  db_type: string;
}

export interface PeAnchorSourceState {
  resource: string;
}

export interface PeAnchor {
  physical_entity_id: string;
  kind: "table" | "state";
  name: string;
  le: { id: string; name: string };
  A: unknown;
  R: unknown;
  S: string;
  attributes: PeAnchorAttribute[];
  source: PeAnchorSourceTable | PeAnchorSourceState;
  query?: { hint: string };
  read?: string;
}

export function buildPeAnchor(entry: V2PeEntry): PeAnchor {
  const { le, pe, databases, dataset } = entry;
  const kind = peKind(pe);
  const tableId = peTableId(pe);
  // table PE 的声明类型：observed 画像优先，缺失时回退数据源 PRAGMA（SQLite databases 场景，如 bird）
  let colTypes: Map<string, string> | null = null;
  const dataTypeOf = (a: V2Attribute, column?: string) => {
    const t = v2AttrDataType(a);
    if (t) return t;
    if (kind !== "table" || !column) return null;
    if (!colTypes) colTypes = readScenario(dataset).colTypes;
    return colTypes.get(column) ?? null;
  };

  const attributes: PeAnchorAttribute[] = peAttrs(pe).map((a) => ({
    key: v2AttrName(a),
    value: v2AttrFullColumn(pe, a),
    description: a.description ?? "",
    data_type: dataTypeOf(a, a.column),
  }));

  const base = {
    physical_entity_id: pe.physical_entity_id,
    kind,
    name: peDisplayName(pe),
    le: { id: le.logical_entity_id, name: le.biz_name ?? "" },
    A: pe.A ?? null,
    R: pe.R ?? null,
    S: pe.S ?? "",
    attributes,
  };

  if (kind === "state") {
    return {
      ...base,
      source: { resource: pe.resource ?? tableId },
      read: pe.S ?? "",
    };
  }

  const dbName = tableId.split(".")[0] ?? "";
  const databaseUrl = databases[dbName] ?? "";
  const dbType = dbTypeFromUrl(databaseUrl);
  return {
    ...base,
    source: {
      table_id: tableId,
      database_url: databaseUrl,
      db_name: dbName,
      db_type: dbType,
    },
    query: { hint: queryHintFor(dbType, pe) },
  };
}
