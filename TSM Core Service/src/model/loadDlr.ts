/**
 * DLR YAML → 向量行（与历史 Python 构建器逐字对齐）
 *
 * 对齐来源：
 *   - mapping/dlr.py            YAML → 模型（public 属性投影到 LE 面、PE name/description 口径）
 *   - service/build_service.py  _build_dlr_vector（写库顺序、db 归属：LE/PAS 用 preset 库名）
 *   - db/vector_db.py           insert_* 的文本公式与 metadata 字段
 *
 * 另含 `dlr-v2`（统一建模模板）分派：一数据集一份 YAML、多逻辑库/多 DBMS、同一 schema
 * 容纳 table / state 两类 PE（见 ./typesV2.ts）；向量行的 `db` = dataset（YAML 文件名）作用域。
 */
import * as fs from "node:fs";
import { parse } from "yaml";
import type { DlrScenarioYaml, VectorRow } from "./types.js";
import type { V2PhysicalEntity, V2ScenarioYaml } from "./typesV2.js";
import {
  peAttrs,
  peDisplayName,
  peKind,
  peTableId,
  v2AttrName,
  v2AttrRef,
} from "./typesV2.js";
import { isUnifiedMappingType } from "./scenarioKind.js";

const LOGICAL_PREFIX = "LOGICAL.";

/** "debit_card_specializing.yearmonth" → "debit_card_specializing" */
export function dbFromTableId(tableId: string): string {
  const i = tableId.indexOf(".");
  return i === -1 ? tableId : tableId.slice(0, i);
}

/** LOGICAL.School → School（对齐 Python _extract_le_names_from_id 的展示口径） */
function leName(id: string): string {
  return id.startsWith(LOGICAL_PREFIX) ? id.slice(LOGICAL_PREFIX.length) : id;
}

export function loadDlrScenario(path: string): DlrScenarioYaml | V2ScenarioYaml {
  return parse(fs.readFileSync(path, "utf8")) as DlrScenarioYaml | V2ScenarioYaml;
}

function v2PeName(pe: V2PhysicalEntity): string {
  return peDisplayName(pe);
}

/**
 * 统一模板的作用域（向量行 `db` / 状态过滤键）：显式 `source.system` 优先，其次 dataset（YAML 文件名）。
 *  · DAB / COB：source.system == 文件名（不变）
 *  · Biz：typed_services.yaml 的 source.system = operations_desk（与该场景业务命名空间一致，保持不变）
 *  · bird v1→v2：无 source.system → 文件名（= 库名）
 */
export function v2Scope(s: V2ScenarioYaml, dataset: string): string {
  const sys = (s.source as Record<string, unknown> | undefined)?.system;
  const sysStr = typeof sys === "string" ? sys.trim() : "";
  return sysStr || dataset || s.scenario_name || "";
}

const lastSeg = (id: string): string => id.split(".").pop() ?? id;

/** 统一模板（dlr-v2；含 dlr-state 别名）：全部向量行
 *  LE（logical_entity）+ PE（entity）+ PE 属性（attribute）+ PAS（pas_relation）。
 *  **公开语义统一为显式 `public: true`**（未标 = 非公开，不进 LE 面/召回文本）。
 *
 *  文本公式：table PE（及混合场景）用 v2 统一公式；**state PE 保留 state 旧口径**
 *  （<LE 名> <kind> <resource> <S> <attrs>；LE 不含 capabilities.guard；PAS 短名）——
 *  实测 v2 原式（含 capabilities.guard 长文本）使 Biz LE top5 重合 0.65、旧 top1 掉出 11/50、
 *  COB PE/PAS 重合 ~0.5；按计划「state 侧口径若影响召回则保留兼容」。 */
export function toDlrV2VectorRows(s: V2ScenarioYaml, dataset: string): VectorRow[] {
  const rows: VectorRow[] = [];
  const scope = v2Scope(s, dataset);
  const isState = (pe: V2PhysicalEntity) => peKind(pe) === "state";

  // ── 1) LE：public 属性面（C 优先 / attributes 兜底，按 {le_id}.{name} 去重）+ 语义锚
  for (const le of s.logical_entities ?? []) {
    const seen = new Map<string, { name: string; description: string }>();
    for (const pe of le.physical_entities ?? []) {
      for (const a of peAttrs(pe)) {
        if (a.public !== true) continue;
        const name = v2AttrName(a);
        if (!name) continue;
        const key = `${le.logical_entity_id}.${name}`;
        if (!seen.has(key)) seen.set(key, { name, description: a.description ?? "" });
      }
    }
    const name = le.biz_name ?? "";
    const desc = le.description ?? "";
    const lifecycleText = (le.lifecycle?.states ?? []).join(" ");
    const allState = (le.physical_entities ?? []).length > 0 && (le.physical_entities ?? []).every(isState);
    let text: string;
    if (allState) {
      const pubText = [...seen.values()].map((a) => `${a.name} ${a.description}`).join(" ");
      text = `${name} ${desc} ${lifecycleText} ${pubText}`.replace(/\s+/g, " ").trim();
    } else {
      const pubText = [...seen.values()]
        .filter((a) => a.description)
        .map((a) => `${a.name} ${a.description}`)
        .join(" ");
      const capText = (le.capabilities ?? [])
        .map((c) => `${c.name ?? ""} ${c.guard ?? ""}`.trim())
        .filter(Boolean)
        .join(" ");
      text = `${name} ${desc} ${pubText} ${capText} ${lifecycleText}`.replace(/\s+/g, " ").trim();
    }
    rows.push({
      id: le.logical_entity_id,
      name,
      type: "logical_entity",
      description: desc,
      db: scope,
      text,
    });
  }

  // ── 2) PE + 3) PE 属性（id 以 PE 为前缀，避免跨 dataset 的同名列碰撞）
  // table PE 文本：<LE 名> <PE 展示名> <kind> <table> <S>；state PE 文本保留旧口径（含全部属性文本）。
  // 全部属性（public/private）各自一行 `attribute`（state PE 也进统一索引）。
  for (const le of s.logical_entities ?? []) {
    for (const pe of le.physical_entities ?? []) {
      const peDesc = pe.S ?? "";
      if (isState(pe)) {
        const kind = lastSeg(pe.physical_entity_id);
        const res = pe.resource ?? "";
        const attrsText = peAttrs(pe)
          .map((a) => `${a.biz_name ?? a.name ?? ""} ${a.description ?? ""}`)
          .join(" ");
        rows.push({
          id: pe.physical_entity_id,
          name: `${le.biz_name ?? ""} ${kind}`.trim(),
          type: "entity",
          description: `${res} | ${peDesc}`,
          db: scope,
          text: `${le.biz_name ?? ""} ${kind} ${res} ${peDesc} ${attrsText}`.replace(/\s+/g, " ").trim(),
        });
      } else {
        const peName = v2PeName(pe);
        rows.push({
          id: pe.physical_entity_id,
          name: peName,
          type: "entity",
          description: peDesc,
          db: scope,
          text: `${le.biz_name ?? ""} ${peName} ${peKind(pe)} ${peTableId(pe)} ${peDesc}`.replace(/\s+/g, " ").trim(),
        });
      }
      for (const a of peAttrs(pe)) {
        const ref = v2AttrRef(a);
        if (!ref) continue;
        const name = v2AttrName(a);
        const desc = a.description ?? "";
        rows.push({
          id: `${pe.physical_entity_id}#${ref}`,
          name,
          type: "attribute",
          description: desc,
          db: scope,
          text: `${name} ${desc}`.replace(/\s+/g, " ").trim(),
        });
      }
    }
  }

  // ── 4) PAS
  const fileHasState = (s.logical_entities ?? []).some((le) => (le.physical_entities ?? []).some(isState));
  for (const pas of s.pas_relations ?? []) {
    const [fromRaw, toRaw] = pas.relation_id.split("_TO_");
    const p = pas.P ?? {};
    const fwd = typeof p.forward === "object" ? p.forward : undefined;
    const rev = typeof p.reverse === "object" ? p.reverse : undefined;
    if (fileHasState) {
      // state 旧口径：短名（lastSeg）+ 中文结构句（不含 S）
      const from = lastSeg(fromRaw ?? "");
      const to = lastSeg(toRaw ?? "");
      rows.push({
        id: pas.relation_id,
        name: pas.relation_name ?? "relation",
        type: "pas_relation",
        description: pas.S ?? "",
        db: scope,
        text: `${from} ${fwd?.verb ?? "relates"} ${to}；${to} ${rev?.verb ?? "relates"} ${from}；${from} 和 ${to} 经 ${pas.A ?? ""} 关联（${fwd?.cardinality ?? ""} / ${rev?.cardinality ?? ""}）`
          .replace(/\s+/g, " ")
          .trim(),
        from_le_id: fromRaw,
        to_le_id: toRaw,
        A_attribute: pas.A ?? "",
      });
      continue;
    }
    const from = leName(fromRaw ?? "");
    const to = leName(toRaw ?? "");
    const parts: string[] = [];
    if (fwd) parts.push(`1个${from}${fwd.verb ?? ""}${fwd.cardinality ?? ""}个${to}`);
    if (rev) parts.push(`1个${to}${rev.verb ?? ""}${rev.cardinality ?? ""}个${from}`);
    parts.push(`${from}和${to}通过${pas.A ?? ""}关联`);
    if (pas.S) parts.push(pas.S);
    const text = parts.join("；");
    rows.push({
      id: pas.relation_id,
      name: pas.relation_name ?? "",
      type: "pas_relation",
      description: text,
      db: scope,
      text,
      from_le_id: fromRaw,
      to_le_id: toRaw,
      A_attribute: pas.A ?? "",
    });
  }

  return rows;
}

/** 全部向量行（统一模板 v2 分派；v1 `dlr` 原样）；datasetName 仅 v2 使用 */
export function toVectorRows(s: DlrScenarioYaml | V2ScenarioYaml, datasetName = ""): VectorRow[] {
  if (isUnifiedMappingType((s as { mapping_type?: string }).mapping_type)) {
    return toDlrV2VectorRows(s as V2ScenarioYaml, datasetName);
  }
  s = s as DlrScenarioYaml;
  const dbNames = Object.keys(s.databases ?? {});
  const presetDb = dbNames[0] ?? "";
  const rows: VectorRow[] = [];

  // ── 1) LE：public 属性面 = 各 PE 中 public:true 的属性，按 {le_id}.{biz_name} 去重（先出现者胜）
  for (const le of s.logical_entities ?? []) {
    const seen = new Map<string, { name: string; description: string }>();
    for (const pe of le.physical_entities ?? []) {
      for (const a of pe.attributes ?? []) {
        if (!a.public) continue;
        const name = a.biz_name || a.column;
        const key = `${le.logical_entity_id}.${name}`;
        if (!seen.has(key)) seen.set(key, { name, description: a.description ?? "" });
      }
    }
    const publicAttrsText = [...seen.values()]
      .filter((a) => a.description) // 对齐 Python：仅 description 非空的进入文本
      .map((a) => `${a.name} ${a.description}`)
      .join(" ");

    const name = le.biz_name ?? "";
    const desc = le.description ?? "";
    rows.push({
      id: le.logical_entity_id,
      name,
      type: "logical_entity",
      description: desc,
      db: presetDb,
      text: `${name} ${desc} ${publicAttrsText}`, // vector_db.insert_logical_entity
    });
  }

  // ── 2) PE + 3) PE 属性（全部属性都进库；db 取 physical_table_id 前缀）
  for (const le of s.logical_entities ?? []) {
    for (const pe of le.physical_entities ?? []) {
      const peDb = dbFromTableId(pe.physical_table_id);
      const peName = pe.physical_table_name || pe.physical_entity_id; // mapping/dlr.py:129
      const peDesc = pe.S ?? ""; // PE description = ARCS.S
      rows.push({
        id: pe.physical_entity_id,
        name: peName,
        type: "entity",
        description: peDesc,
        db: peDb,
        text: `${peName} ${peDesc}`,
      });
      for (const a of pe.attributes ?? []) {
        const name = a.biz_name || a.column;
        const desc = a.description ?? "";
        rows.push({
          id: a.column,
          name,
          type: "attribute",
          description: desc,
          db: peDb,
          text: `${name} ${desc}`,
        });
      }
    }
  }

  // ── 4) PAS：文本 = compile_vector_text()（semantic_models.py:136）
  for (const pas of s.pas_relations ?? []) {
    const [fromRaw, toRaw] = pas.relation_id.split("_TO_");
    const from = leName(fromRaw ?? "");
    const to = leName(toRaw ?? "");
    const p = pas.P ?? {};
    const fwd = typeof p.forward === "object" ? p.forward : undefined;
    const rev = typeof p.reverse === "object" ? p.reverse : undefined;
    const parts: string[] = [];
    if (fwd) parts.push(`1个${from}${fwd.verb ?? ""}${fwd.cardinality ?? ""}个${to}`);
    if (rev) parts.push(`1个${to}${rev.verb ?? ""}${rev.cardinality ?? ""}个${from}`);
    parts.push(`${from}和${to}通过${pas.A ?? ""}关联`);
    if (pas.S) parts.push(pas.S);
    const text = parts.join("；");
    rows.push({
      id: pas.relation_id,
      name: pas.relation_name ?? "",
      type: "pas_relation",
      description: text, // Python 侧把 vector_text 存进 description
      db: presetDb,
      text,
      from_le_id: fromRaw,
      to_le_id: toRaw,
      A_attribute: pas.A ?? "",
    });
  }

  return rows;
}
