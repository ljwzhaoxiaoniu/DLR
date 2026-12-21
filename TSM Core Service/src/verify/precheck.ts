/**
 * MCP 预检：连上 TSM MCP server 并列出工具；可选按需断言工具面与 /status 资产
 *   （场景名 / 生效 tier / store 目录 / 向量表），把"后端跑错场景、缺工具、指错 store"挡在跑题前。
 * 退出码：0 = 可用；非 0 = 不可用（调用方据此中止，避免白跑）
 *
 * 跑法: npx tsx src/verify/precheck.ts [url]
 *         [--expect-tools a,b,c] [--exact-tools]
 *         [--expect-scenario <name>] [--expect-tier base|tuned|disabled]
 *         [--expect-tables entities,consensus,sop_base] [--forbid-tables sop]
 *         [--expect-store <dir>]
 */
import * as path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const VALUE_FLAGS = new Set([
  "--expect-tools",
  "--expect-scenario",
  "--expect-tier",
  "--expect-tables",
  "--forbid-tables",
  "--expect-store",
]);
const args = process.argv.slice(2);
const val = (name: string): string | undefined => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const has = (name: string): boolean => args.includes(name);
const positional: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) {
    if (VALUE_FLAGS.has(args[i])) i++;
    continue;
  }
  positional.push(args[i]);
}
const url = positional[0] ?? "http://127.0.0.1:28795/mcp";

const failures: string[] = [];
let names: string[] = [];
let status: Record<string, any> | null = null;
let statusUrl = "";

const csv = (s: string | undefined): string[] =>
  (s ?? "").split(",").map((x) => x.trim()).filter(Boolean);

const normDir = (p: string): string => {
  const s = path.resolve(p).replace(/\\/g, "/").replace(/\/+$/, "");
  return process.platform === "win32" ? s.toLowerCase() : s;
};

try {
  const client = new Client({ name: "tsm-precheck", version: "0.1.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(url)));
  const tools = await client.listTools();
  names = tools.tools.map((t) => t.name).sort();
  await client.close();

  // ── 工具面断言 ──────────────────────────────────────────────────────
  if (has("--expect-tools")) {
    const expect = csv(val("--expect-tools")).sort();
    const missing = expect.filter((t) => !names.includes(t));
    if (missing.length) failures.push(`missing tools: ${missing.join(", ")}`);
    if (has("--exact-tools") && val("--expect-tools") !== undefined) {
      const extra = names.filter((t) => !expect.includes(t));
      if (extra.length) failures.push(`unexpected tools: ${extra.join(", ")}`);
    }
  }

  // ── /status 资产断言（只在给了断言参数时才取）────────────────────────
  const needStatus = ["--expect-scenario", "--expect-tier", "--expect-tables", "--forbid-tables", "--expect-store"].some(has);
  if (needStatus) {
    statusUrl = new URL("/status", new URL(url)).toString();
    try {
      const res = await fetch(statusUrl, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      status = (await res.json()) as Record<string, any>;
    } catch (e) {
      failures.push(`/status unreachable (${statusUrl}): ${String((e as Error)?.message ?? e)}`);
    }
  }
  if (status) {
    const expScenario = val("--expect-scenario");
    if (expScenario !== undefined && status?.scenario?.name !== expScenario) {
      failures.push(`scenario mismatch: backend=${status?.scenario?.name ?? "?"}, expected=${expScenario}`);
    }
    const expTier = val("--expect-tier");
    if (expTier !== undefined) {
      const actualMode = status?.sop?.mode;
      if (actualMode === undefined) {
        failures.push(`/status has no sop.mode (old backend? restart the backend) — expected tier=${expTier}`);
      } else if (actualMode !== expTier) {
        failures.push(`tier mismatch: backend sop.mode=${actualMode}, expected=${expTier}`);
      }
    }
    const tables = Object.keys(status?.lance?.tables ?? {});
    const expTables = csv(val("--expect-tables"));
    const missingTables = expTables.filter((t) => !tables.includes(t));
    if (missingTables.length) failures.push(`missing lance tables: ${missingTables.join(", ")} (have: ${tables.join(", ") || "none"})`);
    const forbid = csv(val("--forbid-tables"));
    const presentForbidden = forbid.filter((t) => tables.includes(t));
    if (presentForbidden.length) failures.push(`forbidden lance tables present: ${presentForbidden.join(", ")}`);
    const expStore = val("--expect-store");
    if (expStore !== undefined) {
      const actualStore = status?.store_dir;
      if (typeof actualStore !== "string" || !actualStore) {
        failures.push(`/status has no store_dir (old backend? restart the backend) — expected store=${expStore}`);
      } else if (normDir(actualStore) !== normDir(expStore)) {
        failures.push(`store mismatch: backend=${actualStore}, expected=${path.resolve(expStore)}`);
      }
    }
  }
} catch (e) {
  failures.push(`unreachable (${url}): ${String((e as Error)?.message ?? e)}`);
}

if (failures.length) {
  console.error(`[precheck] FAIL ${url}`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
const extra: string[] = [];
if (status) {
  extra.push(
    `scenario=${status?.scenario?.name ?? "?"}`,
    `sop=${status?.sop?.mode ?? "?"}`,
    `store=${status?.store_dir ?? "?"}`,
  );
}
console.log(`[precheck] ${url} ok (${names.length} tools): ${names.join(", ")}${extra.length ? ` | ${extra.join(" ")}` : ""}`);
