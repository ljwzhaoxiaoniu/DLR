/**
 * agentJudge —— PENDING 行的 LLM 仲裁（开发态；接在 gradeBird 的规则链之后的可选一层）
 *
 * 规则链（① gold 比对 ② 结果集比对 ③ SOP 裁定）判完仍有 `ruling = PENDING` 的行
 * （典型：`verdict = UNCERTAIN` —— 文本 / 多值列表型期望，`judge()` 的文本命中判不了），
 * 把它交给 LLM：题面 + gold 期望值（+ L3 节正文）+ agent 最终回答 → CORRECT / WRONG / UNCERTAIN + 一句理由。
 *
 * 口径：
 *   - **不改判定**：gold `verdict` / `ruling` 两列保持原样；仲裁结果单列进 questions.csv
 *     （`agent_judge` / `judge_reason`）+ summary.md 单列一节。翻盘（SOP 裁定）与已判 WRONG 的题不进仲裁。
 *   - 只处理 `ruling == PENDING` 且 `verdict == UNCERTAIN` 且 final 文本非空的行（跑挂为空的不裁）。
 *   - 开关：`TSM_AGENT_JUDGE=0` 或命令行 `--no-judge` 关闭；无 API key 自动跳过（不报错）。
 *   - 配置：key ← `TSM_AGENT_JUDGE_KEY` | `DEEPSEEK_API_KEY` | `DSH-based Agent Service/dsh_dlr/.env`；
 *     base ← `TSM_AGENT_JUDGE_BASE_URL` | `DLR_API_BASE` | https://api.deepseek.com（OpenAI 兼容端点；
 *       刻意不读 `DEEPSEEK_BASE_URL` —— dsh 0.4+ 里它是 Messages 协议的 /anthropic 根，拿来打 chat/completions 会 404）；
 *     model ← `TSM_AGENT_JUDGE_MODEL` | `DLR_MODEL` | deepseek-flash。
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { ROOT } from "../config.js";

export type AgentJudgeVerdict = "CORRECT" | "WRONG" | "UNCERTAIN";
export interface AgentJudgeResult {
  verdict: AgentJudgeVerdict;
  reason: string;
}

export interface JudgeInput {
  qid: string;
  question: string;
  gold: string[];
  goldEmpty?: boolean;
  finalText: string;
  sop?: string;
}

export interface AgentJudgeConfig {
  key: string;
  base: string;
  model: string;
  timeoutMs: number;
  enabled: boolean;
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

export function agentJudgeConfig(): AgentJudgeConfig {
  const key = process.env.TSM_AGENT_JUDGE_KEY || process.env.AGENT_JUDGE_API_KEY || process.env.DEEPSEEK_API_KEY || readDshApiKey();
  const base = process.env.TSM_AGENT_JUDGE_BASE_URL || process.env.DLR_API_BASE || "https://api.deepseek.com";
  const model = process.env.TSM_AGENT_JUDGE_MODEL || process.env.DLR_MODEL || "deepseek-flash";
  const off = process.env.TSM_AGENT_JUDGE === "0" || process.argv.includes("--no-judge");
  return { key, base, model, timeoutMs: Number(process.env.TSM_AGENT_JUDGE_TIMEOUT_MS || 120000), enabled: !off && !!key };
}

const truncate = (s: string, n: number) => {
  if (s.length <= n) return s;
  const head = Math.floor(n * 0.7);
  const tail = n - head;
  return `${s.slice(0, head)}\n…（省略 ${s.length - n} 字）…\n${s.slice(-tail)}`;
};

const SYSTEM_PROMPT =
  "你是严格的数据问答判分员：给定问题、gold 结果（期望值）和 agent 的最终回答，判断 agent 是否答对。" +
  "只看最终回答的结论本身；等价表述、单位换算、合理四舍五入、同义列名视为一致。" +
  "列表题要求期望的每一项都被回答覆盖（多项都答对 = CORRECT；漏项或值错 = WRONG）。" +
  "只输出一个 JSON 对象，不要输出其他文字：{\"verdict\":\"CORRECT|WRONG|UNCERTAIN\",\"reason\":\"不超过 40 字\"}";

function buildUserPrompt(inp: JudgeInput): string {
  const goldText = inp.goldEmpty
    ? "(gold 查询返回空集 —— 期望回答：没有 / 为空)"
    : truncate(inp.gold.join(" | ") || "(无)", 4000);
  const parts = [
    `题号: ${inp.qid}`,
    `问题: ${inp.question}`,
    `gold 结果（期望值，多个值以 | 分隔）:\n${goldText}`,
  ];
  if (inp.sop) parts.push(`L3 口径节（题级裁定，权威）:\n${truncate(inp.sop, 1500)}`);
  parts.push(`agent 最终回答（节选）:\n${truncate(inp.finalText, 6000)}`);
  parts.push(`输出 JSON：{"verdict":"CORRECT|WRONG|UNCERTAIN","reason":"不超过 40 字"}`);
  return parts.join("\n\n");
}

async function judgeOne(inp: JudgeInput, cfg: AgentJudgeConfig): Promise<AgentJudgeResult> {
  const body = {
    model: cfg.model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildUserPrompt(inp) },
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
      const v = String(o.verdict ?? "").toUpperCase();
      if (v === "CORRECT" || v === "WRONG" || v === "UNCERTAIN") verdict = v;
      reason = String(o.reason ?? "").slice(0, 160);
    } catch {
      /* 非 JSON → 保底 UNCERTAIN */
    }
  }
  if (!reason) reason = content.replace(/\s+/g, " ").slice(0, 120) || "judge 无输出";
  return { verdict, reason };
}

/** 对一批 PENDING 行做仲裁（并发 3）；单行失败记 UNCERTAIN + 错误理由，不影响其它行。 */
export async function arbitratePending(
  items: JudgeInput[],
  cfg: AgentJudgeConfig = agentJudgeConfig(),
): Promise<Map<string, AgentJudgeResult>> {
  const out = new Map<string, AgentJudgeResult>();
  if (!cfg.enabled || !items.length) return out;
  let idx = 0;
  const worker = async (): Promise<void> => {
    while (idx < items.length) {
      const it = items[idx++];
      try {
        out.set(it.qid, await judgeOne(it, cfg));
      } catch (e) {
        out.set(it.qid, { verdict: "UNCERTAIN", reason: `judge error: ${String((e as Error)?.message ?? e).slice(0, 140)}` });
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(3, items.length) }, () => worker()));
  return out;
}
