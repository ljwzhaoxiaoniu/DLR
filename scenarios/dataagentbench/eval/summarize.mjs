#!/usr/bin/env node
/**
 * DataAgentBench 跑批聚合：N 轮 pass@k / 两臂对比 / 跨轮回归。
 *
 * 只读原始 run 目录：<arm>/r<N>/<dataset>/query<qid>/<stamp>.../score.json（is_valid）。
 * 每 (dataset, query) 每轮取一个 run（同轮多 run 时取目录名最新者）；非 r<N> 目录
 * （smoke / inc / _infra_invalid / logs / ledger / .locks 等）不参与统计。
 * Pass@1 = 先对每数据集按试验合并算通过率（pooled），再对数据集取宏平均（分层）；
 * pass@k 用无偏估计 1 - C(n-c,k)/C(n,k)（逐题算，再按数据集 → 宏平均）。
 *
 * 用法:
 *   node eval/summarize.mjs summary       [--results <dir>] [--arm base|tuned] [--rounds r1-r5] [--pass-at 1,2,3] [--json]
 *   node eval/summarize.mjs compare-arms  [--results <dir>] [--rounds r1-r5] [--base-dir <dir>] [--tuned-dir <dir>] [--json]
 *   node eval/summarize.mjs compare-runs  --a <dir> --b <dir> [--rounds-a r1-r5] [--rounds-b r1-r5] [--json]
 *
 * <dir> for summary/compare-arms = 场景 results 根（含 base/ 与 tuned/），或直接某个臂目录（含 r<N>/）。
 * <dir> for compare-runs = 臂目录（含 r<N>/，按 --rounds-* 选轮）或单个轮次目录（含 <dataset>/query<qid>/）。
 * --rounds 语法: "all"（默认，全部 r<N>）| "r1-r5" | "r1,r2,r3" | "1-5"。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_RESULTS = path.resolve(HERE, "..", "results");
const ROUND_RE = /^r(\d+)$/;
const QUERY_RE = /^query(\d+)$/i;
const roundNum = (name) => Number(name.slice(1));

// ── args ────────────────────────────────────────────────────────────────
function parseArgs(argv) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) {
      pos.push(a);
      continue;
    }
    const eq = a.indexOf("=");
    if (eq >= 0) {
      flags[a.slice(2, eq)] = a.slice(eq + 1);
    } else if (a === "--json" || a === "--help" || a === "-h") {
      flags[a.replace(/^-+/, "")] = true;
    } else if (i + 1 < argv.length && !argv[i + 1].startsWith("--")) {
      flags[a.slice(2)] = argv[++i];
    } else {
      flags[a.slice(2)] = true;
    }
  }
  return { flags, pos };
}

function fail(msg) {
  console.error(`[ERR] ${msg}`);
  process.exit(1);
}

// ── round discovery ─────────────────────────────────────────────────────
function listRoundDirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && ROUND_RE.test(e.name))
    .map((e) => e.name)
    .sort((a, b) => roundNum(a) - roundNum(b));
}

function selectRounds(spec, avail, where) {
  if (spec === undefined || spec === true || !spec || spec === "all") return avail.slice();
  const out = new Set();
  for (const raw of String(spec).split(",")) {
    const tok = raw.trim();
    if (!tok) continue;
    const range = tok.match(/^r?(\d+)\s*[-–]\s*r?(\d+)$/i);
    if (range) {
      const lo = Number(range[1]);
      const hi = Number(range[2]);
      if (lo > hi) fail(`bad round range "${tok}"`);
      for (let n = lo; n <= hi; n++) {
        const name = `r${n}`;
        if (!avail.includes(name)) fail(`round ${name} (from "${tok}") not found in ${where} (available: ${avail.join(", ") || "none"})`);
        out.add(name);
      }
      continue;
    }
    const one = tok.match(/^r?(\d+)$/i);
    const name = one ? `r${one[1]}` : tok;
    if (!avail.includes(name)) fail(`round "${tok}" not found in ${where} (available: ${avail.join(", ") || "none"})`);
    out.add(name);
  }
  const sel = [...out].sort((a, b) => roundNum(a) - roundNum(b));
  if (!sel.length) fail(`no rounds selected in ${where}`);
  return sel;
}

/** Round sources of a dir: arm dir (has r<N>/ subdirs) or a single round dir. */
function resolveRoundSources(dir, spec) {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) fail(`not a directory: ${dir}`);
  const avail = listRoundDirs(dir);
  if (avail.length) {
    const sel = selectRounds(spec, avail, dir);
    return sel.map((label) => ({ label, dir: path.join(dir, label) }));
  }
  return [{ label: path.basename(dir), dir }];
}

function resolveArmDirs(resultsRoot, armOpt) {
  if (!fs.existsSync(resultsRoot) || !fs.statSync(resultsRoot).isDirectory()) fail(`results dir not found: ${resultsRoot}`);
  const entries = fs.readdirSync(resultsRoot, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  if (armOpt && armOpt !== true) {
    const d = path.join(resultsRoot, armOpt);
    if (!fs.existsSync(d)) fail(`arm dir not found: ${d}`);
    return [{ label: armOpt, dir: d }];
  }
  const arms = ["base", "tuned"].filter((a) => entries.includes(a));
  if (arms.length) return arms.map((a) => ({ label: a, dir: path.join(resultsRoot, a) }));
  if (listRoundDirs(resultsRoot).length) return [{ label: path.basename(resultsRoot), dir: resultsRoot }];
  fail(`no base/tuned arms or r<N> round dirs under ${resultsRoot}`);
}

// ── loading ─────────────────────────────────────────────────────────────
function readValid(scorePath) {
  try {
    const j = JSON.parse(fs.readFileSync(scorePath, "utf8"));
    return j.is_valid === true || j.is_valid === "true";
  } catch {
    return null; // unreadable score.json → not a usable trial
  }
}

function loadRounds(sources) {
  // returns { rounds: [{label, byDataset: Map<ds, Map<qid, {n,c}>>, total, pass}], ignoredDirs }
  const ignored = new Set();
  const rounds = [];
  for (const src of sources) {
    const byDataset = new Map();
    let total = 0;
    let pass = 0;
    for (const ent of fs.readdirSync(src.dir, { withFileTypes: true })) {
      if (!ent.isDirectory()) continue;
      const ds = ent.name;
      if (ds.startsWith(".") || ds.startsWith("_") || ds === "logs" || ds === "ledger") {
        ignored.add(ds);
        continue;
      }
      const dsDir = path.join(src.dir, ds);
      const qDirs = fs
        .readdirSync(dsDir, { withFileTypes: true })
        .filter((e) => e.isDirectory() && QUERY_RE.test(e.name))
        .map((e) => e.name);
      if (!qDirs.length) {
        ignored.add(ds);
        continue;
      }
      for (const qDirName of qDirs) {
        const qid = Number(qDirName.match(QUERY_RE)[1]);
        const qDir = path.join(dsDir, qDirName);
        const runDirs = fs
          .readdirSync(qDir, { withFileTypes: true })
          .filter((e) => e.isDirectory() && fs.existsSync(path.join(qDir, e.name, "score.json")))
          .map((e) => e.name)
          .sort(); // stamp-prefixed names; latest = last
        if (!runDirs.length) continue;
        const ok = readValid(path.join(qDir, runDirs[runDirs.length - 1], "score.json"));
        if (ok === null) continue;
        if (!byDataset.has(ds)) byDataset.set(ds, new Map());
        const qm = byDataset.get(ds);
        const st = qm.get(qid) ?? { n: 0, c: 0 };
        st.n += 1;
        if (ok) st.c += 1;
        qm.set(qid, st);
        total += 1;
        if (ok) pass += 1;
      }
    }
    rounds.push({ label: src.label, byDataset, total, pass });
  }
  return { rounds, ignored: [...ignored].sort() };
}

// ── metrics ─────────────────────────────────────────────────────────────
function passAtK(n, c, k) {
  if (n <= 0 || k > n) return null;
  if (n - c < k) return 1;
  let prod = 1;
  for (let i = 0; i < k; i++) prod *= (n - c - i) / (n - i);
  return 1 - prod;
}

function computeSummary(rounds, { passAt = [1] } = {}) {
  const byDataset = new Map();
  let total = 0;
  let pass = 0;
  for (const r of rounds) {
    for (const [ds, qm] of r.byDataset) {
      if (!byDataset.has(ds)) byDataset.set(ds, new Map());
      const dst = byDataset.get(ds);
      for (const [qid, st] of qm) {
        const cur = dst.get(qid) ?? { n: 0, c: 0 };
        cur.n += st.n;
        cur.c += st.c;
        dst.set(qid, cur);
      }
    }
    total += r.total;
    pass += r.pass;
  }
  const datasets = [...byDataset.keys()].sort();
  let macro1Sum = 0;
  const dsRows = [];
  const failing = [];
  const passKMacro = Object.fromEntries(passAt.map((k) => [k, null]));
  const passKSum = Object.fromEntries(passAt.map((k) => [k, 0]));
  const passKCount = Object.fromEntries(passAt.map((k) => [k, 0]));

  for (const ds of datasets) {
    const qm = byDataset.get(ds);
    let n = 0;
    let c = 0;
    const perK = Object.fromEntries(passAt.map((k) => [k, []]));
    for (const [qid, st] of [...qm.entries()].sort((a, b) => a[0] - b[0])) {
      n += st.n;
      c += st.c;
      if (st.c < st.n) failing.push({ dataset: ds, query: qid, pass: st.c, trials: st.n, rate: st.n ? st.c / st.n : 0 });
      for (const k of passAt) {
        const p = passAtK(st.n, st.c, k);
        if (p !== null) perK[k].push(p);
      }
    }
    const p1 = n ? c / n : 0;
    macro1Sum += p1;
    const row = { dataset: ds, queries: qm.size, trials: n, pass: c, pass1: p1, pass_at: {} };
    for (const k of passAt) {
      if (perK[k].length) {
        const v = perK[k].reduce((a, b) => a + b, 0) / perK[k].length;
        row.pass_at[k] = v;
        passKSum[k] += v;
        passKCount[k] += 1;
      }
    }
    dsRows.push(row);
  }
  const macro1 = datasets.length ? macro1Sum / datasets.length : 0;
  for (const k of passAt) passKMacro[k] = passKCount[k] ? passKSum[k] / passKCount[k] : null;
  return {
    datasets: dsRows,
    queries: dsRows.reduce((a, r) => a + r.queries, 0),
    trials: total,
    pass,
    raw_rate: total ? pass / total : 0,
    macro_pass1: macro1,
    pass_at: Object.fromEntries(passAt.map((k) => [`pass@${k}`, passKMacro[k]])),
    failing,
  };
}

function fmt(n, digits = 4) {
  return typeof n === "number" && Number.isFinite(n) ? n.toFixed(digits) : "n/a";
}

function roundsSummary(rounds) {
  const perRound = rounds.map((r) => {
    const s = computeSummary([r], { passAt: [1] });
    return { round: r.label, trials: r.total, pass: r.pass, macro_pass1: s.macro_pass1 };
  });
  return perRound;
}

function printSummary(label, rounds, summary, passAt) {
  const rs = rounds.map((r) => r.label);
  console.log(`\n== ${label} · rounds ${rs.join(",")} · ${summary.queries} queries · ${summary.trials} trials ==`);
  console.log(`macro Pass@1: ${fmt(summary.macro_pass1)} (stratified mean over ${summary.datasets.length} datasets)`);
  console.log(`raw:          ${summary.pass}/${summary.trials} = ${fmt(summary.raw_rate)}`);
  const ks = [...new Set(passAt)].sort((a, b) => a - b);
  if (ks.some((k) => k !== 1)) {
    console.log(`pass@k:       ${ks.map((k) => `pass@${k}=${fmt(summary.pass_at[`pass@${k}`])}`).join(" · ")}`);
  }
  const per = roundsSummary(rounds);
  console.log("per-round:    " + per.map((r) => `${r.round} macro=${fmt(r.macro_pass1)} (${r.pass}/${r.trials})`).join(" · "));
  console.log("");
  const w = Math.max(7, ...summary.datasets.map((r) => r.dataset.length));
  console.log(`${"dataset".padEnd(w)}  queries  trials  pass   Pass@1`);
  for (const r of summary.datasets) {
    console.log(`${r.dataset.padEnd(w)}  ${String(r.queries).padStart(7)}  ${String(r.trials).padStart(6)}  ${String(r.pass).padStart(5)}  ${fmt(r.pass1)}`);
  }
  if (summary.failing.length) {
    console.log(`\nfailing queries (${summary.failing.length}):`);
    for (const f of summary.failing) console.log(`  ${f.dataset}:${f.query}  ${f.pass}/${f.trials}`);
  }
}

// ── commands ────────────────────────────────────────────────────────────
function parsePassAt(spec) {
  if (spec === undefined || spec === true) return [1];
  if (spec === "all") return [1, 2, 3, 4, 5];
  const ks = String(spec)
    .split(",")
    .map((x) => Number(x.trim()))
    .filter((n) => Number.isInteger(n) && n >= 1);
  if (!ks.length) fail(`bad --pass-at: ${spec}`);
  return [...new Set([1, ...ks])].sort((a, b) => a - b);
}

function cmdSummary(flags) {
  const resultsRoot = path.resolve(flags.results && flags.results !== true ? flags.results : DEFAULT_RESULTS);
  const armOpt = typeof flags.arm === "string" ? flags.arm : undefined;
  const passAt = parsePassAt(flags["pass-at"]);
  const arms = resolveArmDirs(resultsRoot, armOpt);
  const out = [];
  for (const arm of arms) {
    const sources = resolveRoundSources(arm.dir, flags.rounds);
    const { rounds, ignored } = loadRounds(sources);
    const summary = computeSummary(rounds, { passAt });
    const roundsUsed = rounds.map((r) => r.label);
    if (flags.json) {
      out.push({ arm: arm.label, rounds: roundsUsed, ...summary, per_round: roundsSummary(rounds), ignored_dirs: ignored });
    } else {
      printSummary(arm.label, rounds, summary, passAt);
      if (ignored.length) console.log(`(ignored non-round dirs: ${ignored.join(", ")})`);
    }
  }
  if (flags.json) console.log(JSON.stringify(out.length === 1 ? out[0] : out, null, 2));
}

function queryRates(rounds) {
  const m = new Map(); // "dataset:qid" -> {dataset, query, n, c}
  for (const r of rounds) {
    for (const [ds, qm] of r.byDataset) {
      for (const [qid, st] of qm) {
        const key = `${ds}:${qid}`;
        const cur = m.get(key) ?? { dataset: ds, query: qid, n: 0, c: 0 };
        cur.n += st.n;
        cur.c += st.c;
        m.set(key, cur);
      }
    }
  }
  for (const v of m.values()) v.rate = v.n ? v.c / v.n : 0;
  return m;
}

function cmdCompareArms(flags) {
  const resultsRoot = path.resolve(flags.results && flags.results !== true ? flags.results : DEFAULT_RESULTS);
  const baseDir = path.resolve(typeof flags["base-dir"] === "string" ? flags["base-dir"] : path.join(resultsRoot, "base"));
  const tunedDir = path.resolve(typeof flags["tuned-dir"] === "string" ? flags["tuned-dir"] : path.join(resultsRoot, "tuned"));
  for (const [name, d] of [["base", baseDir], ["tuned", tunedDir]]) {
    if (!fs.existsSync(d)) fail(`--${name}-dir not found: ${d}`);
  }
  const baseRounds = loadRounds(resolveRoundSources(baseDir, flags.rounds));
  const tunedRounds = loadRounds(resolveRoundSources(tunedDir, flags.rounds));
  const baseS = computeSummary(baseRounds.rounds, { passAt: [1] });
  const tunedS = computeSummary(tunedRounds.rounds, { passAt: [1] });
  const bRates = queryRates(baseRounds.rounds);
  const tRates = queryRates(tunedRounds.rounds);
  const keys = [...new Set([...bRates.keys(), ...tRates.keys()])].sort((a, b) => {
    const [da, qa] = a.split(":");
    const [db, qb] = b.split(":");
    return da.localeCompare(db) || Number(qa) - Number(qb);
  });
  const improved = [];
  const regressed = [];
  for (const k of keys) {
    const b = bRates.get(k);
    const t = tRates.get(k);
    const br = b ? b.rate : null;
    const tr = t ? t.rate : null;
    if (br === null || tr === null) continue;
    if (tr > br) improved.push({ key: k, base: br, tuned: tr, delta: tr - br });
    else if (tr < br) regressed.push({ key: k, base: br, tuned: tr, delta: tr - br });
  }
  improved.sort((a, b) => b.delta - a.delta);
  regressed.sort((a, b) => a.delta - b.delta);

  const dsMap = new Map();
  for (const r of baseS.datasets) dsMap.set(r.dataset, { dataset: r.dataset, base: r, tuned: null });
  for (const r of tunedS.datasets) {
    if (!dsMap.has(r.dataset)) dsMap.set(r.dataset, { dataset: r.dataset, base: null, tuned: null });
    dsMap.get(r.dataset).tuned = r;
  }
  const dsRows = [...dsMap.values()].sort((a, b) => a.dataset.localeCompare(b.dataset)).map((x) => ({
    dataset: x.dataset,
    queries: (x.base?.queries ?? x.tuned.queries),
    base_pass1: x.base?.pass1 ?? null,
    tuned_pass1: x.tuned?.pass1 ?? null,
    delta_pass1: x.base && x.tuned ? x.tuned.pass1 - x.base.pass1 : null,
    base_pass: x.base?.pass ?? null,
    base_trials: x.base?.trials ?? null,
    tuned_pass: x.tuned?.pass ?? null,
    tuned_trials: x.tuned?.trials ?? null,
  }));

  if (flags.json) {
    console.log(
      JSON.stringify(
        {
          base: { rounds: baseRounds.rounds.map((r) => r.label), macro_pass1: baseS.macro_pass1, raw: baseS.raw_rate, pass: baseS.pass, trials: baseS.trials },
          tuned: { rounds: tunedRounds.rounds.map((r) => r.label), macro_pass1: tunedS.macro_pass1, raw: tunedS.raw_rate, pass: tunedS.pass, trials: tunedS.trials },
          datasets: dsRows,
          improved,
          regressed,
        },
        null,
        2,
      ),
    );
    return;
  }
  console.log(`base  (${baseRounds.rounds.map((r) => r.label).join(",")}): macro Pass@1 = ${fmt(baseS.macro_pass1)} · raw ${baseS.pass}/${baseS.trials} (${fmt(baseS.raw_rate)})`);
  console.log(`tuned (${tunedRounds.rounds.map((r) => r.label).join(",")}): macro Pass@1 = ${fmt(tunedS.macro_pass1)} · raw ${tunedS.pass}/${tunedS.trials} (${fmt(tunedS.raw_rate)})`);
  console.log(`delta: macro ${fmt(tunedS.macro_pass1 - baseS.macro_pass1, 4)} · raw ${fmt(tunedS.raw_rate - baseS.raw_rate, 4)}`);
  console.log("");
  const w = Math.max(7, ...dsRows.map((r) => r.dataset.length));
  console.log(`${"dataset".padEnd(w)}  queries  base Pass@1  tuned Pass@1  delta`);
  for (const r of dsRows) {
    console.log(
      `${r.dataset.padEnd(w)}  ${String(r.queries).padStart(7)}  ${fmt(r.base_pass1).padStart(12)}  ${fmt(r.tuned_pass1).padStart(13)}  ${(r.delta_pass1 >= 0 ? "+" : "") + fmt(r.delta_pass1)}`,
    );
  }
  console.log(`\nimproved queries (tuned > base) [${improved.length}]:`);
  for (const x of improved) console.log(`  ${x.key}  ${x.base.toFixed(2)} -> ${x.tuned.toFixed(2)}  (${x.delta >= 0 ? "+" : ""}${x.delta.toFixed(2)})`);
  console.log(`regressed queries (tuned < base) [${regressed.length}]:`);
  for (const x of regressed) console.log(`  ${x.key}  ${x.base.toFixed(2)} -> ${x.tuned.toFixed(2)}  (${x.delta.toFixed(2)})`);
}

function cmdCompareRuns(flags) {
  if (!flags.a || flags.a === true || !flags.b || flags.b === true) fail("compare-runs requires --a <dir> --b <dir>");
  const aDir = path.resolve(flags.a);
  const bDir = path.resolve(flags.b);
  const aRounds = loadRounds(resolveRoundSources(aDir, flags["rounds-a"]));
  const bRounds = loadRounds(resolveRoundSources(bDir, flags["rounds-b"]));
  const aS = computeSummary(aRounds.rounds, { passAt: [1] });
  const bS = computeSummary(bRounds.rounds, { passAt: [1] });
  const aRates = queryRates(aRounds.rounds);
  const bRates = queryRates(bRounds.rounds);
  const keys = [...new Set([...aRates.keys(), ...bRates.keys()])].sort((a, b) => {
    const [da, qa] = a.split(":");
    const [db, qb] = b.split(":");
    return da.localeCompare(db) || Number(qa) - Number(qb);
  });
  const regressions = [];
  const improvements = [];
  for (const k of keys) {
    const x = aRates.get(k);
    const y = bRates.get(k);
    if (!x || !y) continue;
    const d = y.rate - x.rate;
    if (d < 0) regressions.push({ key: k, a: x.rate, b: y.rate, delta: d });
    else if (d > 0) improvements.push({ key: k, a: x.rate, b: y.rate, delta: d });
  }
  regressions.sort((x, y) => x.delta - y.delta);
  improvements.sort((x, y) => y.delta - x.delta);

  const dsMap = new Map();
  for (const r of aS.datasets) dsMap.set(r.dataset, { a: r, b: null, dataset: r.dataset });
  for (const r of bS.datasets) {
    if (!dsMap.has(r.dataset)) dsMap.set(r.dataset, { a: null, b: null, dataset: r.dataset });
    dsMap.get(r.dataset).b = r;
  }
  const dsRows = [...dsMap.values()].sort((x, y) => x.dataset.localeCompare(y.dataset)).map((x) => ({
    dataset: x.dataset,
    queries: x.a?.queries ?? x.b.queries,
    a_pass1: x.a?.pass1 ?? null,
    b_pass1: x.b?.pass1 ?? null,
    delta_pass1: x.a && x.b ? x.b.pass1 - x.a.pass1 : null,
  }));

  if (flags.json) {
    console.log(
      JSON.stringify(
        {
          a: { dir: aDir, rounds: aRounds.rounds.map((r) => r.label), macro_pass1: aS.macro_pass1, raw: aS.raw_rate, pass: aS.pass, trials: aS.trials },
          b: { dir: bDir, rounds: bRounds.rounds.map((r) => r.label), macro_pass1: bS.macro_pass1, raw: bS.raw_rate, pass: bS.pass, trials: bS.trials },
          datasets: dsRows,
          regressions,
          improvements,
        },
        null,
        2,
      ),
    );
    return;
  }
  console.log(`A ${aDir} (${aRounds.rounds.map((r) => r.label).join(",")}): macro Pass@1 = ${fmt(aS.macro_pass1)} · raw ${aS.pass}/${aS.trials} (${fmt(aS.raw_rate)})`);
  console.log(`B ${bDir} (${bRounds.rounds.map((r) => r.label).join(",")}): macro Pass@1 = ${fmt(bS.macro_pass1)} · raw ${bS.pass}/${bS.trials} (${fmt(bS.raw_rate)})`);
  console.log(`delta (B - A): macro ${fmt(bS.macro_pass1 - aS.macro_pass1)} · raw ${fmt(bS.raw_rate - aS.raw_rate)}`);
  console.log("");
  const w = Math.max(7, ...dsRows.map((r) => r.dataset.length));
  console.log(`${"dataset".padEnd(w)}  A Pass@1  B Pass@1  delta`);
  for (const r of dsRows) {
    console.log(`${r.dataset.padEnd(w)}  ${fmt(r.a_pass1).padStart(8)}  ${fmt(r.b_pass1).padStart(8)}  ${((r.delta_pass1 >= 0 ? "+" : "") + fmt(r.delta_pass1)).padStart(6)}`);
  }
  console.log(`\nregressions (B < A) [${regressions.length}]:`);
  for (const x of regressions) console.log(`  ${x.key}  ${x.a.toFixed(2)} -> ${x.b.toFixed(2)}  (${x.delta.toFixed(2)})`);
  console.log(`improvements (B > A) [${improvements.length}]:`);
  for (const x of improvements) console.log(`  ${x.key}  ${x.a.toFixed(2)} -> ${x.b.toFixed(2)}  (+${x.delta.toFixed(2)})`);
}

// ── main ────────────────────────────────────────────────────────────────
const { flags, pos } = parseArgs(process.argv.slice(2));
const cmd = pos[0] ?? "summary";
if (flags.help || flags.h || cmd === "help" || cmd === "--help") {
  console.log(`Usage:
  node eval/summarize.mjs summary       [--results <dir>] [--arm base|tuned] [--rounds r1-r5] [--pass-at 1,2,3] [--json]
  node eval/summarize.mjs compare-arms  [--results <dir>] [--rounds r1-r5] [--base-dir <dir>] [--tuned-dir <dir>] [--json]
  node eval/summarize.mjs compare-runs  --a <dir> --b <dir> [--rounds-a r1-r5] [--rounds-b r1-r5] [--json]`);
  process.exit(0);
}
switch (cmd) {
  case "summary":
    cmdSummary(flags);
    break;
  case "compare-arms":
    cmdCompareArms(flags);
    break;
  case "compare-runs":
    cmdCompareRuns(flags);
    break;
  default:
    fail(`unknown command: ${cmd} (expected summary | compare-arms | compare-runs)`);
}
