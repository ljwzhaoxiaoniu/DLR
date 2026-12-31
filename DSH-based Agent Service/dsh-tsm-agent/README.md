---
description: "dsh bundle for TSM / DLR: MCP semantic gateway to tsm-core-dlr, the scenario-independent paradigm skill, the TSM status overlay, and the agent rules (AGENTS.md)."
kind: "package-bundle"
---

# dsh-tsm-agent

English | [中文](README.zh.md)

## Summary

`dsh-tsm-agent` wires a dsh profile to a running **TSM Core Service** (`tsm-core-dlr`) and adds the scenario-independent `paradigm` skill, a Web status overlay, and the agent rules (`AGENTS.md`). It contributes two top-level rows — `mcp-semantic-core` (MCP client for `http://127.0.0.1:28795/mcp`, streamable HTTP) and `dlr-status` (overlay) — and one agent preset, `preset-dlr` (persona, AGENTS.md instruction loader, skills, compaction). The semantic backend is the **separate package `tsm-core-dlr`** (declared as a dependency, so installing this bundle installs it too); the scenario content comes from a separate, optional `tsm-scenario-*` package or a path. L3 SOP is delivered by index retrieval (`dlr_search_sop`), so no L3 skill ships with the package.

## Table of Contents

- [Use this package](#use-this-package)
- [Understand the implementation](#understand-the-implementation)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)
- [Dev Note](#dev-note)

-----

<a id="use-this-package"></a>
## Use this package

Install once per profile. The recommended path is the Harness **Plugin Manager** (Settings → Plugins → install bundle) or the agent-side `plugin_manager` tool with `install_bundle` — both perform package installation **and** bundle selection. The CLI equivalent installs the package only; the bundle must then be selected (Plugin Manager toggle, or by listing it in the profile's `dsh.profile.bundles`):

```bash
dsh plugin --profile web add dsh-tsm-agent                              # from npm (pulls tsm-core-dlr with it)
dsh plugin --profile web add "<repo>/DSH-based Agent Service/dsh-tsm-agent"   # or from a local checkout
# then select/enable the bundle — installing alone does not select it
```

**Dependencies.** One hard dependency, optional companions:

| Package | Relation | Note |
|---|---|---|
| `tsm-core-dlr` | **Hard dependency** — declared in `dependencies`, so installing this bundle installs it too; the MCP row refuses activation while its service is not running | Ships native deps (~200 MB); the service itself must be started separately (below) |
| `tsm-scenario-birdmini`, `tsm-scenario-cloudopsbench`, `tsm-scenario-bizagentbench`, `tsm-scenario-dataagentbench` | Optional | Scenario content the service serves (`dlr` / `dlr-state` / `dlr-state` / `dlr-v2` shapes respectively); install whichever fits and set `TSM_SCENARIO=<package>` (or point it at your own scenario). The bundle itself is scenario-independent |
| `dsh-tsm-eval` | Optional | Benchmark eval harness (run / judge / report); not needed for regular Q&A |

Start the semantic backend first — the MCP row refuses activation when it cannot connect:

```bash
bash "DSH-based Agent Service/scripts/start_backend.sh"    # in a repo checkout: Neo4j + TS MCP server (:28795)
bash "DSH-based Agent Service/dsh_dlr/run_web.sh"
```

From an npm-only install (no checkout), the same service ships as the `tsm` CLI — `npm i -g tsm-core-dlr && tsm serve --http 28795` (first run also needs `tsm fetch-model` and a `tsm build` over an installed scenario).

The MCP endpoint defaults to `http://127.0.0.1:28795/mcp` and can be overridden with the `TSM_MCP_URL` environment variable. The MCP row is **top-level**, so it also serves headless runs (presets are not available under `--profile headless`); `preset-dlr` shapes the interactive sessions that select it.

Rows the bundle contributes:

| Row | Layer | Purpose |
|---|---|---|
| `mcp-semantic-core` | top-level | MCP client → `http://127.0.0.1:28795/mcp` (streamable HTTP), `toolCallTimeoutMs: 60000`, `failOnStartupError: true`, reconnect up to 3 attempts |
| `dlr-status` | top-level | Web overlay: backend health + semantic-asset counts (browser half: `lib/client.js`, reads the service's `/status`) |
| `preset-dlr` | agent preset | persona (semantic business assistant) · `AGENTS.md` instruction loader · filesystem skills · `skill` tool · compaction (group with `isolate`) |

The tool surface behind the gateway follows the scenario profile (derived from the PE kinds in the L1 YAML):

- **table / mixed profile** (unified `dlr-v2` with table PE, e.g. BIRD mini-dev, DataAgentBench) — 8 tools: `dlr_semantic_query` · `dlr_search_consensus` · `dlr_search_sop` · `get_pe_mapping` · `get_pas_relation` · `get_le_attrs` · `get_full_data_info` · `execute_sql` (a scenario's `excludeTools` may trim further, e.g. DataAgentBench excludes `execute_sql`)
- **state profile** (the unified template's state PE; old `dlr-state` is a read alias — e.g. Cloud-OpsBench / BizAgentBench) — 3 tools: `state_model_query` · `dlr_search_consensus` · `dlr_search_sop`
- **v1 `dlr`** (legacy template) — 7 tools: the 8 above without `get_pas_relation`

<a id="understand-the-implementation"></a>
## Understand the implementation

- `cordis.patch.yml` — all three rows above: the two top-level rows (MCP gateway + status overlay) plus `preset-dlr` (merged from the former `presets/dlr.patch.yml` to satisfy the plugin store's single-string `dsh.bundle.patch` check; the `isolate` realm on the compaction group is required by preset services — "Preset services require isolate realms").
- `skills/paradigm/SKILL.md` — paradigm cognition (TSM three levels; DLR structure: LE / PE / anchors and joins); scenario-independent, loaded on demand.
- `lib/index.js` — node half: exposes the packaged `skills/` directory as `DLR_SKILLS_DIR` at boot; `lib/client.js` — browser half for the overlay.
- Layering: bundle patch → profile `cordis.patch.yml` → `$DSH_HOME/cordis.patch.yml` → `--patch` (highest). Consumer-local policy — disabled plugins, model choice, default preset, directory-picker fixes — lives in `--patch` layers (`dsh_dlr/dsh.patch.yml`, `dsh_dlr/dsh-web.patch.yml`), not in this package.

<a id="model-experience"></a>
## Model Experience

Tools register as `mcp__semantic-core__<tool>` (the `dlr` surface below; `dlr-v2` adds `get_pas_relation`, `dlr-state` swaps the surface to `state_model_query` + L2/L3):

| Tool | Purpose |
|---|---|
| `dlr_semantic_query` | L1 recall: which business entities (LE) the question is about |
| `get_pe_mapping` / `get_le_attrs` | second hop: physical view columns, ARCS, `database_url` |
| `get_pas_relation` | (`dlr-v2` only) LE-to-LE PAS relation: direction/cardinality, join key (`on`), semantic hint |
| `dlr_search_consensus` | L2 domain-consensus entries (terms → columns / values) |
| `dlr_search_sop` | L3: retrieval of the per-question clause, if one exists |
| `get_full_data_info` | drill-down to physical columns outside the modeled view |
| `execute_sql` | run read-only SQL against the dataset (subprocess, 20 s hard timeout) |

<a id="known-limitations-and-deferred-work"></a>
## Known Limitations and Deferred Work

- The bundle depends on `tsm-core-dlr` (installing it pulls the service package and its native dependencies, ~200 MB). The service still has to be **started** separately (`tsm serve --http 28795`, or `scripts/start_backend.sh` in a checkout) — bundle activation fails loudly (`failOnStartupError: true`) when the MCP endpoint is unreachable.
- dsh is alpha; this package is verified against `@deepseek-ai/dsh@0.4.0-rc.2` (profile composition, referenced plugin packages, the client-half contract and headless `--json` were all checked; a bird smoke question ran end-to-end on 2027-01-01). The 500-question benchmark run predates that verification and was produced on `0.1.7-alpha.1` — **results were not re-run**. Re-check patch rows with `--dump-config` after any upgrade. dsh ≥0.4 speaks the Messages API: the endpoint must be a Messages-compatible root (`DEEPSEEK_BASE_URL=https://api.deepseek.com/anthropic`; the OpenAI root returns HTTP 404).
- The semantic backend is out of scope: without it, activation fails (`failOnStartupError: true`).
- Default model and API credentials are profile-level concerns (`dsh_dlr/` patches + `.env`), not part of the bundle.

<a id="dev-note"></a>
## Dev Note

Patch rows merge by `id`, and a `config` block replaces wholesale on override — restate any field you want to keep. Unmatched ids only warn, so verify edits with `dsh --profile web --dump-config`.

`preset-dlr` reads its skills directory from `DLR_SKILLS_DIR`, which this bundle's node half sets at boot (derived from the package location, never a machine-specific path); launchers may override it. Keep the `dlr-status` row enabled if you rely on `preset-dlr`'s skill loading, or set the variable yourself.

The repository carries the `dsh-plugin` GitHub topic for the DSH plugin directory (deepseek1024.com / 1024 Store); the directory lists the package via its static validation (`dsh.bundle.patch` + committed patch files), and the package is published on npm (`dsh-tsm-agent@0.2.6`). Install straight from npm: `dsh plugin --profile <p> add dsh-tsm-agent` (the directory page's auto-populated install command depends on an upstream crawler that is currently stalled).
