---
name: ai-draft-report-fact-checker
description: >-
  Audit AI-written business reports, investor pitch decks, newsletters, and whitepapers
  for hallucinated statistics, numeric drift, stale years, broken or placeholder links,
  and misquoted sources. Classifies atomic claims, computes a 0-100 Trust Score and
  publish verdict (SAFE_TO_PUBLISH, REVISE_BEFORE_SENDING, DO_NOT_PUBLISH), and writes
  claims-ledger.csv, fact-check-report.md, and fact-audit.json. Use when the user asks
  to fact-check a draft, verify AI-generated stats, audit a pitch deck, or catch fake
  links before publishing. Not for peer-reviewed BibTeX formatting or legal opinions.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.0.0
---

# AI Draft, Pitch Deck & Report Fact-Checker

Catch hallucinated numbers, dead URLs, outdated benchmarks, and misquoted reports **before a client, investor, or reader catches them for you**. Runs free offline on pasted evidence or verifies live via optional BYOK / MCP managed Tavily tools.


## Universal Execution Modes (BYOK `.env`, Free Fallbacks, or Any MCP)

This portable edition works on **any** agent platform (Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw) with **zero vendor lock-in**. Resolve tools in this priority order:

1. **Connected MCP Server (Optional):** If the user already has Firecrawl MCP, Brave MCP, ElevenLabs MCP, or equivalent standard MCP / built-in agent tools connected, you may call them directly after budget confirmation.
2. **BYOK via `.env` / Environment Variables (Bundled Zero-Dep Runner):** Copy `assets/env-example.txt` to `.env` (or export variables in the shell) and run `scripts/byok-tools.mjs`. Always run `check-env` first so you know which providers are configured without ever reading or printing secret values:

```bash
node scripts/byok-tools.mjs check-env
```

3. **Free Zero-Key Fallbacks Available Immediately:** `scrape` work right away with **$0.00 API cost** even when `.env` is empty.

| Capability | Bundled BYOK Command | Supported `.env` Keys (any 1) | Free Zero-Key Fallback |
| :--- | :--- | :--- | :--- |
| `search` | `node scripts/byok-tools.mjs search --query "keyword" [--limit 10] [--out serp.json]` | `BRAVE_API_KEY` / `SERPER_API_KEY` / `SERPAPI_API_KEY` / `TAVILY_API_KEY` | Requires key or MCP |
| `scrape` | `node scripts/byok-tools.mjs scrape --url https://example.com [--out page.json]` | `FIRECRAWL_API_KEY` / `JINA_API_KEY` | Yes (Free native Node fetch + HTML metadata/CTA/JSON-LD extractor (no API key needed)) |

> **Credential Boundary:** Never hardcode keys in prompts or code. Keep all keys strictly in `.env` or shell environment variables (`BRAVE_API_KEY`, `SERPER_API_KEY`, `SERPAPI_API_KEY`, `TAVILY_API_KEY`, `FIRECRAWL_API_KEY`, `JINA_API_KEY`).

## Step 1: Choose Verification Mode & Confirm Spend First

Always default to the cheapest verified path and **request explicit user approval before any paid BYOK API or connected MCP tool call**:

1. **Offline / Dry-Run Audit ($0.00 — Default for drafts with existing sources or sample runs):**
   Run `scripts/report-fact-audit-engine.js` directly on structured claim JSON or `assets/sample-input.json`.
2. **Live Web Research Verification (`$0.0104/call`):**
   Quote and confirm before calling `node scripts/byok-tools.mjs search` with `body: { input, model: "mini", citation_format: "numbered" }` to check disputed stats, named reports, and recent market figures across multiple web sources.
3. **Live Cited URL Extraction (`$0.0208 per 10 URLs`):**
   Quote and confirm before calling `node scripts/byok-tools.mjs scrape` with `body: { urls: [...], query, format: "markdown" }` to confirm every cited link resolves and contains the claimed quote or number.

> **Smart defaults:** Extract the top 5–10 highest-risk numeric or named-source claims first. Assume reference year `2026` unless the user specifies otherwise.

## Step 2: Run the Deterministic Fact Audit Engine

Save normalized claims and verification evidence to JSON and execute:

```bash
node scripts/report-fact-audit-engine.js --input <claims.json> --out-dir ./fact-check-output --ref-year 2026
```

Deterministic checks enforced (see `references/hallucination-and-source-rubric.md`):
- **Claim Risk Typing:** `HIGH_RISK_STAT`, `NAMED_SOURCE_CLAIM`, `UNLINKED_SUPERLATIVE`, `OUTDATED_YEAR`.
- **Numeric Drift (`CONTRADICTED_NUMBER`):** Flags `> 10%` relative delta between claimed and verified number, or unit mismatch (e.g., `%` vs `x` vs `$B`).
- **Freshness Check (`STALE_DATA`):** Flags figures dated `>= 3` years behind `--ref-year` unless marked evergreen/historical.
- **Link Integrity (`BROKEN_OR_PLACEHOLDER_LINK`):** Flags HTTP `>= 400`, `fetchFailed: true`, or placeholder URLs (`example.com`, `tbd`, `localhost`).
- **Quote Fidelity (`MISQUOTED_SOURCE`):** Checks whether claimed quoted phrases appear inside the retrieved `sourceExcerpt`.
- **Trust Score (0–100) & Verdict:**
  - `SAFE_TO_PUBLISH`: Trust Score `>= 85`, zero critical contradictions, zero broken links.
  - `REVISE_BEFORE_SENDING`: Trust Score `55–84` or stale/unlinked claims requiring edits.
  - `DO_NOT_PUBLISH`: Trust Score `< 55`, or any `CONTRADICTED_NUMBER`, `BROKEN_OR_PLACEHOLDER_LINK`, or `MISQUOTED_SOURCE`.

## Step 3: Verdict-First Output Format (Anti-Waterfall)

Keep chat **under 12 lines** and lead with the decision:

1. **Verdict Header:** `VERDICT | TRUST SCORE: X/100 | VERIFIED: A/N | CRITICAL FIXES: K`
2. **Top 3 Findings:** One crisp bullet per highest-severity claim with exact drafted figure vs verified figure (or error code).
3. **Saved Files:** `./fact-check-output/fact-check-report.md`, `claims-ledger.csv`, and `fact-audit.json`.
4. **Honesty Line:** State clearly which claims were verified live vs. offline/unchecked. Never fabricate missing URLs or numbers.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=ai-draft-report-fact-checker&utm_campaign=skillvault-funnel
