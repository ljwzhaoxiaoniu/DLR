// Generate the birdminidev 74-overturn adjudication audit trail (paper appendix).
// Sources: results/<round>/questions.csv (latest per qid), DETAIL.md defect ledger (类型 tag),
// DETAIL.md §2 typology example lists, sources/sop.md (### When asked: sections and their Expected lines).
import fs from "node:fs";
import path from "node:path";

const SCN = "D:/Code_Proj/DLR Proj/scenarios/birdminidev";
const OUT = "D:/Code_Proj/DLR Proj/docs/paper/bird-adjudication-audit.md";

function parseCsv(text) {
  const rows = [];
  let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; }
        else q = false;
      } else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else if (c === "\r") { /* skip */ }
    else cur += c;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  const head = rows.shift().map(h => h.trim());
  return rows.filter(r => r.length === head.length && r[0] !== "").map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

const r1 = parseCsv(fs.readFileSync(path.join(SCN, "results/1225_2209_unified_r1/questions.csv"), "utf8"));
const fx = parseCsv(fs.readFileSync(path.join(SCN, "results/1226_0000_unified_r1_fix12/questions.csv"), "utf8"));
const latest = new Map();
for (const r of r1) latest.set(r.qid, { ...r, archive: "1225_2209_unified_r1" });
for (const r of fx) latest.set(r.qid, { ...r, archive: "1226_0000_unified_r1_fix12" });

// --- DETAIL.md: per-question defect ledger (题号 | 库 | 判定 | 评定 | 类型 | 问题截 | 裁定摘要) ---
const detail = fs.readFileSync(path.join(SCN, "DETAIL.md"), "utf8");
const defectRows = [];
for (const line of detail.split(/\r?\n/)) {
  const m = line.match(/^\|\s*(q\d+)\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/);
  if (m) defectRows.push({ qid: m[1], db: m[2].trim(), verdict: m[3].trim(), ruling: m[4].trim(), tag: m[5].trim(), problem: m[6].trim(), summary: m[7].trim() });
}

// --- DETAIL.md §2 typology: type name -> example ids (only these qids carry a typology type) ---
const typShown = {
  "计数对象错": "Counting object",
  "文本当数字": "Text-as-number",
  "SQL 优先级": "SQL precedence",
  "join 放大分母": "Join fan-out",
  "时间序列误聚合": "Time-series aggregation",
  "分母基数歧义": "Denominator ambiguity",
  "符号 / 方向": "Sign / direction",
  "条件只做一半": "Half condition",
  "数据缺口 / 样本窗": "Missing partition / sample window",
  "布尔反义": "Boolean inversion",
  "evidence 与 gold 不一致": "Evidence-versus-gold mismatch",
  "并列取值": "Ties",
  "类型 / 维度不匹配": "Type / dimension mismatch",
};
// Table 3 assigns q1404 (a fix12 overturn that post-dates the DETAIL §2 lists) to a new type.
const typOverride = { "1404": "Type / dimension mismatch" };
const typo = {};
{
  const sec = detail.split("### 2. 缺陷的类型学")[1].split("### 3.")[0];
  for (const line of sec.split(/\r?\n/)) {
    const m = line.match(/^\|\s*\**([^|*]+)\**\s*\|([^|]+)\|/);
    if (!m) continue;
    const name = typShown[m[1].trim()];
    if (!name) continue;
    for (const id of (m[2].match(/q\d+/g) || []).map(x => x.replace(/^q/, ""))) (typo[id] = typo[id] || []).push(name);
  }
}
for (const [id, t] of Object.entries(typOverride)) typo[id] = [t];

// --- sop.md: sections, line numbers, Expected lines ---
const sopLines = fs.readFileSync(path.join(SCN, "sources/sop.md"), "utf8").split(/\r?\n/);
const norm = s => s.toLowerCase().replace(/["'“”‘’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const anchors = [];
let cur = null, curDb = "";
sopLines.forEach((line, i) => {
  const dbm = line.match(/^##\s+(.+)$/);
  if (dbm) { curDb = dbm[1].trim(); return; }
  const h = line.match(/^###\s+When asked:\s+"?(.+?)"?\s*$/);
  if (h) { cur = { db: curDb, heading: h[1].trim(), key: norm(h[1]), expected: "", line: i + 1 }; anchors.push(cur); return; }
  const ex = line.match(/Expected\**[：:]\s*(.+)$/);
  if (ex && cur && !cur.expected) cur.expected = ex[1].trim();
});

// Rulings whose L3 section states the answer in prose and carries no `Expected` line.
// The expected value is read from the ruling text; the CSV gold (defective) is NOT used.
const expectedFromRuling = {
  "402": "nil (0%); empty ID list",
  "1500": "empty list",
};

const tagEn = t => t.replace(/数据集问题/g, "dataset issue").replace(/难题/g, "hard question").replace(/\s*·\s*/g, " + ").trim();
const esc = s => (s ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ").slice(0, 220);

const rows = defectRows.map(d => {
  const num = d.qid.replace(/^q/, "");
  const csv = latest.get(num) ?? latest.get(d.qid);
  // Anchor: exact normalized question-text match, then db-local partial match.
  const anchor = (csv && anchors.find(a => a.key === norm(csv.question)))
    ?? anchors.find(a => a.db === d.db && csv && a.key.length > 12 && (norm(csv.question).includes(a.key) || a.key.includes(norm(csv.question))));
  const types = typo[num] ?? [];
  const exp = d.tag === "" ? "" : (anchor?.expected || expectedFromRuling[num] || "");
  return {
    qid: d.qid, db: d.db, verdict: d.verdict.replace(/[⚠️❌✅🔁]/g, "").trim(),
    tag: tagEn(d.tag), type: types.length ? types.join("; ") : "—",
    anchor: anchor ? `sop.md:L${anchor.line}` : "(no section matched)",
    expected: exp, expectedSrc: anchor?.expected ? "expected" : (expectedFromRuling[num] ? "ruling" : "none"),
    archive: csv?.archive ?? "—", summary: d.summary,
  };
});

const tally = (arr, keyFn) => { const o = {}; for (const r of arr) { const k = keyFn(r); o[k] = (o[k] ?? 0) + 1; } return o; };
const byDb = tally(rows, r => r.db);
const byTag = tally(rows, r => r.tag);
const byType = tally(rows, r => r.type);
const typed = rows.filter(r => r.type !== "—");
const unmatched = rows.filter(r => r.anchor.startsWith("(no"));
const expRuling = rows.filter(r => r.expectedSrc === "ruling");
const expNone = rows.filter(r => r.expectedSrc === "none");

let md = "";
md += "# Birdminidev adjudication audit trail (74 overturned rulings)\n\n";
md += "> **Scope.** This appendix lists every question counted as an L3 adjudication overturn in the birdminidev ledger. Each row gives the question id, its scenario database, the source verdict, the ledger tag recorded in `DETAIL.md`, the conflict type where the question is named in the paper's typology (Table 3), the L3 SOP section anchor, the ruling's expected value, the archived trace round, and a ruling summary. It audits the *adjudication record*; the rulings were authored and applied by the authors without an independent blind audit, so the closed-ledger tally measures conformity to those rulings, not independently verified accuracy.\n\n";
md += "**Sources.** `results/1225_2209_unified_r1/questions.csv` and `results/1226_0000_unified_r1_fix12/questions.csv` (latest round per question); `DETAIL.md` defect ledger (verdict and `类型` tag) and §2 typology example lists; `sources/sop.md` section headings and `Expected` lines. Anchors are `sop.md` line numbers in the frozen file.\n\n";
md += `**Overturns by scenario:** ${Object.entries(byDb).map(([k, v]) => `${k} ${v}`).join(", ")}. Total **${rows.length}**.\n\n`;
md += `**Ledger tag (from \`DETAIL.md\`):** ${Object.entries(byTag).map(([k, v]) => `${k} ${v}`).join(" · ")}. The tag is the per-question label the ledger records; it is binary (dataset issue / hard question) and is not the 13-type typology.\n\n`;
md += `**Typology type (Table 3).** ${typed.length} of ${rows.length} overturns are assigned a conflict type: 30 are named in the DETAIL.md §2 example lists and q1404 is assigned by Table 3 (the fix12 overturn post-dates those lists). The remaining ${rows.length - typed.length} carry the ledger tag, the L3 anchor and the ruling, but no typology type; the typology is a paper-level grouping and assigning or withholding a type does not change any per-question ruling.\n\n`;
md += `**Ruling expected.** ${rows.length - expRuling.length - expNone.length} rows carry the \`Expected\` value stated in the question's own L3 section. ${expRuling.length} rows (${expRuling.map(r => r.qid).join(", ")}) are rulings whose section states the answer in prose and has no \`Expected\` line; the expected value is read from the ruling text, and the defective CSV gold is not used.${expNone.length ? ` ${expNone.length} rows have neither (${expNone.map(r => r.qid).join(", ")}).` : ""}\n\n`;
md += "**Time order.** The archive holds no per-question ruling timestamp; the `Archive` column records the round whose trace is the latest record for the question (73 rows rest on the unified single round, 1 on the fix12 second pass).\n\n";
md += "| QID | Scenario | Source verdict | Ledger tag | Typology type | L3 SOP anchor | Ruling expected | Archive | Ruling caliber (summary) |\n";
md += "|---|---|---|---|---|---|---|---|---|\n";
for (const r of rows) {
  md += `| ${r.qid} | ${r.db} | ${esc(r.verdict)} | ${esc(r.tag)} | ${esc(r.type)} | ${r.anchor} | ${esc(r.expected)} | ${r.archive} | ${esc(r.summary)} |\n`;
}
md += "\n## Counts\n\n**By typology type**\n\n| Typology type | Count |\n|---|---:|\n";
for (const [f, c] of Object.entries(byType).sort((a, b) => (a[0] === "—") - (b[0] === "—") || b[1] - a[1])) md += `| ${f === "—" ? "— (not assigned)" : f} | ${c} |\n`;
md += "\n**By scenario**\n\n| Scenario | Count |\n|---|---:|\n";
for (const [f, c] of Object.entries(byDb).sort((a, b) => b[1] - a[1])) md += `| ${f} | ${c} |\n`;

fs.writeFileSync(OUT, md, "utf8");
console.log(`rows=${rows.length} typed=${typed.length} untyped=${rows.length - typed.length} unmatched=${unmatched.length} expFromRuling=${expRuling.length} expNone=${expNone.length}`);
console.log("byTag", JSON.stringify(byTag));
console.log("byDb", JSON.stringify(byDb));
console.log("byType", JSON.stringify(byType));
console.log("unmatched:", unmatched.map(u => u.qid).join(","));