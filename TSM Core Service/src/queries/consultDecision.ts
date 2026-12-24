/**
 * dlr_consult_decision —— 决策点第二意见（本地决策模型，LLM + JEV 风格）。
 *
 * 机制：把 agent 自拟的「决策问题 + 2–4 个选项 + 当前状态」交给本地决策模型
 * （Ollama 的 Jev 风格 `/v1/systemone` 端点；默认 tev1-0.8b-ctx2k），返回所选项、
 * 各选项概率与 confidence。模型只读 state、不持有 ground truth——答案是**参考**
 * 而非证据；不得循环追问直到结果迎合猜测（见 DAB sop_base §13）。
 *
 * 配置（env / TSM Core Service/.env）：
 *   TSM_CONSULT_URL   默认 http://127.0.0.1:11434
 *   TSM_CONSULT_MODEL 默认 tev1-0.8b-ctx2k:latest
 *   TSM_CONSULT_TIMEOUT_MS 默认 30000
 */

export interface ConsultInput {
  instructions: string;
  criteria: Record<string, string>;
  state: string | Record<string, unknown> | unknown[];
}

export interface ConsultOutput {
  success: boolean;
  model: string;
  choice?: string;
  probabilities?: Record<string, number>;
  confidence?: number;
  usage?: Record<string, unknown>;
  error?: string;
}

const consultUrl = () => (process.env.TSM_CONSULT_URL ?? "http://127.0.0.1:11434").replace(/\/+$/, "");
const consultModel = () => process.env.TSM_CONSULT_MODEL ?? "tev1-0.8b-ctx2k:latest";
const consultTimeoutMs = () => {
  const n = Number(process.env.TSM_CONSULT_TIMEOUT_MS ?? 30000);
  return Number.isFinite(n) && n > 0 ? n : 30000;
};

export async function consultDecision(input: ConsultInput): Promise<ConsultOutput> {
  const model = consultModel();
  const instructions = typeof input?.instructions === "string" ? input.instructions.trim() : "";
  if (!instructions) return { success: false, model, error: "instructions is required" };

  const criteria: Record<string, string> = {};
  for (const [k, v] of Object.entries(input?.criteria ?? {})) {
    const key = String(k).trim();
    if (!key) continue;
    criteria[key] = String(v ?? key).trim() || key;
  }
  const n = Object.keys(criteria).length;
  if (n < 2) return { success: false, model, error: "criteria must offer at least 2 options (key -> description)" };
  if (n > 10) return { success: false, model, error: "criteria must offer at most 10 options" };

  const state = input?.state ?? "";
  const body = {
    model,
    state,
    questions: {
      decision: { type: "choice", instructions, criteria },
    },
  };

  try {
    const res = await fetch(`${consultUrl()}/v1/systemone`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(consultTimeoutMs()),
    });
    const text = await res.text();
    let data: any;
    try {
      data = JSON.parse(text);
    } catch {
      return { success: false, model, error: `non-JSON response (HTTP ${res.status}): ${text.slice(0, 300)}` };
    }
    if (!res.ok) {
      const msg = typeof data?.error === "string" ? data.error : `HTTP ${res.status}`;
      return { success: false, model, error: msg };
    }
    const ans = data?.answers?.decision;
    if (!ans || typeof ans.choice !== "string") {
      return { success: false, model, error: "decision answer missing in response" };
    }
    return {
      success: true,
      model,
      choice: ans.choice,
      probabilities: ans.probabilities ?? {},
      confidence: typeof ans.confidence === "number" ? ans.confidence : undefined,
      usage: data.usage,
    };
  } catch (e) {
    return { success: false, model, error: e instanceof Error ? e.message : String(e) };
  }
}
