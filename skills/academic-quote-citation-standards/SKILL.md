---
name: academic-quote-citation-standards
description: >-
  Audit direct quotes, block-quote thresholds, pinpoint locators, and reference lists
  against APA 7, MLA 9, Chicago 17, IEEE, and Harvard rules offline. Catches APA 6-to-7
  traps, MLA 9 punctuation errors, IEEE bracket bounds, missing quote page numbers,
  orphan citations, uncited references, and author-year mismatches with BibTeX export.
  Use when the user asks to check quote standards, audit APA/MLA/Chicago/IEEE citations,
  or match references. Not for verifying claim support or inventing bibliographic data.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Academic Quote & Citation Standards Checker

Catch formatting mistakes, missing page locators, deprecated DOI links, and orphan citations before a desk editor or thesis supervisor flags them. Runs **100% locally or in pure chat at $0.00**.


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

## Step 1: Detect or Confirm Target Style

Default to `apa7` unless the user specifies one of the 5 supported styles (see `references/style-rules-matrix.md` for exact edge cases):

| Style | Block Quote Threshold | Direct Quote Locator | Key Trap Caught |
| :--- | :---: | :--- | :--- |
| **`apa7`** | >= 40 words | `(Author, 2024, p. 12)` / `para. 4` | 3+ authors not shortened to `et al.` on 1st cite; `and` in parens; `&` in narrative; `http://dx.doi.org/` |
| **`mla9`** | >= 45 words (~4 lines) | `(Author 12)` | Comma between author and page `(Smith, 12)` |
| **`chicago17`** | >= 100 words | `(Author 2024, 12)` | Missing year or locator on direct quotes |
| **`ieee`** | >= 40 words | `[1, p. 12]` | Bracket index out of range or non-sequential |
| **`harvard`** | >= 40 words | `(Author, 2024, p. 12)` | Missing locator or `et al.` punctuation |

## Step 2: Run the 4 Deterministic Audit Passes

1. **Direct Quote & Block-Quote Check:** Measure word count of every inline quote (straight `"..."` and curly `“...”`). Flag quotes exceeding the style's block-quote threshold (`BLOCK_QUOTE_REQUIRED`) and direct quotes >= 5 words missing a pinpoint locator (`MISSING_DIRECT_QUOTE_LOCATOR`).
2. **Style-Specific Trap Check:** Catch `APA7_ET_AL_REQUIRED`, `APA7_AMPERSAND_IN_PARENTHETICAL`, `APA7_AND_IN_NARRATIVE`, `ET_AL_PERIOD_MISSING`, `DEPRECATED_DOI_FORMAT`, `MLA9_NO_COMMA_BEFORE_PAGE`, and `IEEE_INDEX_OUT_OF_RANGE`.
3. **Bi-Directional Cross-Match (Unicode-Safe):** Normalize diacritics (`Müller` → `muller`, `García` → `garcia`, `Sørensen` → `sorensen`) and cross-check every in-text citation against the reference list to flag:
   - **`ORPHAN_CITATION`** — cited in text, missing from bibliography (**Integrity Block**)
   - **`UNCITED_REFERENCE`** — listed in bibliography, never cited in text
   - **`YEAR_MISMATCH`** — surname matches, publication year differs (**Integrity Block**)
   - **`MALFORMED_DOI`** — non-standard DOI prefix or whitespace
4. **Bibliography Formatter & BibTeX Export:** Format structured references cleanly in the target style and emit valid `.bib` entries with proper brace escaping.

## Optional Offline Engine (Node.js >= 20)

```bash
node scripts/citation-standards-checker.js --input assets/sample-input.json --style apa7 --out-dir ./citation-output
```

Verdicts:
- **`SUBMISSION_CLEAN`** (score 90–100, 0 orphans, 0 year mismatches, 0 missing direct-quote locators)
- **`FORMAT_FIXES_REQUIRED`** (score 65–89, 0 integrity blocks)
- **`INTEGRITY_BLOCK_ORPHANS`** (score < 65 OR any orphan citation, year mismatch, or missing direct-quote locator)

## Step 3: Verdict-First Output Format (Anti-Waterfall)

1. **Verdict Line:** `STYLE: apa7 | VERDICT: INTEGRITY_BLOCK_ORPHANS (46/100) | 1 orphan · 1 missing locator · 2 APA 7 traps`
2. **Top 3 Fixes First:** Ranked worst-first with exact corrected strings ready to paste.
3. **Clean Formatted References / BibTeX:** Show compact snippet in chat; save full outputs when `--out-dir` is requested.
4. **Saved Artifacts:** `./citation-output/citation-audit.md`, `citation-issues.csv`, `formatted-references.md`, `references.bib`, `citation-audit.json`.

> *Need to verify that your quoted paper actually exists and backs your claim?* Use **Academic Facts & Primary Source Researcher** or **Back Up Academic Claims with Real Evidence**.

## Guardrails & Boundaries

- **Zero paid calls ($0.00):** Runs purely in chat or offline Node.js with zero API keys.
- **Zero fabricated metadata:** Never invent page numbers, DOIs, volumes, issues, or publication years; mark missing metadata explicitly as `[MISSING: page]` or `[MISSING: DOI]`.
- **Approval gate:** Always ask for explicit user approval and confirmation before modifying bibliography or manuscript files on disk.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-quote-citation-standards&utm_campaign=skillvault-funnel
