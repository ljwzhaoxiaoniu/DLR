// Drift guard for the scenario-local copy of sessionlog.mjs.
//
// scenarios/cloudopsbench/eval/sessionlog.mjs is an inlined copy of
// DSH-based Agent Service/dsh-tsm-eval/lib/sessionlog.mjs (so the scenario package stays
// self-contained under npm). This script verifies:
//   1) the copy's normalized body (CRLF -> LF, comment header stripped) matches the recorded
//      body_sha256 in sessionlog.sync.json — works even when the upstream checkout is absent;
//   2) when the upstream file exists in the repo, the copy body equals the upstream body.
//
// Usage: node check-sessionlog-sync.mjs [--quiet] [--update]
//   --update  verify copy == upstream (or copy alone when upstream is absent) and rewrite the
//             recorded body_sha256 (run this after syncing the copy intentionally).
// Exit: 0 ok / 1 drift (mismatch).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "..", "..", "..");
const COPY = path.join(HERE, "sessionlog.mjs");
const UPSTREAM = path.join(REPO_ROOT, "DSH-based Agent Service", "dsh-tsm-eval", "lib", "sessionlog.mjs");
const SYNC = path.join(HERE, "sessionlog.sync.json");

const quiet = process.argv.includes("--quiet");
const update = process.argv.includes("--update");

const bodyOf = (text) => {
  const t = text.replace(/\r\n/g, "\n");
  const i = t.search(/^import /m);
  return i >= 0 ? t.slice(i) : t;
};
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");

const copyBody = bodyOf(fs.readFileSync(COPY, "utf8"));
const copyHash = sha(copyBody);
const hasUpstream = fs.existsSync(UPSTREAM);
const upstreamBody = hasUpstream ? bodyOf(fs.readFileSync(UPSTREAM, "utf8")) : null;
const upstreamHash = hasUpstream ? sha(upstreamBody) : null;

if (update) {
  if (hasUpstream && copyHash !== upstreamHash) {
    console.error(`[ERR] copy != upstream — sync scenarios/cloudopsbench/eval/sessionlog.mjs from ${UPSTREAM} first`);
    console.error(`      copy=${copyHash} upstream=${upstreamHash}`);
    process.exit(1);
  }
  const next = {
    copy: "scenarios/cloudopsbench/eval/sessionlog.mjs",
    upstream: "DSH-based Agent Service/dsh-tsm-eval/lib/sessionlog.mjs",
    body_sha256: copyHash,
  };
  fs.writeFileSync(SYNC, JSON.stringify(next, null, 2) + "\n");
  console.log(`[ok] recorded body_sha256=${copyHash}`);
  process.exit(0);
}

const recorded = JSON.parse(fs.readFileSync(SYNC, "utf8")).body_sha256;
const fail = (msg) => {
  console.error(`[ERR] ${msg}`);
  process.exit(1);
};

if (copyHash !== recorded) {
  fail(`sessionlog.mjs body changed vs recorded hash\n  recorded=${recorded}\n  copy    =${copyHash}\n  if the change is intentional: sync from upstream (or run --update after verifying)`);
}
if (hasUpstream && copyHash !== upstreamHash) {
  fail(`sessionlog.mjs drifted from upstream copy (${UPSTREAM})\n  copy    =${copyHash}\n  upstream=${upstreamHash}\n  re-copy the upstream file (body only) and run: node ${path.relative(REPO_ROOT, SYNC).replace(/\\/g, "/")} --update`);
}
if (!quiet) {
  console.log(`[ok] sessionlog.mjs body matches ${hasUpstream ? "upstream" : "recorded hash"} (${copyHash.slice(0, 16)}…)`);
}
