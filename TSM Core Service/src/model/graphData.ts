/**
 * DLR YAML → 结构对象（**单一来源**：图构建 / 可视化页 / 将来的"进程内图后端"共用）
 *
 * 纯映射：只读场景 YAML（+ 可选读 SQLite 取列声明类型），**不连任何服务**。
 *   buildBatch()   —— 扁平批次（loadNeo4j.ts 的写入用；口径与此前实现对齐）
 *   buildPayload() —— 可视化页的 API 契约（1.5 `/api/v1/dlr/graph` 的形状）
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "yaml";
import type { DlrScenarioYaml, DlrYamlPas } from "./types.js";
import type { V2ScenarioYaml } from "./typesV2.js";
import {
  peAttrs,
  peDisplayName,
  peTableId,
  v2AttrBinding,
  v2AttrDataType,
  v2AttrFullColumn,
  v2AttrName,
  v2AttrRef,
} from "./typesV2.js";
import { isUnifiedMappingType, scenarioProfile } from "./scenarioKind.js";
import { loadColumnTypes, resolveSqlitePath } from "../graph/physicalSchema.js";
import { DATASET_ROOT, YAML_DIR } from "../config.js";

const dbFromTableId = (t: string) => t.split(".")[0];

export interface Batch {
  db: string;
  les: Record<string, unknown>[];
  las: Record<string, unknown>[];
  pes: Record<string, unknown>[];
  pas: Record<string, unknown>[];
  pasRels: Record<string, unknown>[];
  inherits: Record<string, unknown>[];
}

/** 场景 YAML 文件（可按库名过滤） */
export function scenarioFiles(db?: string): string[] {
  return fs
    .readdirSync(YAML_DIR)
    .filter((f) => f.endsWith(".yaml") && (!db || f === `${db}.yaml`));
}

/** 读一个库的 YAML + 该库 SQLite 的列声明类型（同 physical_scanner.py） */
export function readScenario(
  dbName: string,
): { sc: DlrScenarioYaml | V2ScenarioYaml; colTypes: Map<string, string> } {
  const sc = parse(fs.readFileSync(path.join(YAML_DIR, `${dbName}.yaml`), "utf8")) as
    | DlrScenarioYaml
    | V2ScenarioYaml;
  // 统一模板（dlr-v2 / dlr-state 别名）：多 DBMS / 逻辑库名与文件名解耦，列类型由属性画像或物理快照提供。
  // 若 databases 以文件名（=逻辑库名）为键声明了 SQLite，则同 v1 扫描 PRAGMA 声明类型（bird 迁 v2 保 PA.data_type）。
  if (isUnifiedMappingType(sc.mapping_type)) {
    const sqliteUrl = sc.databases?.[dbName] ?? "";
    const sqlitePath = sqliteUrl ? resolveSqlitePath(sqliteUrl, DATASET_ROOT) : null;
    const colTypes =
      sqlitePath && fs.existsSync(sqlitePath) ? loadColumnTypes(sqlitePath) : new Map<string, string>();
    return { sc, colTypes };
  }
  const sqliteUrl = sc.databases?.[dbName] ?? Object.values(sc.databases ?? {})[0] ?? "";
  const sqlitePath = resolveSqlitePath(sqliteUrl, DATASET_ROOT);
  const colTypes =
    sqlitePath && fs.existsSync(sqlitePath) ? loadColumnTypes(sqlitePath) : new Map<string, string>();
  return { sc, colTypes };
}

/**
 * dlr-v2 → 统一 Batch：同一套节点/边容纳 table 与 state 两类 PE
 *   - tableId = physical_table_id ?? resource
 *   - 两者的属性（C 优先 / attributes 兜底）都重建 C_column 并生成 PhysicalAttribute 节点
 *   - id 以 PE/LE 为前缀或本已带 dataset，避免跨 dataset 重名碰撞
 */
function buildV2Batch(sc: V2ScenarioYaml, dataset: string, colTypes: Map<string, string> = new Map()): Batch {
  const b: Batch = { db: dataset, les: [], las: [], pes: [], pas: [], pasRels: [], inherits: [] };

  for (const le of sc.logical_entities ?? []) {
    b.les.push({
      id: le.logical_entity_id,
      name: le.biz_name ?? "",
      description: le.description ?? "",
      db: dataset,
    });
    const seen = new Map<string, { name: string; description: string }>();
    for (const pe of le.physical_entities ?? []) {
      for (const a of peAttrs(pe)) {
        if (a.public !== true) continue;
        const name = v2AttrName(a);
        if (!name) continue;
        const id = `${le.logical_entity_id}.${name}`;
        if (!seen.has(id)) seen.set(id, { name, description: a.description ?? "" });
      }
    }
    let laOrd = 0;
    for (const [id, v] of seen) {
      b.las.push({ id, name: v.name, description: v.description, le_id: le.logical_entity_id, ord: laOrd++ });
    }
  }

  for (const le of sc.logical_entities ?? []) {
    const pes = le.physical_entities ?? [];
    for (let peOrd = 0; peOrd < pes.length; peOrd++) {
      const pe = pes[peOrd];
      const peId = pe.physical_entity_id;
      const tableId = peTableId(pe); // table: physical_table_id；state: resource
      const peName = peDisplayName(pe);
      // C_column：public 属性 → 值（table 物理列 db.table.col / state 观测字段路径）
      const cColumn: Record<string, string> = {};
      for (const a of peAttrs(pe)) {
        if (a.public !== true) continue;
        const val = v2AttrFullColumn(pe, a);
        if (val) cColumn[`${le.logical_entity_id}.${v2AttrName(a)}`] = val;
      }
      b.pes.push({
        id: peId,
        name: peName,
        description: pe.S ?? "",
        table_id: tableId,
        db: dataset,
        arcs_a: pe.A ? JSON.stringify(pe.A) : null,
        arcs_r: pe.R ? JSON.stringify(pe.R) : null,
        arcs_c: Object.keys(cColumn).length ? JSON.stringify(cColumn) : null,
        arcs_s: pe.S ?? null,
      });
      b.inherits.push({ pe_id: peId, le_id: le.logical_entity_id, ord: peOrd });
      let paOrd = 0;
      for (const a of peAttrs(pe)) {
        const ref = v2AttrRef(a);
        if (!ref) continue;
        const full = v2AttrFullColumn(pe, a);
        b.pas.push({
          id: `${peId}#${ref}`,
          name: v2AttrName(a),
          description: a.description ?? "",
          column_id: full ?? `derived:${ref}`,
          binding: JSON.stringify(v2AttrBinding(pe, a)),
          data_type: v2AttrDataType(a) ?? (a.column ? (colTypes.get(a.column) ?? null) : null),
          pe_id: peId,
          db: dataset,
          ord: paOrd++,
        });
      }
    }
  }

  for (const p of sc.pas_relations ?? []) {
    const [from, to] = p.relation_id.split("_TO_");
    const P = p.P ?? {};
    const fwd = typeof P.forward === "object" ? P.forward : undefined;
    const rev = typeof P.reverse === "object" ? P.reverse : undefined;
    b.pasRels.push({
      id: p.relation_id,
      name: p.relation_name ?? "",
      from,
      to,
      forward_verb: fwd?.verb ?? "",
      forward_cardinality: fwd?.cardinality ?? "",
      reverse_verb: rev?.verb ?? "",
      reverse_cardinality: rev?.cardinality ?? "",
      a_attribute: p.A ?? "",
      s_semantic: p.S ?? "",
      db: dataset,
    });
  }
  return b;
}

export function buildBatch(
  sc: DlrScenarioYaml | V2ScenarioYaml,
  colTypes: Map<string, string>,
  datasetName = "",
): Batch {
  if (isUnifiedMappingType(sc.mapping_type)) return buildV2Batch(sc as V2ScenarioYaml, datasetName, colTypes);
  sc = sc as DlrScenarioYaml;
  const presetDb = Object.keys(sc.databases ?? {})[0] ?? "";
  const b: Batch = { db: presetDb, les: [], las: [], pes: [], pas: [], pasRels: [], inherits: [] };

  for (const le of sc.logical_entities ?? []) {
    b.les.push({
      id: le.logical_entity_id,
      name: le.biz_name ?? "",
      description: le.description ?? "",
      db: presetDb,
    });
    const seen = new Map<string, { name: string; description: string }>();
    for (const pe of le.physical_entities ?? []) {
      for (const a of pe.attributes ?? []) {
        if (!a.public) continue;
        const id = `${le.logical_entity_id}.${a.biz_name || a.column}`;
        if (!seen.has(id)) seen.set(id, { name: a.biz_name || a.column, description: a.description ?? "" });
      }
    }
    let laOrd = 0;
    for (const [id, v] of seen) {
      b.las.push({ id, name: v.name, description: v.description, le_id: le.logical_entity_id, ord: laOrd++ });
    }
  }

  for (const le of sc.logical_entities ?? []) {
    const pes = le.physical_entities ?? [];
    for (let peOrd = 0; peOrd < pes.length; peOrd++) {
      const pe = pes[peOrd];
      const peDb = dbFromTableId(pe.physical_table_id);
      // C_column 重建（mapping/dlr.py:110-115：仅 public 属性，键为 {le_id}.{biz_name}）
      const cColumn: Record<string, string> = {};
      for (const a of pe.attributes ?? []) {
        if (!a.public) continue;
        cColumn[`${le.logical_entity_id}.${a.biz_name || a.column}`] = a.column;
      }
      b.pes.push({
        id: pe.physical_entity_id,
        name: pe.physical_table_name || pe.physical_entity_id,
        description: pe.S ?? "",
        table_id: pe.physical_table_id,
        db: peDb,
        arcs_a: pe.A ? JSON.stringify(pe.A) : null,
        arcs_r: pe.R ? JSON.stringify(pe.R) : null,
        arcs_c: Object.keys(cColumn).length ? JSON.stringify(cColumn) : null,
        arcs_s: pe.S ?? null,
      });
      b.inherits.push({ pe_id: pe.physical_entity_id, le_id: le.logical_entity_id, ord: peOrd });
      let paOrd = 0;
      for (const a of pe.attributes ?? []) {
        b.pas.push({
          id: a.column,
          name: a.biz_name || a.column,
          description: a.description ?? "",
          column_id: a.column,
          data_type: colTypes.get(a.column) ?? null,
          pe_id: pe.physical_entity_id,
          db: peDb,
          ord: paOrd++,
        });
      }
    }
  }

  for (const p of sc.pas_relations ?? []) {
    const [from, to] = p.relation_id.split("_TO_");
    const P = p.P ?? {};
    const fwd = typeof P.forward === "object" ? P.forward : undefined;
    const rev = typeof P.reverse === "object" ? P.reverse : undefined;
    b.pasRels.push({
      id: p.relation_id,
      name: p.relation_name ?? "",
      from,
      to,
      forward_verb: fwd?.verb ?? "",
      forward_cardinality: fwd?.cardinality ?? "",
      reverse_verb: rev?.verb ?? "",
      reverse_cardinality: rev?.cardinality ?? "",
      a_attribute: p.A ?? "",
      s_semantic: p.S ?? "",
      db: presetDb,
    });
  }
  return b;
}

// ── 可视化页载荷（1.5 `/api/v1/dlr/graph` 的形状，页面零改动）──────────────

export interface GraphPayload {
  logical_entities: {
    logical_entity_id: string;
    name: string;
    description: string;
    db: string;
    attributes: { attr_id: string; name: string; description: string }[];
    pas_relations: GraphPayload["pas_relations"];
  }[];
  physical_entities: {
    entity_id: string;
    physical_entity_id: string;
    name: string;
    description: string;
    source_table: string;
    physical_table_id: string;
    db: string;
    attributes: {
      attr_id: string;
      name: string;
      description: string;
      physical_column_id: string;
      data_type: string | null;
    }[];
    arcs: {
      A_anchor: unknown;
      R_row: unknown;
      C_column: unknown;
      S_semantic4arcs: unknown;
    };
  }[];
  inherits: Record<string, string>;
  pas_relations: {
    relation_id: string;
    relation_name: string;
    from_le_id: string;
    to_le_id: string;
    P_predicate: { forward: unknown; reverse: unknown };
    A_attribute: string;
    S_semantic4pas: string;
    db: string;
  }[];
}

const parseJsonOrRaw = (v: unknown): unknown => {
  if (typeof v !== "string" || !v) return null;
  try {
    return JSON.parse(v);
  } catch {
    return v;
  }
};

/** 统一模板 state profile 的可视化载荷（kind=dlr-state / shape=entities）：
 *  LE=可指认对象（嵌套观测面 PE，不设 kind/基类），PAS=关系边（调用/载体/观测）——页面按经典 DLR 观感渲染。 */
export interface StateGraphPayloadV2 {
  kind: "dlr-state";
  shape: "entities";
  scenario: string;
  logical_entities: {
    id: string;
    name: string;
    description: string;
    attributes: { name: string; description: string }[];
  }[];
  physical_entities: {
    id: string;
    le_id: string;
    name: string;
    resource: string;
    s: string;
    cardinality: string;
    attributes: { name: string; description: string; public: boolean }[];
  }[];
  pas_relations: {
    id: string;
    name: string;
    from: string;
    to: string;
    forward: { verb: string; cardinality: string };
    reverse: { verb: string; cardinality: string };
    a_attribute: string;
    s: string;
  }[];
}

export type StateGraphPayload = StateGraphPayloadV2;

/** state profile 载荷：逐文件读统一模板 YAML（LE 嵌套 PE + PAS），多文件合并（--db 过滤时单系统） */
export function buildStatePayloadV2(files: string[]): StateGraphPayloadV2 {
  const payload: StateGraphPayloadV2 = {
    kind: "dlr-state",
    shape: "entities",
    scenario: files.map((f) => path.basename(f, ".yaml")).join(" + "),
    logical_entities: [],
    physical_entities: [],
    pas_relations: [],
  };
  for (const file of files) {
    const sc = parse(fs.readFileSync(file, "utf8")) as V2ScenarioYaml;
    for (const le of sc.logical_entities ?? []) {
      // LE 公开面 = 嵌套 PE 里 public: true 属性的去重投影（显式 true 才算公开）
      const pub = new Map<string, { name: string; description: string }>();
      for (const pe of le.physical_entities ?? []) {
        for (const a of peAttrs(pe)) {
          const name = v2AttrName(a);
          if (a.public === true && name && !pub.has(name)) {
            pub.set(name, { name, description: a.description ?? "" });
          }
        }
      }
      payload.logical_entities.push({
        id: le.logical_entity_id,
        name: le.biz_name ?? "",
        description: le.description ?? "",
        attributes: [...pub.values()],
      });
      for (const pe of le.physical_entities ?? []) {
        payload.physical_entities.push({
          id: pe.physical_entity_id,
          le_id: le.logical_entity_id,
          name: pe.physical_entity_id.split(".").pop() ?? pe.physical_entity_id,
          resource: pe.resource ?? "",
          s: pe.S ?? "",
          cardinality: pe.A?.cardinality ?? "",
          attributes: peAttrs(pe).map((a) => ({
            name: v2AttrName(a),
            description: a.description ?? "",
            public: a.public === true,
          })),
        });
      }
    }
    for (const r of sc.pas_relations ?? []) {
      const m = r.relation_id.split("_TO_");
      if (m.length !== 2) continue;
      const P = (r.P ?? {}) as { forward?: { verb?: string; cardinality?: string }; reverse?: { verb?: string; cardinality?: string } };
      payload.pas_relations.push({
        id: r.relation_id,
        name: r.relation_name ?? "",
        from: m[0],
        to: m[1],
        forward: { verb: P.forward?.verb ?? "", cardinality: P.forward?.cardinality ?? "" },
        reverse: { verb: P.reverse?.verb ?? "", cardinality: P.reverse?.cardinality ?? "" },
        a_attribute: typeof r.A === "string" ? r.A : "",
        s: r.S ?? "",
      });
    }
  }
  return payload;
}

export function buildPayload(db?: string): GraphPayload | StateGraphPayload {
  // 工具面 profile 分派：state profile（统一模板、只有 state PE）→ state 图谱载荷；
  // 其余（v1 dlr / 统一模板 table / mixed）→ 经典 GraphPayload（经 buildBatch 统一构建）。
  if (scenarioProfile().profile === "state") {
    const stateFiles: string[] = [];
    for (const f of scenarioFiles(db)) {
      const full = path.join(YAML_DIR, f);
      try {
        const raw = parse(fs.readFileSync(full, "utf8")) as { mapping_type?: string; logical_entities?: unknown };
        if (isUnifiedMappingType(raw.mapping_type) && Array.isArray(raw.logical_entities)) stateFiles.push(full);
      } catch {
        /* 解析失败留给后续路径报错 */
      }
    }
    if (stateFiles.length) return buildStatePayloadV2(stateFiles);
  }
  const logical_entities: GraphPayload["logical_entities"] = [];
  const physical_entities: GraphPayload["physical_entities"] = [];
  const inherits: Record<string, string> = {};
  const pas_relations: GraphPayload["pas_relations"] = [];

  for (const f of scenarioFiles(db)) {
    const { sc, colTypes } = readScenario(f.replace(/\.yaml$/, ""));
    const b = buildBatch(sc, colTypes, f.replace(/\.yaml$/, ""));

    const laByLe = new Map<string, GraphPayload["logical_entities"][number]["attributes"]>();
    for (const la of b.las) {
      const list = laByLe.get(la.le_id as string) ?? [];
      list.push({ attr_id: la.id as string, name: la.name as string, description: la.description as string });
      laByLe.set(la.le_id as string, list);
    }
    const paByPe = new Map<string, GraphPayload["physical_entities"][number]["attributes"]>();
    for (const pa of b.pas) {
      const list = paByPe.get(pa.pe_id as string) ?? [];
      list.push({
        attr_id: pa.id as string,
        name: pa.name as string,
        description: pa.description as string,
        physical_column_id: pa.column_id as string,
        data_type: (pa.data_type as string) ?? null,
      });
      paByPe.set(pa.pe_id as string, list);
    }

    for (const le of b.les) {
      logical_entities.push({
        logical_entity_id: le.id as string,
        name: le.name as string,
        description: le.description as string,
        db: le.db as string,
        attributes: laByLe.get(le.id as string) ?? [],
        pas_relations: [], // 稍后统一挂
      });
    }
    for (const pe of b.pes) {
      physical_entities.push({
        entity_id: pe.id as string,
        physical_entity_id: pe.id as string,
        name: pe.name as string,
        description: pe.description as string,
        source_table: pe.table_id as string,
        physical_table_id: pe.table_id as string,
        db: pe.db as string,
        attributes: paByPe.get(pe.id as string) ?? [],
        arcs: {
          A_anchor: parseJsonOrRaw(pe.arcs_a),
          R_row: parseJsonOrRaw(pe.arcs_r),
          C_column: parseJsonOrRaw(pe.arcs_c),
          S_semantic4arcs: pe.arcs_s ?? null,
        },
      });
    }
    for (const rel of b.inherits) inherits[rel.pe_id as string] = rel.le_id as string;
    for (const p of b.pasRels) {
      pas_relations.push({
        relation_id: p.id as string,
        relation_name: p.name as string,
        from_le_id: p.from as string,
        to_le_id: p.to as string,
        P_predicate: {
          forward: { verb: p.forward_verb, cardinality: p.forward_cardinality },
          reverse: { verb: p.reverse_verb, cardinality: p.reverse_cardinality },
        },
        A_attribute: p.a_attribute as string,
        S_semantic4pas: p.s_semantic as string,
        db: p.db as string,
      });
    }
  }

  // 每个 LE 挂上与之相关的 PAS（页面详情面板用）
  const pasByLe = new Map<string, GraphPayload["pas_relations"]>();
  for (const p of pas_relations) {
    for (const key of [p.from_le_id, p.to_le_id]) {
      const list = pasByLe.get(key) ?? [];
      list.push(p);
      pasByLe.set(key, list);
    }
  }
  for (const le of logical_entities) {
    le.pas_relations = pasByLe.get(le.logical_entity_id) ?? [];
  }

  return { logical_entities, physical_entities, inherits, pas_relations };
}
