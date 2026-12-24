/**
 * TSM MCP Server（TS 版）—— 暴露 DLR 的语义工具面（L1/L2/L3 语义 + 下探 + 取数）
 * 工具面按场景 profile 分派（见 model/scenarioKind.ts）：
 *   - table / mixed（v1 `dlr` 或统一模板 dlr-v2 的 table PE）→ 数据库型工具（dlr 7 / dlr-v2 8）
 *   - state profile（统一模板 dlr-v2 的 state PE；旧 `dlr-state` 为读别名）→
 *     [state_model_query, dlr_search_consensus, dlr_search_sop]（DB 型工具不挂；L3 走链打法按题面措辞精确命中分节）
 *
 * 传输：
 *   npx tsx src/mcp/server.ts                → stdio（dsh/Claude 直接 spawn）
 *   npx tsx src/mcp/server.ts --http 28795   → streamable-http（dsh 原生直连，无需桥）
 *
 * HTTP 采用 MCP 官方推荐的 **stateful 模式**：initialize 时按会话新建 transport 与
 * McpServer 实例（共享底层 LanceDB/Neo4j 连接），会话 id 走 `mcp-session-id` 头。
 */
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { LanceStore } from "../store/lance.js";
import { openGraph } from "../graph/backend.js";
import type { GraphHandle } from "../graph/types.js";
import { dlrSemanticQuery } from "../queries/semanticQuery.js";
import { searchConsensus } from "../queries/searchConsensus.js";
import { stateModelQuery, normalizeSystem } from "../queries/stateModelQuery.js";
import { scenarioProfile } from "../model/scenarioKind.js";
import { getPeMapping } from "../queries/peMapping.js";
import { getFullDataInfo } from "../queries/fullDataInfo.js";
import { searchSop } from "../queries/searchSop.js";
import { executeSql } from "../queries/executeSql.js";
import { getPasRelation } from "../queries/pasRelation.js";
import { consultDecision } from "../queries/consultDecision.js";

import { STORE_DIR, MODEL_DIR, EXCLUDE_TOOLS, CONSULT_DECISION_ENABLED } from "../config.js";
import { buildStatus } from "./status.js";
import { renderVizHtml } from "../viz/buildViz.js";

/** 服务版本（MCP 自报；取自 package.json，读不到时退回 0.1.0） */
const SERVICE_VERSION = (() => {
  try {
    return (createRequire(import.meta.url)("../../package.json") as { version?: string }).version ?? "0.1.0";
  } catch {
    return "0.1.0";
  }
})();

/** 允许读 /status 的浏览器源（仅 dsh web 的 loopback 写法；可用 TSM_STATUS_ORIGINS 覆盖） */
const STATUS_ORIGINS = new Set(
  (process.env.TSM_STATUS_ORIGINS ?? "http://127.0.0.1:3080,http://localhost:3080").split(","),
);

// ── 懒加载共享上下文（跨会话复用；LanceDB 多读、Neo4j 驱动线程安全）──
// 失败不缓存：reject 时把缓存复位，下次调用自动重试——这样「Neo4j / MCP 谁先起」
// 都行，中途断开再拉起也能自愈（否则一个 rejected promise 会一直吐错到进程重启）。
let storePromise: Promise<LanceStore> | null = null;
let graphPromise: Promise<GraphHandle> | null = null;
const withReset = <T>(reset: () => void, p: Promise<T>): Promise<T> =>
  p.catch((e) => {
    reset();
    throw e;
  });
const getStore = () =>
  (storePromise ??= withReset(() => (storePromise = null), LanceStore.open(STORE_DIR, MODEL_DIR)));
const getGraph = () =>
  (graphPromise ??= withReset(() => (graphPromise = null), openGraph()));

/** L2 共识检索（所有 profile 共用；state profile 端点可按系统作用域过滤） */
function registerConsensus(server: McpServer, systemScope?: string, state = false): void {
  server.registerTool(
    "dlr_search_consensus",
    {
      description:
        "[DLR] L2 领域共识检索（Domain Consensus）：召回领域共识条目——" +
        "基于 L1 schema 的背景知识与术语（术语→列/值、公式、口径），非明细数据。" +
        "namespace 留空做跨库召回（与 dlr_semantic_query 的 db 留空同口径），命中自带 namespace 与原题 question，" +
        "用它判断这条共识是否对得上本题；确定目标库后必须传 namespace 避免跨库串扰。" +
        "**state profile 场景**：namespace 是 topic 文件名（如 kubernetes），通常留空；" +
        "端点可绑定 `system`（boutique / train-ticket），绑定后只召回该系统 + shared 条目，`system` 可显式覆盖。",
      inputSchema: {
        namespace: z
          .string()
          .default("")
          .describe(
            state
              ? "state profile 场景留空（L2 topic 文件名固定为 kubernetes；系统隔离由端点绑定的 system 控制）"
              : "库名，如 debit_card_specializing；留空 = 跨库召回（命中里带 namespace 分辨来源）",
          ),
        question: z.string(),
        top_k: z.number().int().positive().default(5),
        system: z
          .string()
          .optional()
          .describe("场景单元 / 题面 namespace（boutique / train-ticket）；不传则用端点绑定值"),
      },
    },
    async ({ namespace, question, top_k, system }) => {
      // state profile：namespace 是 topic 文件名（kubernetes），不是系统；系统隔离走 system/端点。
      const ns = state ? "" : namespace;
      const r = await searchConsensus(await getStore(), ns, question, top_k, system ?? systemScope);
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );
}

/** state profile 的工具面：模型切片检索 + L2 共识 + L3 SOP（DB 型工具为 table PE 专属，不挂） */
function registerStateTools(server: McpServer, systemScope?: string): void {
  server.registerTool(
    "state_model_query",
    {
      description:
        "[state profile] L1 模型检索：问题/对象名 → 场景模型切片——objects（服务/节点/命名空间 + 公开属性 + 每个观测面的锚定读法）、" +
        "surfaces（观测面：怎么读、锚在哪）、relations（PAS 调用边）。用法：**与 L2 dlr_search_consensus 同一轮双路召回**" +
        "（并行发出、交叉验证；症状措辞的链入口在 L2，L1 供对象/面的锁定与 read 模板）；" +
        "每个面带 read 模板（按锚剪枝取数：返回该对象的薄切片，而不是集群全量清单）。第一个「观测 ≠ 期望」的槽即断点。" +
        "**可选作用域 `system`**：传题面 namespace（boutique / train-ticket），只召回该系统的 L1，避免跨系统漂移；强烈建议传。",
      inputSchema: {
        question: z.string(),
        top_k: z.number().int().positive().default(5),
        threshold: z.number().default(0.5),
        system: z.string().optional().describe("场景单元 / 题面 namespace（boutique / train-ticket）；传了只召回该系统"),
      },
    },
    async ({ question, top_k, threshold, system }) => {
      const r = await stateModelQuery(await getStore(), question, {
        topK: top_k,
        threshold,
        system: system ?? systemScope,
      });
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );
  registerConsensus(server, systemScope, true);
  server.registerTool(
    "dlr_search_sop",
    {
      description:
        "[state profile] L3 业务逻辑级 SOP（走链打法）：按题面**症状措辞**取「复述本题」的那一节——节的标题就是措辞原文（判定用元数据不返回）。" +
        "match=exact（标题与本题逐字相同）→ 该节的**走链纪律**（先立症状 → 对象层 → 机制事件 → 配置确认收口）为本题最高口径，先按它走；" +
        "match=similar → 只有标题逐字复述本题时才采用；match=none → 本题无 L3 节，按 L1 对象/面 + L2 读法自解。" +
        "**端点可绑定 system**（boutique / train-ticket）：绑定后只返回该系统 + shared 的节；`system` 可显式覆盖。",
      inputSchema: {
        question: z.string().describe("题目原文（引号内症状短语，逐字传入，用于精确命中）"),
        top_k: z.number().int().positive().default(2),
        system: z
          .string()
          .optional()
          .describe("场景单元 / 题面 namespace（boutique / train-ticket）；不传则用端点绑定值"),
      },
    },
    async ({ question, top_k, system }) => {
      const r = await searchSop(await getStore(), question, top_k, 0.7, system ?? systemScope);
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );
}

/** 每会话一个 McpServer 实例（工具注册相同，底层共享上面的连接；systemScope 由 HTTP 端点绑定） */
export function createServer(systemScope?: string): McpServer {
  const server = new McpServer({ name: "tsm-core-dlr", version: SERVICE_VERSION });

  // state profile（统一模板的 state PE 场景）：只挂模型面（模型切片 + L2 + L3）。
  const prof = scenarioProfile();
  if (prof.profile === "state") {
    registerStateTools(server, systemScope);
    return server;
  }

  // 场景清单可按形态裁工具（excludeTools；DAB 去掉 execute_sql，数据执行只在 dab-tools）
  const excluded = new Set(EXCLUDE_TOOLS);
  const on = (name: string) => !excluded.has(name);

  if (on("dlr_semantic_query")) server.registerTool(
    "dlr_semantic_query",
    {
      description:
        "[DLR] 语义召回 → 返回结构体(LE-PE 复合,无物理表/字段)。db 留空做全局召回；" +
        "确定目标库后必须传 db 避免跨库串扰。交付口径：先收口后截断——全量召回 → 归并（LE 层）→ 返回前 top_k 个结构体。",
      inputSchema: {
        question: z.string(),
        top_k: z.number().int().positive().default(5),
        threshold: z.number().default(0.5),
        db: z.string().default(""),
      },
    },
    async ({ question, top_k, threshold, db }) => {
      const [store, graph] = await Promise.all([getStore(), getGraph()]);
      const r = await dlrSemanticQuery(store, graph, question, { topK: top_k, threshold, db });
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  if (on("dlr_search_consensus")) registerConsensus(server);

  if (on("get_pe_mapping")) server.registerTool(
    "get_pe_mapping",
    {
      description:
        "[DLR] 取物理实体完整映射：表名、列、JOIN 键（ARCS）、以及 database_url——写 SQL 前必须调用。" +
        "dlr-v2 场景返回统一 PE 锚定 JSON：le.id / A·R·S / attributes[].value / source.{table_id,db_name,db_type} / query.hint。",
      inputSchema: { pe_id: z.string() },
    },
    async ({ pe_id }) => {
      const r = await getPeMapping(await getGraph(), pe_id);
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  if (on("dlr_search_sop")) server.registerTool(
    "dlr_search_sop",
    {
      description:
        "[DLR] L3 业务逻辑级 SOP 检索：按题面取「复述本题」的那一节（题级口径/陷阱；判定用元数据不返回）。" +
        "match=exact（标题与本题逐字相同）→ 该节是本题最权威口径，按它执行；" +
        "match=similar → 只是近似候选，**只有标题逐字复述本题时才采用**；" +
        "match=none → 本题无 L3 节，按 L1 描述 + L2 共识自解；" +
        "match=base → base 臂（untuned）：整本通用规则书在 base 字段；" +
        "tuned 臂任何响应都会附带 base 字段（整本通用规则书），exact 节与 base 冲突时 exact 优先。",
      inputSchema: {
        question: z.string().describe("题目原文（逐字传入，用于精确命中）"),
        top_k: z.number().int().positive().default(2),
      },
    },
    async ({ question, top_k }) => {
      const r = await searchSop(await getStore(), question, top_k);
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  if (on("get_full_data_info")) server.registerTool(
    "get_full_data_info",
    {
      description:
        "[DLR] 下探物理表全量列信息（数据集原始描述 + 每列 in_modeled_view 标注）——" +
        "get_pe_mapping 只回建模视图内的列；**仅当视图不足以回答问题时**才用本工具下探物理表其余列。" +
        "用过之后，请在最终答案的「建模缺口」一节固定反馈：哪张表的哪列缺口、为何视图内没有、建议（升入视图 / 升 public / 不管）。",
      inputSchema: {
        pe_id: z.string().default("").describe("物理实体 id（如 PHYSICAL.School）；与 db+table 二选一"),
        db: z.string().default("").describe("库名（如 california_schools）；与 table 搭配"),
        table: z.string().default("").describe("表名（如 schools）；与 db 搭配"),
        columns: z.array(z.string()).optional().describe("只看部分列时传（可省，默认整表列清单）"),
      },
    },
    async ({ pe_id, db, table, columns }) => ({
      content: [{ type: "text", text: JSON.stringify(getFullDataInfo({ peId: pe_id, db, table, columns })) }],
    }),
  );

  if (on("get_le_attrs")) server.registerTool(
    "get_le_attrs",
    { description: "[DLR] 取逻辑实体的公开属性列表。", inputSchema: { le_id: z.string() } },
    async ({ le_id }) => {
      const attrs = await (await getGraph()).getLogicalEntityAttributes(le_id);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ success: true, logical_entity_id: le_id, attributes: attrs }),
          },
        ],
      };
    },
  );

  // dlr-v2：LE→LE 关系（PAS）——跨 LE JOIN 依据；老场景不挂，保持各自工具面不变。
  if (prof.template === "dlr-v2" && on("get_pas_relation")) server.registerTool(
    "get_pas_relation",
    {
      description:
        "[DLR] LE→LE 关系（PAS）：传入 from_le_id（可选 to_le_id）取 LE 间关系——" +
        "relation_name、连接键 A（on）、方向/基数 P、语义注记 S（join）。" +
        "两个 PE 的 le.id 不同（跨 LE JOIN）时在写查询前调用；同 le.id 用 get_pe_mapping 的 ARCS 即可。",
      inputSchema: {
        from_le_id: z.string().describe("起点逻辑实体 id，如 LOGICAL.yelp.Review"),
        to_le_id: z.string().optional().describe("目标逻辑实体 id（可选；不传 = 与该 LE 相关的全部关系）"),
      },
    },
    async ({ from_le_id, to_le_id }) => {
      const r = await getPasRelation(await getGraph(), from_le_id, to_le_id ?? "");
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  if (on("execute_sql")) server.registerTool(
    "execute_sql",
    {
      description:
        "[DLR] 执行只读 SQL（database_url 由映射工具取得）。SELECT * 必须带 LIMIT；结果超 200 行截断。" +
        "SQLite 整数除法会截断小数，需要浮点请 CAST(x AS REAL)。" +
        "单条查询有 20s 硬超时：不要对大表（数万行且无索引）写相关子查询 / CASE WHEN EXISTS（会嵌套全表扫描、超时中止）——先在子表侧 GROUP BY 聚合，再 JOIN。",
      inputSchema: { sql: z.string(), database_url: z.string() },
    },
    async ({ sql, database_url }) => ({
      content: [{ type: "text", text: JSON.stringify(executeSql(sql, database_url)) }],
    }),
  );

  // 决策点第二意见（LLM + JEV 风格本地决策模型）——仅场景清单声明 consultDecision 时挂载。
  // 模型只读 state、无 ground truth：返回值是参考不是证据（规则见 sop_base §13）。
  if (CONSULT_DECISION_ENABLED && on("dlr_consult_decision")) server.registerTool(
    "dlr_consult_decision",
    {
      description:
        "[DLR] 决策点第二意见：把当前决策点（instructions）、2–4 个备选（criteria: key → 描述）与状态（state：题面/已核实事实/当前候选）" +
        "交给本地决策模型（无 ground truth，只读 state），返回所选项与概率/confidence。" +
        "仅作参考、不是证据：与 L1/L2/L3 或 schema 冲突时按证据走；同一犹豫点只问一次，不得循环追问到迎合猜测。",
      inputSchema: {
        instructions: z.string().describe("要做的决定 / 下一步（如：证据是否足够开始写查询、是否提交当前候选、两个读法选哪个）"),
        criteria: z.record(z.string(), z.string()).describe("备选：选项 key → 一行描述（2–4 个）"),
        state: z
          .union([z.string(), z.record(z.string(), z.unknown())])
          .describe("当前状态（紧凑）：题面措辞、已核实事实、已召回规则、当前候选答案"),
      },
    },
    async ({ instructions, criteria, state }) => {
      const r = await consultDecision({ instructions, criteria, state });
      return { content: [{ type: "text", text: JSON.stringify(r) }] };
    },
  );

  return server;
}

// ── 启动 ─────────────────────────────────────────────────────────────
// 仅直接运行（tsx server.ts / node server.js）才启动传输层；被 import（verify 等）时只提供 createServer。
const RUN_AS_MAIN = /server\.(ts|js|mjs)$/.test(process.argv[1] ?? "");
const httpIdx = process.argv.indexOf("--http");
if (RUN_AS_MAIN && httpIdx >= 0) {
  const port = Number(process.argv[httpIdx + 1] ?? process.env.TSM_PORT ?? 28795);
  const http = await import("node:http");
  const transports = new Map<string, StreamableHTTPServerTransport>();

  const readBody = async (req: import("node:http").IncomingMessage): Promise<unknown> => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const raw = Buffer.concat(chunks).toString("utf8");
    return raw ? JSON.parse(raw) : undefined;
  };
  const rpcError = (res: import("node:http").ServerResponse, code: number, message: string, status = 400) =>
    res.writeHead(status, { "content-type": "application/json" }).end(
      JSON.stringify({ jsonrpc: "2.0", error: { code, message }, id: null }),
    );

  /** 端点作用域：/mcp/boutique、/mcp/trainticket（也接受 train-ticket）；/mcp = 不绑定 */
  const scopeFromUrl = (raw?: string): string | undefined => {
    try {
      const pathname = new URL(raw ?? "/", "http://localhost").pathname;
      const m = pathname.match(/^\/mcp(?:\/([^/]+))?\/?$/);
      return m?.[1] ? normalizeSystem(decodeURIComponent(m[1])) : undefined;
    } catch {
      return undefined;
    }
  };

  http
    .createServer(async (req, res) => {
      try {
        // ── /status：健康 + 资产快照（给 dsh 状态面板；CORS 仅放行 dsh web 源）──
        if (req.method === "GET" && (req.url === "/status" || req.url?.startsWith("/status?"))) {
          const origin = req.headers.origin;
          const headers: Record<string, string> = {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store",
          };
          if (origin && STATUS_ORIGINS.has(origin)) headers["access-control-allow-origin"] = origin;
          res.writeHead(200, headers).end(
            JSON.stringify(
              await buildStatus({ getStore, getGraph, httpBase: `http://127.0.0.1:${port}` }),
            ),
          );
          return;
        }

        // ── /viz/dlr：把自包含图谱页端出来（实时渲染；浏览器不能从 http 跳 file://）──
        if (req.method === "GET" && req.url?.startsWith("/viz/dlr")) {
          const db = new URL(req.url, "http://localhost").searchParams.get("db") ?? undefined;
          res
            .writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" })
            .end(renderVizHtml(db));
          return;
        }

        const sid = req.headers["mcp-session-id"] as string | undefined;
        const body = req.method === "POST" ? await readBody(req) : undefined;
        let transport = sid ? transports.get(sid) : undefined;

        if (!transport) {
          if (req.method === "POST" && isInitializeRequest(body)) {
            const t = new StreamableHTTPServerTransport({
              sessionIdGenerator: () => randomUUID(),
              onsessioninitialized: (id) => {
                transports.set(id, t);
              },
            });
            t.onclose = () => {
              if (t.sessionId) transports.delete(t.sessionId);
            };
            await createServer(scopeFromUrl(req.url)).connect(t); // 每会话独立实例（端点绑定系统）
            transport = t;
          } else {
            rpcError(res, -32000, "Bad Request: no valid session id", 400);
            return;
          }
        }
        await transport.handleRequest(req, res, body);
      } catch (e) {
        console.error("[tsm-core] http error:", e);
        if (!res.headersSent) rpcError(res, -32603, String(e), 500);
      }
    })
    .listen(port, "127.0.0.1", () => {
      console.error(`[tsm-core] streamable-http on http://127.0.0.1:${port}/mcp`);
    });
} else if (RUN_AS_MAIN) {
  await createServer().connect(new StdioServerTransport());
  console.error("[tsm-core] stdio ready");
}
