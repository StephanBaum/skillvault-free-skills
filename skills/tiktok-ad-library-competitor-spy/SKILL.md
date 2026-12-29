---
name: tiktok-ad-library-competitor-spy
description: >-
  Find winning TikTok competitor ads using live EU Commercial Content Library longevity
  data or offline ad exports. Ranks ads by active days to separate evergreen winners
  (>= 21 days) from early tests, clusters hook archetypes (Pain/Problem, Social Proof,
  Contrarian, Offer/Urgency, Demo/Before-After), estimates reach velocity, and exports
  winning-tiktok-ads.csv plus a swipe brief with 3 counter-hook scripts. Use when the
  user asks to spy on TikTok ads, search the TikTok Ad Library, find viral competitor
  ad hooks, or build a TikTok UGC swipe file. Not for Meta/Facebook Ad Library searches
  or automated ad account media buying.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.0.0
---

# TikTok Ad Library & Viral Hook Competitor Spy

Find the TikTok ads competitors keep paying to run—because **days active is the strongest public proxy for profitable ROAS**. Supports **$0.00 offline analysis** and ultra-cheap live TikTok transparency lookups.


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

## Step 1: Pick Data Mode & Confirm Spend First

Always default to the cheapest verified path and **ask for explicit user approval before any paid BYOK API or connected MCP tool call**:

1. **Offline / Sample Mode ($0.00 — Default when user pastes ads or wants a dry run):**
   Run `scripts/tiktok-ad-swipe-engine.js` directly against the user's JSON export or `assets/sample-input.json`.
2. **Live TikTok Ad Transparency Mode (~$0.0011/call):**
   Quote and request approval before calling `node scripts/byok-tools.mjs search`:
   - `body.query`: brand or niche keyword (e.g. `"skincare"`, `"protein"`, `"saas"`), **or** `body.advertiserId`
   - `body.region`: ISO country code (default `"DE"`, also `"FR"`, `"GB"`, `"ES"`, `"IT"`, `"NL"`)
   - `body.days`: `1–365` (recommend `90` to catch true evergreen winners)
   - `body.limit`: `1–50` (default `20`; flat per-call billing)
3. **Optional Deep Creative & Transcript Enrichment (confirm spend first):**
   - Video engagement metrics: `node scripts/byok-tools.mjs scrape` (`$0.078 per 100 results`) with `body: { postURLs: ["https://www.tiktok.com/..."] }`.
   - Spoken hook transcripts for top 1–3 winners: `node scripts/byok-tools.mjs scrape` (`$0.0364/call`) with `body: { url, platform: "tiktok", language: "en" }`.

> **Smart defaults:** If the user only names a brand or niche, assume `region: "DE"`, `days: 90`, `limit: 20` and present the exact quoted cost (`~$0.0011`) before calling the live tool.

## Step 2: Run the Deterministic Swipe Engine

Save normalized ads to a JSON file and run:

```bash
node scripts/tiktok-ad-swipe-engine.js --input <ads.json> --out-dir ./tiktok-ad-spy-output
```

What the engine computes deterministically (zero LLM guesswork):
- **Active Days & Longevity Tier:**
  - `EVERGREEN_WINNER`: `>= 21` active days (likely profitable—study first).
  - `SCALING_TEST`: `7–20` active days (survived initial kill test—watch closely).
  - `EARLY_TEST`: `< 7` active days (unproven—do not copy blindly).
- **Hook Archetype Classification:** `Pain/Problem`, `Social Proof`, `Contrarian`, `Offer/Urgency`, or `Demo/Before-After` (see `references/tiktok-hook-taxonomy.md`).
- **Reach Velocity & Winner Score (0–100):** Combines longevity days, reach/views midpoint per active day, and creative completeness.
- **Files Saved to `./tiktok-ad-spy-output/`:**
  - `winning-tiktok-ads.csv` — sortable swipe sheet
  - `hook-swipe-brief.md` — angle breakdown + 3 counter-hook briefs
  - `tiktok-ad-analysis.json` — structured metrics & summary

## Step 3: Verdict-First Output Format (Anti-Waterfall)

Keep chat razor-sharp (never dump raw JSON or 20-row walls):

1. **Verdict Line:** `TOP ANGLE: <archetype> | WINNERS: <X> evergreen / <Y> total | LONGEST LIVE: <N> days (<advertiser>)`
2. **Top 3 Longest-Running Ads:** Compact 3-row table (Ad / Hook | Days Active | Tier | Archetype | Score).
3. **3 Counter-Hook Scripts (0–3s + Body + CTA):** Fresh, non-plagiarized angles that exploit the gap the competitor ignored.
4. **Saved Artifacts & Data Caveat:** List paths inside `./tiktok-ad-spy-output/` and explicitly state whether metrics are live EU transparency ranges, user-supplied data, or sample dry-run data.

## Guardrails & Boundaries

- **Pre-spend approval required:** Never invoke paid BYOK / standard MCP tools without quoting exact estimated cost and receiving user approval.
- **File safety:** Ask before overwriting existing folders outside `./tiktok-ad-spy-output/`.
- **No fabricated metrics:** EU TikTok transparency only reports regional ranges and excludes non-EU campaigns (US-only spend may not appear). Never invent conversion rates, ROAS, or exact ad spend.
- **Original scripts only:** Study hook mechanics and persuasion structure—never copy competitor brand assets, trademarks, or verbatim claims.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=tiktok-ad-library-competitor-spy&utm_campaign=skillvault-funnel
