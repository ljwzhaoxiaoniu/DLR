# Paper workspace — TSM / DLR (arXiv)

Working directory for the arXiv manuscript on **TSM (Three-Level Semantic Modeling)** and **DLR (Decoupled Logic Representation)**.

Status: archival preprint / provenance release — frozen 2026-12-27; revised 2026-12-29 (editorial wording, run provenance, §6.6 modeling-effort accounting; no result numbers changed) — public record; not a venue submission.

## Layout

| Path | Purpose |
|---|---|
| [outline.md](outline.md) | Working outline: title, abstract, contributions, sections, planned figures/tables |
| [paper-argument-map.md](paper-argument-map.md) | Paper argument map: title & thesis, research questions, contributions with formal definitions and claim boundaries, experiment roles, priorities |
| [manuscript.md](manuscript.md) | First full draft (Markdown, English): abstract, §1–§9, Tables 1–8, figure placeholders — follows the argument map |
| [claims-evidence.md](claims-evidence.md) | Claim → evidence ledger; every numeric claim must point to a scenario result or archived artifact |
| `figures/` | Figure sources and exports (SVG/PDF); see `figures/README.md` |
| [refs.bib](refs.bib) | BibTeX entries for the citation keys used in `manuscript.md` (Appendix B) |

## Rules

- The manuscript is in English; planning notes may be bilingual.
- Every reported number must be reproducible from a scenario package or a committed/archived artifact — no hand-typed best-round numbers.
- Label the setting honestly: sanctioned inputs only vs tuned / beyond-hint knowledge must be distinguished (see `ucbepic/DataAgentBench#186`).
- Keep terminology stable: L1 = `dlr` (data-source level), L2 = `consensus` (domain consensus), L3 = `sop` (business logic / SOP).
