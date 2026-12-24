/**
 * dlr-v2 —— 统一建模模板（同一套 schema / ARCS / 图模型 / 工具信封容纳两种 PE）
 *
 * PE 两类，kind 可省略，靠字段推断（peKind）：
 *   - table：数据库形态（physical_table_id + 属性列 db.table.col / Mongo field）
 *   - state：非数据库形态（resource + 观测字段路径，如 status.replicas）
 *
 * ARCS 不变量：
 *   - A.cardinality 一律从 LE 视角写（1:1 身份/属性面；1:N 明细/事件面），不存在 N:1
 *   - R = 行空间定义（null = 行对行；unwind = 多槽位展开）
 *   - C 的键统一为 {LE}.{public 属性名}；C 的值：table = 物理列；state = 观测字段路径
 *
 * 属性写法兼容：C 优先、attributes 兜底（peAttrs）；名字解析 biz_name → name → column 尾段 →
 * field 尾段；值解析 column → field → name。observed 为 question-blind 列画像。
 */
import type { DlrArcA, DlrYamlPas } from "./types.js";

export interface V2Attribute {
  /** 物理列全限定名 db.table.col（table PE，SQL 库） */
  column?: string;
  /** Mongo 字段名（本地字段）/ 观测字段路径（state PE） */
  field?: string;
  /** 属性名 / 派生虚拟属性名 / state 观测字段路径 */
  name?: string;
  /** 属性落点（PA binding）：column | field | observation | derived；缺省由 column/field/name 推出 */
  binding?: { kind: "column" | "field" | "observation" | "derived"; ref?: string };
  biz_name?: string;
  description?: string;
  public?: boolean;
  derived?: boolean;
  /** question-blind 列画像（type / nulls / distinct …）；仅作参考，不参与检索文本 */
  observed?: Record<string, unknown>;
}

export interface V2PhysicalEntity {
  physical_entity_id: string;
  /** 可省略；有 physical_table_id → table，有 resource → state */
  kind?: "table" | "state" | string;
  /** table PE：物理表/集合标识 db.table */
  physical_table_id?: string;
  physical_table_name?: string;
  /** state PE：观测面 resource（deployments / pods / logs …） */
  resource?: string;
  /** 该面的锚定读法模板（覆盖 S 里的 read: 模板；占位符 <svc>/<node>/<ns>） */
  read?: string;
  slot?: unknown;
  A?: DlrArcA;
  R?: unknown;
  S?: string;
  /** 首选属性写法 */
  C?: V2Attribute[];
  /** 兜底属性写法（state 旧稿常用 {name, description, public}） */
  attributes?: V2Attribute[];
}

export interface V2Capability {
  name: string;
  kind?: string;
  anchor?: { param?: string | null; role?: string };
  guard?: string;
  source?: string;
}

export interface V2ConsensusRef {
  namespace?: string;
  scope?: string;
  [k: string]: unknown;
}

export interface V2Lifecycle {
  states?: string[];
  transitions?: { from?: string; to?: string; by?: string }[];
}

export interface V2LogicalEntity {
  logical_entity_id: string;
  biz_name?: string;
  description?: string;
  capabilities?: V2Capability[];
  consensus_refs?: V2ConsensusRef[];
  lifecycle?: V2Lifecycle;
  physical_entities?: V2PhysicalEntity[];
}

export interface V2ScenarioYaml {
  /** `dlr-v2` = 统一模板；`dlr-state` = 其 state profile 读别名（过渡兼容，永久可读） */
  mapping_type: "dlr-v2" | "dlr-state";
  version?: string;
  scenario_name?: string;
  description?: string;
  source?: Record<string, unknown>;
  databases?: Record<string, string>;
  logical_entities?: V2LogicalEntity[];
  pas_relations?: DlrYamlPas[];
}

// ── 属性 / PE 统一解析 ──────────────────────────────────────────────────────

export type V2PeKind = "table" | "state";

/** C 优先、attributes 兜底 */
export function peAttrs(pe: V2PhysicalEntity): V2Attribute[] {
  return pe.C ?? pe.attributes ?? [];
}

/** kind 推断：有 physical_table_id → table；有 resource → state */
export function peKind(pe: V2PhysicalEntity): V2PeKind {
  if (pe.physical_table_id) return "table";
  if (pe.resource) return "state";
  return pe.kind === "state" ? "state" : "table";
}

/** 统一读法用的数据面标识：table 的 db.table / state 的 resource */
export function peTableId(pe: V2PhysicalEntity): string {
  return pe.physical_table_id ?? pe.resource ?? "";
}

export function peDisplayName(pe: V2PhysicalEntity): string {
  return (
    pe.physical_table_name ||
    pe.resource ||
    pe.physical_entity_id.split(".").pop() ||
    pe.physical_entity_id
  );
}

/** 属性名：biz_name → name → column 尾段 → field 尾段 */
export function v2AttrName(a: V2Attribute): string {
  if (a.biz_name) return a.biz_name;
  if (a.name) return a.name;
  if (a.column) return a.column.split(".").pop() ?? a.column;
  if (a.field) return a.field.split(".").pop() ?? a.field;
  return "";
}

/** 属性值解析（column → field → name）：非派生属性的物理列/字段路径 */
export function v2AttrRef(a: V2Attribute): string {
  return a.column ?? a.field ?? a.name ?? "";
}

export function v2AttrIsDerived(a: V2Attribute): boolean {
  return a.derived === true || (!a.column && !a.field && !a.name);
}

/**
 * C_column / PeAnchor 的 value：
 *   - table：column 全名；field 合成为 db.table.field（Mongo）；否则 name
 *   - state：field / name 观测字段路径（不合成表前缀）
 * 派生虚拟属性返回 null（不是可查询的物理列）
 */
export function v2AttrFullColumn(pe: V2PhysicalEntity, a: V2Attribute): string | null {
  if (a.column) return a.column; // derived 列若给了 column（如 unwind 合成列名），照 v1 口径保留映射
  if (a.derived === true) return null;
  if (a.field) {
    if (peKind(pe) === "table" && pe.physical_table_id) return `${pe.physical_table_id}.${a.field}`;
    return a.field;
  }
  if (a.name) return a.name;
  return null;
}

export function v2AttrDataType(a: V2Attribute): string | null {
  const t = a.observed && typeof a.observed === "object" ? (a.observed as Record<string, unknown>).type : undefined;
  return typeof t === "string" && t ? t : null;
}

// ── PA 落点（binding）：属性必有可回溯来源（column / field / observation / derived） ──────────
// 不再是"必须锚到物理列"：state 观测面字段（observation）与派生虚拟属性（derived）可以没有物理列。
export type V2AttrBindingKind = "column" | "field" | "observation" | "derived";
export interface V2AttrBinding {
  kind: V2AttrBindingKind;
  ref?: string;
}

export function v2AttrBinding(pe: V2PhysicalEntity, a: V2Attribute): V2AttrBinding {
  if (a.binding && a.binding.kind) {
    return a.binding.ref !== undefined ? { kind: a.binding.kind, ref: a.binding.ref } : { kind: a.binding.kind };
  }
  if (a.derived === true) {
    const ref = a.column ?? a.field ?? a.name;
    return ref ? { kind: "derived", ref } : { kind: "derived" };
  }
  if (a.column) return { kind: "column", ref: a.column };
  if (a.field) return { kind: peKind(pe) === "state" ? "observation" : "field", ref: a.field };
  if (a.name) return { kind: peKind(pe) === "state" ? "observation" : "field", ref: a.name };
  return { kind: "derived" };
}
