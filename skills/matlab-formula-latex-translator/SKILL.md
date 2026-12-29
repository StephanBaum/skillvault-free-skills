---
name: matlab-formula-latex-translator
description: >-
  Convert mathematical formulas bidirectionally between MATLAB/Octave code and
  numbered publication LaTeX equations while automatically extracting variables into
  a thesis Nomenclature or List of Symbols table with SI units. Handles Greek letters,
  balanced fractions, powers, subscripts, roots, exponentials, logarithms, and
  element-wise vectorization (.*, ./, .^). Use when the user asks to turn MATLAB
  formulas into LaTeX, convert LaTeX equations into MATLAB or Octave code, or build a
  list of symbols and units for a paper or thesis. Not for proving theorems or running
  numerical ODE simulations.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.0.0
---

# MATLAB Formula to LaTeX & Nomenclature Builder

Stop hand-typing equations from `.m` scripts into Overleaf and introducing silent sign or exponent typos. Convert formulas **both ways** and generate a ready-to-paste **List of Symbols** — **100% offline at $0.00**.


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

## Step 1: Select Conversion Direction

1. **`matlab_to_latex`**: Turns MATLAB/Octave assignments (e.g. `F_d = 0.5 .* rho .* C_d .* A .* v.^2`) into numbered `\begin{equation} ... \label{eq:...}\end{equation}` blocks.
2. **`latex_to_matlab`**: Turns LaTeX equations (e.g. `\frac{-b + \sqrt{b^2 - 4 a c}}{2 a}`) into vectorized, GNU Octave-compatible MATLAB code using `.*`, `./`, and `.^`.
3. **`bidirectional`**: Runs both directions in one batch so your manuscript and simulation script stay synchronized.

Read `references/conversion-and-nomenclature-rules.md` for full Greek mapping, subscript formatting, implicit multiplication, and SI symbol conventions.

## Step 2: Run Optional Offline Bridge (Node.js >= 20)

```bash
node scripts/matlab-latex-bridge.js --input assets/sample-input.json --out-dir ./latex-bridge-output
```

Writes:
- `translation-brief.md` — Verdict, converted equations side-by-side, and nomenclature gaps
- `equations.tex` — Numbered LaTeX `\begin{equation}` blocks with labels
- `vectorized_model.m` — Vectorized, Octave-compatible MATLAB script
- `nomenclature-table.tex` — Ready-to-paste LaTeX `longtable` List of Symbols
- `bridge-report.json` — Structured machine-readable conversion report

## Step 3: Verdict-First Output Format (Anti-Waterfall)

1. **Verdict Line:** `VERDICT: TRANSLATION_READY | EQUATIONS: 3 | SYMBOLS: 11 | MISSING UNITS: 0`
2. **Top 3 Review Highlights:** Any degree-mode note (`sind`/`cosd`), implicit-multiplication assumption, or `[NEEDS_UNIT]` gap.
3. **Drop-In Equations:** Numbered LaTeX or vectorized MATLAB ready to paste immediately.
4. **Saved Artifacts:** `./latex-bridge-output/translation-brief.md`, `equations.tex`, `vectorized_model.m`, `nomenclature-table.tex`, `bridge-report.json`.

## Guardrails & Boundaries

- **Zero paid calls ($0.00):** Runs entirely in chat or offline Node.js with zero API keys.
- **Honest units only:** Never guess physical units or symbol definitions — always mark unknown entries as `[NEEDS_UNIT]` and `[NEEDS_DESC]`.
- **Approval gate:** Always ask for explicit user approval before overwriting existing `.tex` or `.m` files on disk.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=matlab-formula-latex-translator&utm_campaign=skillvault-funnel
