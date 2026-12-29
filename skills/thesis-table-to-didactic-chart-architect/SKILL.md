---
name: thesis-table-to-didactic-chart-architect
description: >-
  Turn raw CSV, Markdown, or JSON tables plus a thesis claim into an honest, didactic
  chart blueprint. Profiles column types, stats, Tukey outliers, deltas, and Pearson r/R²,
  selects the clearest chart type (CI line, dumbbell, slopegraph, lollipop, OLS scatter,
  small multiples, diverging bar, or waterfall), blocks truncated bar axes, dual-axis
  deception, and rainbow palettes, and writes Action Titles plus APA/IEEE captions. Use
  when asked what chart fits a table or to audit figure honesty. Not for raw SVG renders.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Thesis Data Table to Didactic Chart Blueprint

Readers give a thesis figure **3 seconds**. Stop dumping data into generic defaults — match the **exact visual encoding** to your claim, prove it honestly (Lie Factor `1.00`), and lead with an **Action Title** — **100% offline at $0.00**.


## Universal Execution Modes (BYOK `.env`, Free Fallbacks, or Any MCP)

This portable edition works on **any** agent platform (Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw) with **zero vendor lock-in**. Resolve tools in this priority order:

1. **Connected MCP Server (Optional):** If the user already has Firecrawl MCP, Brave MCP, ElevenLabs MCP, or equivalent standard MCP / built-in agent tools connected, you may call them directly after budget confirmation.
2. **BYOK via `.env` / Environment Variables (Bundled Zero-Dep Runner):** Copy `assets/env-example.txt` to `.env` (or export variables in the shell) and run `scripts/byok-tools.mjs`. Always run `check-env` first so you know which providers are configured without ever reading or printing secret values:

```bash
node scripts/byok-tools.mjs check-env
```

3. **Offline / Manual JSON Mode:** All deterministic calculators in `scripts/` run 100% locally offline if the user supplies their own JSON/CSV/HTML input files.

| Capability | Bundled BYOK Command | Supported `.env` Keys (any 1) | Free Zero-Key Fallback |
| :--- | :--- | :--- | :--- |

## Step 1: Profile the Table & Claim Intent

Supply raw table text (CSV or Markdown pipe table) or JSON rows, your 1-sentence `thesisClaim`, and an optional `proposedChart` to audit (`type`, `yAxisMin`, `hasDualAxis`, `palette`, `title`, `hasErrorBars`). Consult `references/didactic-chart-routing-and-honesty.md` for full routing rules.

## Step 2: Run Optional Offline Architect (Node.js >= 20)

```bash
node scripts/didactic-chart-architect.js --input assets/sample-input.json --out-dir ./chart-blueprint-output
```

Writes:
- `chart-blueprint.md` — Verdict, recommended chart, Action Title, focus/context callouts, and caption
- `table-profile.json` — Column types, mean, median, SD, IQR, outliers, deltas, and Pearson `r` / `R²`
- `honesty-audit.csv` — Ranked honesty & colorblind-accessibility checks with Tufte Lie Factor
- `figure-spec.json` — Drop-in specification ready for **Data Table to Didactic Thesis Figures (SVG & MATLAB)**

## Step 3: Verdict-First Output Format (Anti-Waterfall)

1. **Verdict Line:** `VERDICT: MISLEADING_CHART_BLOCK (52/100) | RECOMMENDED: dumbbell_gap | LIE FACTOR: 2.86`
2. **Top 3 Didactic Fixes:** Exact honesty/clarity issue + concrete upgrade.
3. **Action Title & Journal Caption:** Ready to paste directly above/below your figure.
4. **Saved Artifacts:** `./chart-blueprint-output/chart-blueprint.md`, `table-profile.json`, `honesty-audit.csv`, `figure-spec.json`.

## Guardrails & Boundaries

- **Zero paid calls ($0.00):** Runs completely offline with zero API keys.
- **Zero fabricated stats:** All means, SDs, IQRs, outliers, deltas, and `R²` values come strictly from your supplied table.
- **Approval gate:** Always ask for explicit user approval before overwriting existing blueprint files on disk.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=thesis-table-to-didactic-chart-architect&utm_campaign=skillvault-funnel
