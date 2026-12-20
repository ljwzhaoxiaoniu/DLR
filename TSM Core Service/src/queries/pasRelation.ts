/**
 * get_pas_relation（MCP 工具）—— LE→LE 关系（PAS）：跨 LE JOIN 的依据
 *
 * 入参 from_le_id（必填）+ to_le_id（可选）。
 * 返回每条关系的 relation_name、方向/基数 P、连接键 A（on）、语义注记 S（join 提示）；
 * 当关系在图中存储方向与请求方向相反时，按请求方向翻转 P 并标注 direction="reverse"。
 */
import type { GraphQueries } from "../graph/types.js";

export interface PasRelationView {
  relation_id: string;
  relation_name: string;
  from_le_id: string;
  to_le_id: string;
  /** 相对请求起点（from_le_id）的方向：forward = 存储的 from→to；reverse = 反向读取 */
  direction: "forward" | "reverse";
  /** 连接键（同 AGENTS：use its on / join） */
  A: string;
  on: string;
  /** 语义/连接提示（S；无 S 时回退为 A 的说明） */
  join: string;
  S: string;
  P: {
    forward: { verb: string; cardinality: string };
    reverse: { verb: string; cardinality: string };
  };
}

export async function getPasRelation(
  graph: GraphQueries,
  fromLeId: string,
  toLeId = "",
): Promise<{
  success: boolean;
  from_le_id: string;
  to_le_id: string | null;
  count: number;
  relations: PasRelationView[];
  message?: string;
}> {
  const from = String(fromLeId ?? "").trim();
  const to = String(toLeId ?? "").trim();
  if (!from) {
    return {
      success: false,
      from_le_id: "",
      to_le_id: to || null,
      count: 0,
      relations: [],
      message: "from_le_id is required",
    };
  }
  const rows = await graph.getPasRelations(from, to || undefined);
  const relations: PasRelationView[] = rows.map((r) => {
    const forward = r.from_le_id === from;
    const P = forward
      ? {
          forward: { verb: r.forward_verb, cardinality: r.forward_cardinality },
          reverse: { verb: r.reverse_verb, cardinality: r.reverse_cardinality },
        }
      : {
          forward: { verb: r.reverse_verb, cardinality: r.reverse_cardinality },
          reverse: { verb: r.forward_verb, cardinality: r.forward_cardinality },
        };
    const A = r.a_attribute;
    const S = r.s_semantic;
    return {
      relation_id: r.relation_id,
      relation_name: r.relation_name,
      from_le_id: r.from_le_id,
      to_le_id: r.to_le_id,
      direction: forward ? "forward" : "reverse",
      A,
      on: A,
      join: S || (A ? `Join on ${A}` : "See relation S for join semantics"),
      S,
      P,
    };
  });
  return {
    success: true,
    from_le_id: from,
    to_le_id: to || null,
    count: relations.length,
    relations,
    ...(relations.length
      ? {}
      : {
          message:
            "No direct PAS relation between these LEs; they may need an intermediate LE/bridge. Check get_pe_mapping for both PEs and L1 semantic query for a bridging entity.",
        }),
  };
}
