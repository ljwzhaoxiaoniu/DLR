/**
 * L3 业务逻辑级 SOP 检索 —— MCP 工具 `dlr_search_sop`
 *
 * 交付口径（2026-09-28 定）：SOP 从"skills/sop 整文件逐轮载入"改为**按题检索索引**——
 *   1) **精确命中**：题面归一化后与某节标题逐字相同 → `match:"exact"`，直接按该节口径执行
 *      （节标题就是题面原文，逐字相同即"复述本题"，零误配）；
 *   2) 否则给近邻候选（带相似度）：**只有标题逐字复述本题时才可采用**——沿用原纪律，
 *      "A section covers ONLY the question it restates"；
 *   3) 都没有 → 空结果：本题无 L3 口径，按 L1 描述 + L2 共识自解。
 *
 * 判定字段不进 agent 返回面：`Expected` 只在判定侧（`dev/results.ts` 直接解析 sop.md）；
 * 构建期已从索引 `text` 剥离 Expected，本工具只返回节正文/类型（兼容旧索引时再兜底剥离）。
 *
 * 两臂（TSM_SOP_TIER，默认 tuned；场景清单声明 sopBase 时生效）：
 *   - tuned：跑 per-question 索引（`sop` 表，exact/similar/none），并在响应里始终附
 *            `base` 字段（整本 `sop_base` 规则书；exact 节与 base 冲突时 exact 优先）；
 *   - base ：不查题级节，直接返回整本 `sop_base` 作为 `match:"base"` + `base` 字段。
 */
import type { LanceStore } from "../store/lance.js";
import { normalizeSystem } from "./stateModelQuery.js";

export interface SopHit {
  id: string;
  db: string;
  system: string;
  question: string; // 节标题（= 题面原文）
  type: string;
  section: string; // 节正文（不含判定侧 Expected）
  score: number; // 1 = 精确命中
}

export type SopMatch = "exact" | "similar" | "none" | "base";

export type SopMode = "disabled" | "base" | "tuned";

/** 当前进程生效的 L3 模式（唯一判定点；/status、启动器、run_one 都以它为准） */
export function sopMode(): SopMode {
  if (process.env.TSM_DISABLE_SOP === "1") return "disabled";
  return (process.env.TSM_SOP_TIER ?? "tuned").trim().toLowerCase() === "base" ? "base" : "tuned";
}

/** 题面归一化（精确命中的判据）：小写、去首尾空白与包裹引号、弯引号/撇号归一直引号、折叠空白、去尾问号/句号/感叹号。
 *  数据集同一措辞存在带/不带尾句点两种写法，尾标点不承载语义；用户模拟器的撇号可能是 ’ 也可能是 '。 */
function norm(s: string): string {
  return s
    .trim()
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .replace(/[.?!。！？]+$/, "")
    .toLowerCase();
}

/** 每次现读（表仅几十行、每题一次调用）——不进程内缓存，保证「改 SOP 源 → build → 即生效」 */
async function loadSections(store: LanceStore, system?: string) {
  let rows: Awaited<ReturnType<LanceStore["listRows"]>> = [];
  try {
    rows = await store.listRows("sop", true);
  } catch {
    return { hasSystem: false, sections: [] as { title: string; norm: string; row: Record<string, unknown> }[] };
  }
  const hasSystem = rows.some((r) => Object.prototype.hasOwnProperty.call(r, "system"));
  const sys = (system ?? "").trim();
  const filtered =
    sys && hasSystem
      ? rows.filter((r) => {
          const s = String(r.system ?? "");
          return s === sys || s === "shared" || s === "";
        })
      : rows;
  return {
    hasSystem,
    sections: filtered.map((r) => ({
      title: String(r.title ?? ""),
      norm: norm(String(r.title ?? "")),
      row: r as Record<string, unknown>,
    })),
  };
}

/** 整本 base 规则书（sop_base 表单行全文）；表缺失/为空返回 ""（老场景无 sopBase 时静默） */
async function loadBaseRulebook(store: LanceStore): Promise<string> {
  try {
    const rows = await store.listRows("sop_base", true);
    const row = rows.find((r) => String(r.id ?? "") === "base") ?? rows[0];
    return String(row?.text ?? "").trim();
  } catch {
    return "";
  }
}

export interface SopResult {
  success: boolean;
  match: SopMatch;
  system: string;
  count: number;
  results: SopHit[];
  /** base 规则书全文（tuned：随任何响应附带；base：即 match=base 的正文） */
  base?: string;
  note?: string;
}

export async function searchSop(
  store: LanceStore,
  question: string,
  topK = 2,
  threshold = 0.7,
  system?: string,
): Promise<SopResult> {
  const sys = normalizeSystem(system) ?? "";
  const mode = sopMode();
  const base = await loadBaseRulebook(store);
  const withBase = (r: SopResult): SopResult => (base ? { ...r, base } : r);

  // TSM_DISABLE_SOP=1：关闭题级 L3 检索（只保留 base 规则书字段；match=none）
  if (mode === "disabled") {
    return withBase({
      success: true,
      match: "none",
      system: sys,
      count: 0,
      results: [],
      note: "Per-question L3 retrieval is disabled (TSM_DISABLE_SOP=1): no exact/similar section; apply the attached `base` rulebook classes that match the question.",
    });
  }

  // ── base 臂（untuned）：整本规则书，不查题级节
  if (mode === "base") {
    return withBase({
      success: true,
      match: "base",
      system: sys,
      count: base ? 1 : 0,
      results: [],
      note: "Base arm (untuned): no per-question section is consulted; apply the class-level rulebook in `base` that matches this question, ignore the rest.",
    });
  }

  // 旧索引的 text 第 2 行（meta）可能仍带 `; Expected: …`——返回前剥掉（新索引构建期已不写）
  const scrubExpected = (text: string): string => {
    const lines = text.split("\n");
    if (lines.length < 2 || !lines[1].includes("Expected:")) return text;
    const segs = lines[1].split("; ").filter((s) => !/^Expected:/.test(s));
    lines[1] = segs.join("; ");
    return lines.join("\n");
  };
  const toHit = (r: Record<string, unknown>, score: number): SopHit => ({
    id: String(r.id ?? ""),
    db: String(r.db ?? ""),
    system: String(r.system ?? ""),
    question: String(r.title ?? ""),
    type: String(r.type ?? ""),
    section: scrubExpected(String(r.text ?? "")),
    score: Math.round(score * 10000) / 10000,
  });

  // 1) 精确命中（零误配；有系统作用域时只看本节 + shared 行）
  const { hasSystem, sections } = await loadSections(store, sys);
  if (sections.length === 0) {
    return withBase({
      success: true,
      match: "none",
      system: sys,
      count: 0,
      results: [],
      note: "No per-question L3 index in this store: solve from L1 and L2, applying the attached `base` rulebook classes that match the question.",
    });
  }
  const nq = norm(question);
  let exact = sections.find((s) => s.norm === nq);
  if (!exact) {
    // 容忍「只传题干首段 / 传了题面附带 policy 段」的截断或追加：要求带词边界、且唯一命中
    const bnd = (shorter: string, longer: string) =>
      longer.startsWith(shorter) &&
      (longer.length === shorter.length || !/[a-z0-9]/.test(longer[shorter.length] ?? ""));
    const pref = sections.filter((s) => bnd(nq, s.norm) || bnd(s.norm, nq));
    if (pref.length === 1) exact = pref[0];
  }
  if (exact) {
    return withBase({
      success: true,
      match: "exact",
      system: sys,
      count: 1,
      results: [toHit(exact.row, 1)],
      note: "Exact title match: this section is the L3 playbook for this case (L3 is authoritative here); follow it. The `base` rulebook applies in addition; this exact section wins on conflict.",
    });
  }

  // 2) 近邻候选（需自行核对标题是否复述本题；按系统过滤）
  const where = sys && hasSystem ? `(system = '${sys.replace(/'/g, "''")}' OR system = 'shared' OR system = '')` : undefined;
  const hits = await store.search("sop", question, { limit: topK, fresh: true, ...(where ? { where } : {}) });
  const results = hits.filter((h) => h.score >= threshold).map((h) => toHit(h as Record<string, unknown>, h.score));
  if (!results.length) {
    return withBase({
      success: true,
      match: "none",
      system: sys,
      count: 0,
      results: [],
      note: "No exact match and no near neighbour above the threshold: this case has no L3 section; solve it from L1 and L2 (the attached `base` rulebook classes still apply).",
    });
  }
  return withBase({
    success: true,
    match: "similar",
    system: sys,
    count: results.length,
    results,
    note: "Near neighbours: the customer may paraphrase the opening, so a candidate can still restate this case. Adopt one only when its section restates the same customer request; otherwise treat it as background and solve from L1 and L2. The attached `base` rulebook applies in addition.",
  });
}
