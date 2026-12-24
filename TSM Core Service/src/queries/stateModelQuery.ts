/**
 * state profile 模型检索（统一模板 dlr-v2 的 state PE；服务路径）：问题 / 对象名 → 模型切片
 *
 * 返回三组，组内按 score 降序：
 *   - objects：命中的 LE（对象）+ 公开面（public_attributes，LA）+ 其观测面一览（含锚定 read 模板）
 *   - surfaces：命中的观测面（PE，如 "<服务> pods / deployment / logs"）；attributes = 面字段（PA，带 public 标志）
 *   - relations：命中的 PAS 调用边
 *
 * 口径同 dlr_semantic_query（semanticQuery.ts）：全量召回 → 各组阈值优先 + 补满（每组至多 topK）。
 * 领路说明：本形态题面是症状、且措辞跨链重载——**症状 → 走链顺序的映射在 L3**（dlr_search_sop）；
 * L2 只提供读法与 L1 冲突裁决；本工具供"走动中出现的对象/面名"与结构确认
 * （L1 按对象名供给；症状裸问可能低分，属预期）。
 * 召回走 LanceDB `entities` 表（统一模板构建：LE / PE / attribute / pas_relation 四类行）；
 * 明细每次从场景 YAML 回填——源即真相，改源 rebuild 生效。read 模板数据优先（PE `read` 字段 → S 里 `read:` 模板）。
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { parse } from "yaml";
import type { LanceHit, LanceStore } from "../store/lance.js";
import type { V2Capability, V2Lifecycle, V2PhysicalEntity, V2ScenarioYaml } from "../model/typesV2.js";
import { peAttrs, peKind } from "../model/typesV2.js";
import { isUnifiedMappingType } from "../model/scenarioKind.js";
import { YAML_DIR } from "../config.js";

export interface StateModelSliceResult {
  success: boolean;
  confidence: number;
  data: {
    objects: {
      id: string;
      name: string;
      description: string;
      /** 业务对象生命周期（schema 级：状态名 + 迁移，不含实例状态） */
      lifecycle: V2Lifecycle;
      /** 挂载在该对象上的 API：name / read|write / anchor / guard / source */
      capabilities: V2Capability[];
      /** LE 公开面（LA）：下属面里 public: true 属性的去重投影（与 get_le_attrs 同口径） */
      public_attributes: { name: string; description: string }[];
      score: number;
      surfaces: { id: string; kind: string; s: string; read: string }[];
    }[];
    surfaces: {
      id: string;
      name: string;
      owner: string;
      owner_name: string;
      resource: string;
      s: string;
      read: string;
      cardinality: string;
      /** PE 面全部字段（PA；public 标明是否升入 LE 公开面） */
      attributes: { name: string; description: string; public: boolean }[];
      score: number;
    }[];
    relations: {
      id: string;
      name: string;
      from: string;
      to: string;
      from_name: string;
      to_name: string;
      verb: string;
      reverse_verb: string;
      a_attribute: string;
      s: string;
      score: number;
    }[];
  };
}

const lastSeg = (id: string): string => id.split(".").pop() ?? id;

/**
 * 锚定名字归一：载体/观测 LE（`<svc>-deploy` / `<svc>-obs`）的取数锚 = **基础服务名**
 * ——app 标签 / service_name 仍是 `<svc>`，不是 LE 名本身（v3 拆分后修补：读法模板曾带着后缀）。
 */
const anchorName = (leName: string): string => leName.replace(/-(?:deploy|obs)$/, "");

/**
 * 锚定读法（剪枝谓词）：面（PE）按锚取数的调用模板——ARCS 锚 = 取数时的 WHERE 键。
 * 来源（数据优先，不再按 PE id 尾段硬编码 K8s 工具表）：
 *   1) PE 显式 `read` 字段（统一模板扩展位；占位符 `<svc>`/`<node>`/`<ns>` 代入）
 *   2) PE `S` 末尾的 `read: …` 模板（COB 数据内已写，如 `read: GetResources(pods, label_selector=app=<svc>) …`）
 *   3) resource 级兜底：namespace 级资源 → `GetResources(<resource>, namespace=<ns>)`
 *   4) 都没有 → ""（如 Biz：S 本身即业务工具读法，不含 read: 标记）
 */
function readTemplate(pe: V2PhysicalEntity, ownerName: string, nsValue: string): string {
  const anchor = anchorName(ownerName);
  const subst = (t: string) => t.replace(/<svc>/g, anchor).replace(/<node>/g, anchor).replace(/<ns>/g, nsValue).trim();
  if (typeof pe.read === "string" && pe.read.trim()) return subst(pe.read);
  const s = (pe.S ?? "").replace(/\s+/g, " ").trim();
  const m = s.match(/read:\s*(.+)$/i);
  if (m) return subst(m[1]);
  const res = String(pe.resource ?? "").trim();
  if (res === "configmaps + secrets + pvc/pv") {
    return `GetResources(configmaps|secrets|persistentvolumeclaims, namespace=${nsValue})`;
  }
  if (/^(serviceaccounts|rolebindings|resourcequotas?|networkpolicies)$/.test(res)) {
    return `GetResources(${res}, namespace=${nsValue})`;
  }
  return "";
}

interface Index {
  les: Map<
    string,
    {
      name: string;
      description: string;
      ns: string;
      lifecycle: V2Lifecycle;
      capabilities: V2Capability[];
      public_attributes: { name: string; description: string }[];
    }
  >;
  pes: Map<
    string,
    { id: string; leId: string; kind: string; resource: string; s: string; read: string; cardinality: string; attributes: { name: string; description: string; public: boolean }[] }
  >;
  pas: Map<string, { id: string; name: string; from: string; to: string; verb: string; reverse: string; a: string; s: string }>;
  surfacesByLe: Map<string, { id: string; kind: string; s: string; read: string }[]>;
}

/** 场景 YAML（统一模板：`dlr-v2` 或别名 `dlr-state`）→ state PE 明细索引；每次调用重建（百行级，开销可忽略） */
function loadIndex(): Index {
  const idx: Index = { les: new Map(), pes: new Map(), pas: new Map(), surfacesByLe: new Map() };
  for (const f of fs.readdirSync(YAML_DIR).filter((f) => f.endsWith(".yaml"))) {
    const sc = parse(fs.readFileSync(path.join(YAML_DIR, f), "utf8")) as V2ScenarioYaml;
    if (!isUnifiedMappingType(sc.mapping_type) || !(sc.logical_entities ?? []).length) continue;
    const sysName = String((sc.source as Record<string, unknown> | undefined)?.system ?? "");
    const nsValue = sysName === "trainticket" ? "train-ticket" : sysName || "default";
    for (const le of sc.logical_entities ?? []) {
      const statePes = (le.physical_entities ?? []).filter((pe) => peKind(pe) === "state");
      if (!statePes.length) continue;
      const leName = le.biz_name ?? "";
      // LE 公开面（LA）：public: true 属性按属性名去重
      const pub = new Map<string, { name: string; description: string }>();
      for (const pe of statePes) {
        for (const a of peAttrs(pe)) {
          const name = a.biz_name ?? a.name ?? "";
          if (a.public === true && name && !pub.has(name)) pub.set(name, { name, description: a.description ?? "" });
        }
      }
      idx.les.set(le.logical_entity_id, {
        name: leName,
        description: le.description ?? "",
        ns: nsValue,
        lifecycle: le.lifecycle ?? {},
        capabilities: le.capabilities ?? [],
        public_attributes: [...pub.values()],
      });
      for (const pe of statePes) {
        const kind = lastSeg(pe.physical_entity_id);
        const read = readTemplate(pe, leName, nsValue);
        idx.pes.set(pe.physical_entity_id, {
          id: pe.physical_entity_id,
          leId: le.logical_entity_id,
          kind,
          resource: pe.resource ?? "",
          s: pe.S ?? "",
          read,
          cardinality: pe.A?.cardinality ?? "",
          attributes: peAttrs(pe).map((a) => ({
            name: a.biz_name ?? a.name ?? "",
            description: a.description ?? "",
            public: a.public === true,
          })),
        });
        const list = idx.surfacesByLe.get(le.logical_entity_id) ?? [];
        list.push({ id: pe.physical_entity_id, kind, s: pe.S ?? "", read });
        idx.surfacesByLe.set(le.logical_entity_id, list);
      }
    }
    for (const r of sc.pas_relations ?? []) {
      const parts = r.relation_id.split("_TO_");
      if (parts.length !== 2) continue;
      const P = (r.P ?? {}) as { forward?: { verb?: string }; reverse?: { verb?: string } };
      idx.pas.set(r.relation_id, {
        id: r.relation_id,
        name: r.relation_name ?? "",
        from: parts[0],
        to: parts[1],
        verb: P.forward?.verb ?? "",
        reverse: P.reverse?.verb ?? "",
        a: typeof r.A === "string" ? r.A : "",
        s: r.S ?? "",
      });
    }
  }
  return idx;
}

/** 阈值优先 + 补满（同 semanticQuery 口径） */
function pick(hits: LanceHit[], topK: number, threshold: number): LanceHit[] {
  const above = hits.filter((h) => h.score >= threshold);
  const rest = hits.filter((h) => h.score < threshold);
  return (above.length >= topK ? above : above.concat(rest)).slice(0, topK);
}

const round4 = (n: number) => Math.round(n * 10000) / 10000;

/** L1 作用域归一：题面 namespace（boutique / train-ticket）→ entities.db（boutique / trainticket）。 */
export function normalizeSystem(s?: string): string | undefined {
  const v = (s ?? "").trim().toLowerCase();
  if (!v) return undefined;
  if (v === "train-ticket" || v === "trainticket") return "trainticket";
  if (v === "online-boutique" || v === "onlineboutique" || v === "boutique") return "boutique";
  return v;
}

export async function stateModelQuery(
  store: LanceStore,
  question: string,
  opts: { topK?: number; threshold?: number; system?: string } = {},
): Promise<StateModelSliceResult> {
  const topK = opts.topK ?? 5;
  const threshold = opts.threshold ?? 0.5;
  const system = normalizeSystem(opts.system);

  const hits = (await store.search("entities", question, { db: system })).sort((a, b) => b.score - a.score);
  const idx = loadIndex();

  const objHits = pick(hits.filter((h) => h.type === "logical_entity"), topK, threshold);
  const surHits = pick(hits.filter((h) => h.type === "entity"), topK, threshold);
  const relHits = pick(hits.filter((h) => h.type === "pas_relation"), topK, threshold);

  const data: StateModelSliceResult["data"] = {
    objects: objHits.map((h) => {
      const r = idx.les.get(h.id ?? "");
      const ownerName = r?.name ?? h.name ?? "";
      return {
        id: h.id ?? "",
        name: ownerName,
        description: r?.description ?? h.description ?? "",
        lifecycle: r?.lifecycle ?? {},
        capabilities: r?.capabilities ?? [],
        public_attributes: r?.public_attributes ?? [],
        score: round4(h.score),
        surfaces: (idx.surfacesByLe.get(h.id ?? "") ?? []).map((s) => ({ ...s })),
      };
    }),
    surfaces: surHits.map((h) => {
      const r = idx.pes.get(h.id ?? "");
      const ownerName = idx.les.get(r?.leId ?? "")?.name ?? "";
      return {
        id: h.id ?? "",
        name: r ? `${ownerName} ${r.kind}` : (h.name ?? ""),
        owner: r?.leId ?? "",
        owner_name: ownerName,
        resource: r?.resource ?? "",
        s: r?.s ?? "",
        read: r?.read ?? "",
        cardinality: r?.cardinality ?? "",
        attributes: r?.attributes ?? [],
        score: round4(h.score),
      };
    }),
    relations: relHits.map((h) => {
      const r = idx.pas.get(h.id ?? "");
      return {
        id: h.id ?? "",
        name: r?.name ?? h.name ?? "",
        from: r?.from ?? "",
        to: r?.to ?? "",
        from_name: idx.les.get(r?.from ?? "")?.name ?? lastSeg(r?.from ?? ""),
        to_name: idx.les.get(r?.to ?? "")?.name ?? lastSeg(r?.to ?? ""),
        verb: r?.verb ?? "",
        reverse_verb: r?.reverse ?? "",
        a_attribute: r?.a ?? "",
        s: r?.s ?? "",
        score: round4(h.score),
      };
    }),
  };

  const selected = [...objHits, ...surHits, ...relHits];
  const confidence = selected.length ? round4(Math.max(...selected.map((h) => h.score))) : 0;
  return { success: true, confidence, data };
}
