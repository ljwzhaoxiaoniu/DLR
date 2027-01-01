/**
 * agentJudge —— PENDING 行的 LLM 仲裁（开发态；接在 gradeBird 的规则链之后的可选一层）
 *
 * 规则链（① gold 比对 ② 结果集比对 ③ SOP 裁定）判完仍有 `ruling = PENDING` 的行
 * （典型：`verdict = UNCERTAIN` —— 文本 / 多值列表型期望，`judge()` 的文本命中判不了），
 * 把它交给 LLM：题面 + gold 期望值 + SOP 口径（Expected / 口径节）+ agent 最终回答
 * → CORRECT / WRONG / UNCERTAIN / OVERTURNED + 一句理由。
 *
 * 口径：
 *   - **默认不改判定**：gold `verdict` / `ruling` 两列保持原样；仲裁结果单列进 questions.csv
 *     （`agent_judge` / `judge_reason`）+ summary.md 的「Agent 改判清单」节。
 *     翻盘（SOP 裁定）与已判 WRONG 的题不进仲裁。
 *     `TSM_AGENT_JUDGE_APPLY=1` 时把非 UNCERTAIN 的仲裁裁定写回 `ruling`（可选；默认关）。
 *   - 只处理 `ruling == PENDING` 且 `verdict == UNCERTAIN` 且 final 文本非空的行（跑挂为空的不裁）。
 *   - **不截断答案**：final 上限 30000 字（gold 4000 / SOP 口径节 6000 / ANSWER KEY 4000）——
 *     列表题的答案要整段送进去（旧版 6000 头尾截断会把中段列表切掉 → 误判 WRONG）。
 *   - **档位与判据**：CORRECT / WRONG / UNCERTAIN / OVERTURNED（合 SOP 口径但与 gold 不一致 = OVERTURNED；
 *     SOP 口径 > gold）。SOP 的 `> **Expected**：…` 以 ANSWER KEY 传入（判对错的权威依据），
 *     SOP 口径节作裁决依据；列表题要求全枚举，计数 / 取前 N 条类按 Expected 判 WRONG（不判部分对）。
 *   - **缓存**：调用结果落 `<run>/agent_judge_cache.json`，
 *     键 = sha256(PROMPT_VERSION + model + SYSTEM_PROMPT + user prompt)；
 *     同一份 run 重判零调用、结果可复现；判据/提示词一改就 bump PROMPT_VERSION → 缓存键变、旧条目自然失效
 *     （台账里区分 `rejudge_reason: cache_key_change | prompt_revision`）。
 *   - 开关：`TSM_AGENT_JUDGE=0` 或命令行 `--no-judge` 关闭；无 API key 自动跳过（不报错）；
 *     `TSM_AGENT_JUDGE_CONCURRENCY`（默认 3）；`TSM_AGENT_JUDGE_CACHE=0` 关缓存。
 *   - 配置：key ← `TSM_AGENT_JUDGE_KEY` | `DEEPSEEK_API_KEY` | `DSH-based Agent Service/dsh_dlr/.env`；
 *     base ← `TSM_AGENT_JUDGE_BASE_URL` | `DLR_API_BASE` | https://api.deepseek.com（OpenAI 兼容端点；
 *       刻意不读 `DEEPSEEK_BASE_URL` —— dsh 0.4+ 里它是 Messages 协议的 /anthropic 根，拿来打 chat/completions 会 404）；
 *     model ← `TSM_AGENT_JUDGE_MODEL` | `DLR_MODEL` | deepseek-flash。
 */
import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { ROOT } from "../config.js";

export type AgentJudgeVerdict = "CORRECT" | "WRONG" | "UNCERTAIN" | "OVERTURNED";
const VERDICTS: AgentJudgeVerdict[] = ["CORRECT", "WRONG", "UNCERTAIN", "OVERTURNED"];

export interface AgentJudgeResult {
  verdict: AgentJudgeVerdict;
  reason: string;
  cached?: boolean;
}

export interface JudgeInput {
  qid: string;
  question: string;
  gold: string[];
  goldEmpty?: boolean;
  finalText: string;
  sop?: string; // L3 口径节正文（sec.body）
  sopExpect?: string; // L3 `> **Expected**：…`（ANSWER KEY；判对错的权威依据）
}

export interface AgentJudgeConfig {
  key: string;
  base: string;
  model: string;
  timeoutMs: number;
  enabled: boolean;
  apply: boolean; // TSM_AGENT_JUDGE_APPLY=1：把非 UNCERTAIN 的仲裁裁定写入 ruling
  cache: boolean; // TSM_AGENT_JUDGE_CACHE=0 关缓存
  concurrency: number;
  finalMax: number; // finalText 上限（默认 30000）
  sopMax: number; // SOP 口径节上限（默认 6000）
  goldMax: number; // gold 期望值上限（默认 4000）
}

function readDshApiKey(): string {
  try {
    const p = path.join(ROOT, "DSH-based Agent Service", "dsh_dlr", ".env");
    for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*DEEPSEEK_API_KEY\s*=\s*(.*)$/);
      if (m && m[1].trim()) return m[1].trim().replace(/^['"]|['"]$/g, "");
    }
  } catch {
    /* 没有 .env 就退化为无 key → 跳过 */
  }
  return "";
}

const numEnv = (name: string, def: number): number => {
  const v = Number(process.env[name]);
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : def;
};

export function agentJudgeConfig(): AgentJudgeConfig {
  const key = process.env.TSM_AGENT_JUDGE_KEY || process.env.AGENT_JUDGE_API_KEY || process.env.DEEPSEEK_API_KEY || readDshApiKey();
  const base = process.env.TSM_AGENT_JUDGE_BASE_URL || process.env.DLR_API_BASE || "https://api.deepseek.com";
  const model = process.env.TSM_AGENT_JUDGE_MODEL || process.env.DLR_MODEL || "deepseek-flash";
  const off = process.env.TSM_AGENT_JUDGE === "0" || process.argv.includes("--no-judge");
  return {
    key,
    base,
    model,
    timeoutMs: Number(process.env.TSM_AGENT_JUDGE_TIMEOUT_MS || 120000),
    enabled: !off && !!key,
    apply: process.env.TSM_AGENT_JUDGE_APPLY === "1",
    cache: process.env.TSM_AGENT_JUDGE_CACHE !== "0",
    concurrency: numEnv("TSM_AGENT_JUDGE_CONCURRENCY", 3),
    finalMax: numEnv("TSM_AGENT_JUDGE_FINAL_MAX", 30000),
    sopMax: numEnv("TSM_AGENT_JUDGE_SOP_MAX", 6000),
    goldMax: numEnv("TSM_AGENT_JUDGE_GOLD_MAX", 4000),
  };
}

/** 判据/提示词版本：改了 SYSTEM_PROMPT / buildUserPrompt 的判据必须 bump（缓存键随之改变 → 旧缓存自然失效） */
export const PROMPT_VERSION = "agentjudge-v2";

const truncate = (s: string, n: number) => {
  if (s.length <= n) return s;
  const head = Math.floor(n * 0.7);
  const tail = n - head;
  return `${s.slice(0, head)}\n…（中段省略 ${s.length - n} 字）…\n${s.slice(-tail)}`;
};

const SYSTEM_PROMPT =
  "你是严格的数据问答判分员：给定问题、gold 结果（期望值）、可选的 SOP 口径（L3 题级裁定，权威；SOP 口径 > gold）和 agent 的最终回答，判断 agent 是否答对。" +
  "只看 agent 最终回答的结论本身；等价表述、单位换算、合理四舍五入、同义列名视为一致。" +
  "规则：" +
  "① 给了 SOP 口径（ANSWER KEY 或 SOP 口径节）时以它为准：agent 答法与 SOP 口径一致但与 gold 不一致 → 判 OVERTURNED；与 SOP 口径不一致 → 判 WRONG；" +
  "② 没有 SOP 口径时以 gold 为准：答对 = CORRECT，答错 = WRONG；" +
  "③ 列表题（期望值是多个值 / 多行）要求全枚举：期望的每一项都被回答覆盖才是 CORRECT，漏一项或值错 = WRONG；" +
  "④ 计数题、样本题（如“取前 N 条 / 前几名”）按 gold 或 SOP 的 Expected 判，对不上 = WRONG，不判“部分对”或 UNCERTAIN；" +
  "⑤ 只有最终回答确实没有给出可比的结论、无从判断时才判 UNCERTAIN。" +
  "只输出一个 JSON 对象，不要输出其他文字：{\"verdict\":\"CORRECT|WRONG|UNCERTAIN|OVERTURNED\",\"reason\":\"不超过 40 字\"}";

export function buildUserPrompt(inp: JudgeInput, cfg: AgentJudgeConfig = agentJudgeConfig()): string {
  const goldText = inp.goldEmpty
    ? "(gold 查询返回空集 —— 期望回答：没有 / 为空)"
    : truncate(inp.gold.join(" | ") || "(无)", cfg.goldMax);
  const parts = [
    `题号: ${inp.qid}`,
    `问题: ${inp.question}`,
    `gold 结果（期望值，多个值以 | 分隔）:\n${goldText}`,
  ];
  if (inp.sopExpect) {
    parts.push(`ANSWER KEY（SOP 口径 Expected；判对错的权威依据，优先于 gold）:\n${truncate(inp.sopExpect, 4000)}`);
  }
  if (inp.sop) parts.push(`SOP 口径节（L3 题级裁定，权威；SOP 口径 > gold）:\n${truncate(inp.sop, cfg.sopMax)}`);
  parts.push(`agent 最终回答:\n${truncate(inp.finalText, cfg.finalMax)}`);
  parts.push(`输出 JSON：{"verdict":"CORRECT|WRONG|UNCERTAIN|OVERTURNED","reason":"不超过 40 字"}`);
  return parts.join("\n\n");
}

/** 缓存键：sha256(判据版本 + 模型 + 系统提示词 + 用户提示词) —— 任一变化都会换个键 */
export function judgeCacheKey(inp: JudgeInput, cfg: AgentJudgeConfig = agentJudgeConfig()): string {
  const h = crypto.createHash("sha256");
  h.update(PROMPT_VERSION);
  h.update("\0");
  h.update(cfg.model);
  h.update("\0");
  h.update(SYSTEM_PROMPT);
  h.update("\0");
  h.update(buildUserPrompt(inp, cfg));
  return h.digest("hex");
}

async function judgeOne(inp: JudgeInput, cfg: AgentJudgeConfig): Promise<AgentJudgeResult> {
  const body = {
    model: cfg.model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserPrompt(inp, cfg) },
    ],
    temperature: 0,
    max_tokens: 2048,
    stream: false,
  };
  const res = await fetch(`${cfg.base.replace(/\/+$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${cfg.key}` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(cfg.timeoutMs),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const j = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const content = String(j?.choices?.[0]?.message?.content ?? "").trim();
  const m = content.match(/\{[\s\S]*\}/);
  let verdict: AgentJudgeVerdict = "UNCERTAIN";
  let reason = "";
  if (m) {
    try {
      const o = JSON.parse(m[0]) as { verdict?: string; reason?: string };
      const v = String(o.verdict ?? "").toUpperCase() as AgentJudgeVerdict;
      if (VERDICTS.includes(v)) verdict = v;
      reason = String(o.reason ?? "").slice(0, 160);
    } catch {
      /* 非 JSON → 保底 UNCERTAIN */
    }
  }
  if (!reason) reason = content.replace(/\s+/g, " ").slice(0, 120) || "judge 无输出";
  return { verdict, reason };
}

// ── 判分缓存（<run>/agent_judge_cache.json）────────────────────────────
interface CacheEntry {
  verdict: AgentJudgeVerdict;
  reason: string;
}
interface CacheFile {
  version: number;
  entries: Record<string, CacheEntry>;
}

function loadCache(file: string): Record<string, CacheEntry> {
  try {
    const j = JSON.parse(fs.readFileSync(file, "utf8")) as Partial<CacheFile>;
    if (j && typeof j.entries === "object" && j.entries) return { ...j.entries };
  } catch {
    /* 无缓存 / 损坏 → 空 */
  }
  return {};
}

function saveCache(file: string, entries: Record<string, CacheEntry>): void {
  const tmp = `${file}.tmp`;
  const body: CacheFile = { version: 1, entries };
  fs.writeFileSync(tmp, JSON.stringify(body, null, 2));
  fs.renameSync(tmp, file);
}

/**
 * 对一批 PENDING 行做仲裁（并发 cfg.concurrency，默认 3；结果按题缓存到 cacheFile）；
 * 单行失败记 UNCERTAIN + 错误理由（不缓存，下次重试），不影响其它行。
 */
export async function arbitratePending(
  items: JudgeInput[],
  cfg: AgentJudgeConfig = agentJudgeConfig(),
  cacheFile?: string,
): Promise<Map<string, AgentJudgeResult>> {
  const out = new Map<string, AgentJudgeResult>();
  if (!cfg.enabled || !items.length) return out;
  const useCache = cfg.cache && !!cacheFile;
  const entries: Record<string, CacheEntry> = useCache ? loadCache(cacheFile!) : {};
  let hits = 0;
  let calls = 0;
  let idx = 0;
  const worker = async (): Promise<void> => {
    while (idx < items.length) {
      const it = items[idx++];
      const key = judgeCacheKey(it, cfg);
      const hit = useCache ? entries[key] : undefined;
      if (hit && VERDICTS.includes(hit.verdict)) {
        out.set(it.qid, { verdict: hit.verdict, reason: hit.reason, cached: true });
        hits++;
        continue;
      }
      try {
        calls++;
        const r = await judgeOne(it, cfg);
        out.set(it.qid, r);
        if (useCache) {
          // 每次 miss 立即落盘：中途被杀也不丢已付的调用；命中后该行内容不再变化
          entries[key] = { verdict: r.verdict, reason: r.reason };
          saveCache(cacheFile!, entries);
        }
      } catch (e) {
        out.set(it.qid, { verdict: "UNCERTAIN", reason: `judge error: ${String((e as Error)?.message ?? e).slice(0, 140)}` });
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(Math.max(1, cfg.concurrency), items.length) }, () => worker()));
  console.error(`[agentJudge] ${items.length} 条：缓存命中 ${hits}，调用 LLM ${calls}${useCache ? `（缓存 ${cacheFile}）` : "（未缓存）"}`);
  return out;
}
