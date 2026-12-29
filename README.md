# SkillVault Studio — Free Open-Standard AI Agent Skills

[![18 Free MIT Skills](https://img.shields.io/badge/Free_MIT_Skills-18-10B981?style=flat-square)](https://github.com/StephanBaum/skillvault-free-skills) [![Full Pro Vault](https://img.shields.io/badge/Full_Vault-111_Skills_%2449-6366F1?style=flat-square)](https://stephanbaum.github.io/skillvault-store/bundles/skillvault-all-access/) [![Live Web Tools](https://img.shields.io/badge/Free_Web_Tools-3_Live-F59E0B?style=flat-square)](https://stephanbaum.github.io/skillvault-store/tools/seo-geo-auditor/) [![MCP Market](https://img.shields.io/badge/MCP_Market-3_Mega--Suites-0EA5E9?style=flat-square)](https://mcpmarket.com/sellers/toptier)

> **Try 3 Free Live Interactive Browser Tools (Zero Signup):** [SEO & GEO HTML Auditor](https://stephanbaum.github.io/skillvault-store/tools/seo-geo-auditor/) · [HTML to Elementor Pro JSON Cloner](https://stephanbaum.github.io/skillvault-store/tools/elementor-json-cloner/) · [SRE MTTR & SLA Burn Calculator](https://stephanbaum.github.io/skillvault-store/tools/sre-postmortem-calculator/)
> **Full 111-Skill Vault (`$49` one-time, Save `$689`):** [143-Page Catalog](https://stephanbaum.github.io/skillvault-store/) · [Whop Store (131 Paid Products)](https://whop.com/brussobaum-de/products/) · [MCP Market](https://mcpmarket.com/sellers/toptier)

Install **18 free MIT-licensed agent skills** in one command (works in Claude Code, Cursor, Codex CLI, Gemini CLI & OpenClaw):

### Option 1: Install via `skills.sh` (Claude Code, Cursor, Codex, Gemini CLI)
```bash
npx skills add StephanBaum/skillvault-free-skills
```

### Option 2: Install as a Native Claude Code Plugin Marketplace
```text
/plugin marketplace add StephanBaum/skillvault-free-skills
```

## Included Free Skills (MIT — 18 Skills)

### `payload-zero-mod-operator` — Payload CMS Zero-Mod Operator
Control any live Payload CMS v2 or v3 instance straight from Claude Code or Cursor with zero backend plugin changes—featuring GET /api/access autodiscovery, JWT refresh, bracket-notation filters, media uploads, plus 6 optional BYOK / standard MCP tools for AI hero artwork, cutouts, upscaling, legacy page migration, and SEO keyword validation.

```bash
cp skills/payload-zero-mod-operator/assets/env-example.txt .env
node skills/payload-zero-mod-operator/scripts/payload-cli.js check-env
node skills/payload-zero-mod-operator/scripts/payload-cli.js discover
```

### `meta-ad-library-spy` — Meta Ad Library Competitor Spy
Pulls live competitor Meta/Instagram ads using BYOK / MCP free Meta Ad Library tools, ranks longest-running winning creatives by active days, classifies hook angles and creative formats in chat or deterministic Node.js, and outputs a ranked swipe CSV + brief.

```bash
node skills/meta-ad-library-spy/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/meta-ad-library-spy/scripts/
```

### `eu-us-company-kyb-checker` — EU & US Official Company KYB Checker
Verifies EU and US counterparties against official government business registers via BYOK / MCP free Corpo API search, optionally checks EU VAT VIES status, scores incorporation age and legal-standing red flags in deterministic Node.js code, and outputs a timestamped KYB card + CSV register.

```bash
node skills/eu-us-company-kyb-checker/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/eu-us-company-kyb-checker/scripts/
```

### `buffett-munger-5-min-stock-screen` — Buffett & Munger 5-Minute Stock & Moat Screener
Kill value traps and hype stocks in 5 minutes using a zero-setup 10-point Buffett & Munger moat screener: Circle of Competence gate, 5 moat sources, Owner Earnings quality check, debt safety, ROE/ROIC hurdle, quick 30% Margin of Safety buy-below price, and top 3 inversion failure flags.

```bash
node skills/buffett-munger-5-min-stock-screen/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/buffett-munger-5-min-stock-screen/scripts/
```

### `anti-slop-prompt-copy-humanizer` — Humanize AI Copy & Kill Generic AI Slop
Turns stiff AI-generated drafts into natural, register-accurate prose. Auto-detects academic, technical, marketing, or conversational tone, strips 50+ universal and academic AI clichés, hedge stacks, and em-dash clutter, protects citations and domain terms, and returns a calibrated 0–100 Human Voice Score plus a ready-to-paste rewrite.

```bash
node skills/anti-slop-prompt-copy-humanizer/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/anti-slop-prompt-copy-humanizer/scripts/
```

### `viral-short-hook-script-studio` — Viral Reels, TikTok & YouTube Shorts Hook Writer
Write and score scroll-stopping opening hooks for YouTube Shorts, Instagram Reels, and TikTok in pure chat. Checks the 2.5-second word limit, specificity, curiosity gap, throat-clearing killers, and delivers a timed 5-beat 45-second shoot script with visual cues and caption pacing.

```bash
node skills/viral-short-hook-script-studio/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/viral-short-hook-script-studio/scripts/
```

### `bogleheads-3-fund-fee-drag-advisor` — Bogleheads 3-Fund Portfolio & Fee-Drag Calculator
Stop losing six figures to hidden mutual fund and advisor fees. Calculate exact monthly-compounded fee drag vs. a 0.04% 3-fund index baseline, generate your age-adjusted US/International/Bond split, and get exact rebalance trades in pure chat with zero setup.

```bash
node skills/bogleheads-3-fund-fee-drag-advisor/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/bogleheads-3-fund-fee-drag-advisor/scripts/
```

### `fire-coast-fire-freedom-advisor` — FIRE & Coast-FIRE Freedom Number Calculator
Compute Lean, Regular, and Fat FIRE numbers at 4.0% and 3.5% safe withdrawal rates, exact Coast-FIRE target today, Barista-FIRE income gap, years to freedom, +5% savings-rate sensitivity, and a 24-month cash-buffer check — completely free in pure chat.

```bash
node skills/fire-coast-fire-freedom-advisor/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/fire-coast-fire-freedom-advisor/scripts/
```

### `tiktok-ad-library-competitor-spy` — TikTok Ad Library & Viral Hook Competitor Spy
Ranks live TikTok competitor ads by active days to separate evergreen winners from quick failed tests, clusters hook archetypes, estimates reach velocity, and outputs a CSV swipe file plus 3 shootable counter-hook scripts.

```bash
node skills/tiktok-ad-library-competitor-spy/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/tiktok-ad-library-competitor-spy/scripts/
```

### `kinetic-captions-ffmpeg-shorts-cutter` — Kinetic Captions & Shorts Auto-Cutter (FFmpeg + ASS)
Converts SRT, VTT, or word-level timestamps into viral 2-4 word animated 9:16 ASS subtitles (Hormozi Pop, Karaoke \kf, Highlight Pill), checks TikTok/Reels UI safe zones and reading speed, and outputs runnable FFmpeg cut-and-caption scripts.

```bash
node skills/kinetic-captions-ffmpeg-shorts-cutter/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/kinetic-captions-ffmpeg-shorts-cutter/scripts/
```

### `academic-prose-clarity-editor` — Academic Prose Clarity & Journal Style Editor
Tighten academic drafts to journal quality while mathematically proving zero citation, statistic, DOI, LaTeX, or quotation drift. Audits nominalizations, throat-clearing openers, stacked hedges, interrupted subject-verb clauses, and IMRaD-section passive voice with a 0–100 Prose Clarity Score.

```bash
node skills/academic-prose-clarity-editor/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/academic-prose-clarity-editor/scripts/
```

### `academic-quote-citation-standards` — Academic Quote & Citation Standards Checker
Catch every quoting error, missing page locator, APA 6→7 trap, orphan in-text citation, uncited reference, year mismatch, and malformed DOI before submission. Supports APA 7, MLA 9, Chicago 17, IEEE, and Harvard with Unicode surname matching and valid BibTeX export.

```bash
node skills/academic-quote-citation-standards/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/academic-quote-citation-standards/scripts/
```

### `matlab-formula-latex-translator` — MATLAB Formula to LaTeX & Nomenclature Builder
Eliminate manual equation transcription typos. Converts MATLAB formulas into numbered LaTeX equations and turns thesis LaTeX back into vectorized MATLAB/Octave code while auto-building an honest SI Nomenclature table.

```bash
node skills/matlab-formula-latex-translator/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/matlab-formula-latex-translator/scripts/
```

### `thesis-table-to-didactic-chart-architect` — Thesis Data Table to Didactic Chart Blueprint
Pick the exact chart that proves your thesis in 3 seconds. Profiles CSV, Markdown, or JSON tables statistically, blocks misleading chart traps (truncated bar axes, dual-axis deception, pie overload), and prescribes an Okabe-Ito focus/context blueprint with an Action Title and journal caption.

```bash
node skills/thesis-table-to-didactic-chart-architect/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/thesis-table-to-didactic-chart-architect/scripts/
```

### `ai-draft-report-fact-checker` — AI Draft, Pitch Deck & Report Fact-Checker
Audit AI drafts, pitch decks, and business reports before hitting send. Flags high-risk stats, catches >10% numeric drift, spots stale years and broken/placeholder links, checks quote fidelity, scores Trust 0–100, and outputs claims-ledger.csv plus a verdict-first fix report.

```bash
node skills/ai-draft-report-fact-checker/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/ai-draft-report-fact-checker/scripts/
```

### `blood-idiom-rust-migrator` — Blood Idiom & Rust-to-Blood Syntax Auditor
Stop LLMs from writing Rust in `.blood` files. Runs a comment- and string-aware Blood v0.0.25 lexer checking 16 real syntax/idiom rules (let mut, ::, as casts, |x| closures, bare Some/Ok, effects-before-return, dotted "$a.b" interpolation, silent clones, blood.toml) plus a 30+ code compiler diagnostic decoder.

```bash
node skills/blood-idiom-rust-migrator/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/blood-idiom-rust-migrator/scripts/
```

### `social-authority-content-framework-router` — Social Authority Frameworks: AIDA, STAR, SCQA & HEAR
Pick the single best social authority framework for any draft or idea — AIDA, STAR, FAB, HERO, SCQA, or HEAR — audit beat completeness 0–100, catch above-the-fold truncation (LinkedIn 210, IG 125, X 280, Shorts 18 words) and AI slop clichés, and export a 6-framework comparison CSV with tailored outlines.

```bash
node skills/social-authority-content-framework-router/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/social-authority-content-framework-router/scripts/
```

### `scope-lock-brief-triage` — Scope Lock: Brief & Prompt Triage
Turn messy, overloaded prompts, bug dumps, and Slack threads into one locked Scope Contract with a ready-to-run prompt — EN/DE, zero setup.

```bash
node skills/scope-lock-brief-triage/scripts/byok-tools.mjs check-env
# Dry-run deterministic Node engine at $0.00 using bundled sample fixture:
ls skills/scope-lock-brief-triage/scripts/
```

---

## Upgrade: Full 93-Skill Production Automation Vault (BYOK `.env` + Any MCP)

Every paid skill ships with **zero-dependency Node.js deterministic scripts**, a **BYOK `.env` CLI runner (`scripts/byok-tools.mjs`)**, and **optional MCP compatibility** — zero vendor lock-in.

> **[Explore the Complete Catalog & Bundles (All-Access Vault $49)](https://stephanbaum.github.io/skillvault-store/bundles/skillvault-all-access/?utm_source=github-free-repo&utm_medium=readme&utm_campaign=skillvault-all-access)**

### Individual Pro Skills

| Skill | Category | Execution Mode | Price |
| :--- | :--- | :--- | ---: |
| [**Lead Audit Sniper**](https://stephanbaum.github.io/skillvault-store/skills/lead-audit-sniper/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | BYOK `.env` + Free Fallback + MCP | **$9.99** (Live) |
| [**Hormozi $100M Sales Playbook OS**](https://stephanbaum.github.io/skillvault-store/skills/hormozi-sales-playbook/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**SOC 2 & ISO Evidence Collector**](https://stephanbaum.github.io/skillvault-store/skills/soc2-evidence-collector/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=soc2-evidence-collector) | Security & Compliance | BYOK `.env` + Free Fallback + MCP | **$15** (Live) |
| [**Company Due-Diligence Dossier**](https://stephanbaum.github.io/skillvault-store/skills/due-diligence-dossier/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=due-diligence-dossier) | Finance & Investing | BYOK `.env` + Free Fallback + MCP | **$15** (Live) |
| [**MECE & Pyramid Problem Structuring OS**](https://stephanbaum.github.io/skillvault-store/skills/mece-structuring/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=mece-structuring) | Strategy & Consulting | BYOK `.env` + Free Fallback + MCP | **$9** (Live) |
| [**SEO & AI Overview Competitor Gap Engine**](https://stephanbaum.github.io/skillvault-store/skills/seo-ai-overview-gap-engine/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | BYOK `.env` + Free Fallback + MCP | **$9.99** (Live) |
| [**US Statutory Research & Contract Redline Shield**](https://stephanbaum.github.io/skillvault-store/skills/vaquill-us-law-and-contract-shield/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=vaquill-us-law-and-contract-shield) | Legal & Compliance | BYOK `.env` + Free Fallback + MCP | **$15** (Live) |
| [**Product Ad Studio**](https://stephanbaum.github.io/skillvault-store/skills/product-ad-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=product-ad-studio) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$9.99** (Live) |
| [**3D & Spatial Web Asset Pipeline**](https://stephanbaum.github.io/skillvault-store/skills/meshy-3d-web-pipeline/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meshy-3d-web-pipeline) | 3D & Game Dev | BYOK `.env` + MCP | **$9.99** (Live) |
| [**Prediction Markets & Macro Signal Desk**](https://stephanbaum.github.io/skillvault-store/skills/prediction-signal-desk/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=prediction-signal-desk) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$9.99** (Live) |
| [**Multilingual Voice & Episode Repurposer**](https://stephanbaum.github.io/skillvault-store/skills/voice-dub-repurposer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=voice-dub-repurposer) | Writing & Audio | BYOK `.env` + Free Fallback + MCP | **$8** (Live) |
| [**E-Commerce Price & Defect Spy**](https://stephanbaum.github.io/skillvault-store/skills/amazon-pricing-spy/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=amazon-pricing-spy) | E-Commerce Ops | BYOK `.env` + Free Fallback + MCP | **$9** (Live) |
| [**Reddit & SERP Opportunity Miner**](https://stephanbaum.github.io/skillvault-store/skills/reddit-serp-miner/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=reddit-serp-miner) | Research & SEO | BYOK `.env` + Free Fallback + MCP | **$7** (Live) |
| [**Chris Do Value-Based Pricing & Negotiation OS**](https://stephanbaum.github.io/skillvault-store/skills/chris-do-value-pricing-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=chris-do-value-pricing-os) | Sales & Lead Gen | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**Huberman Lab Focus, Sleep & Dopamine Protocol OS**](https://stephanbaum.github.io/skillvault-store/skills/huberman-circadian-focus-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=huberman-circadian-focus-os) | Productivity | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**MrBeast Retention, Pacing & Packaging Handbook OS**](https://stephanbaum.github.io/skillvault-store/skills/mrbeast-retention-packaging-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=mrbeast-retention-packaging-os) | Image & Video | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**MKBHD Product Critique & Minimalist Aesthetic OS**](https://stephanbaum.github.io/skillvault-store/skills/mkbhd-product-critique-aesthetic-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=mkbhd-product-critique-aesthetic-os) | Branding & Design | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**Dan Koe 2-Hour Writer & One-Person Flywheel OS**](https://stephanbaum.github.io/skillvault-store/skills/dan-koe-writer-flywheel-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=dan-koe-writer-flywheel-os) | Writing & Content | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**Greg Isenberg ACP & Unbundle-Reddit Startup OS**](https://stephanbaum.github.io/skillvault-store/skills/greg-isenberg-acp-startup-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=greg-isenberg-acp-startup-os) | Business & Operations | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**Meta Ad Policy & Rejection Pre-Flight Checker**](https://stephanbaum.github.io/skillvault-store/skills/meta-ad-policy-compliance-checker/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-ad-policy-compliance-checker) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.49** (Instant Buy) |
| [**Meta Ads Competitor Funnel & Offer Teardown**](https://stephanbaum.github.io/skillvault-store/skills/meta-ads-funnel-offer-teardown/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-ads-funnel-offer-teardown) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.99** (Instant Buy) |
| [**Meta Video Ad Hook & UGC Script Deconstructor**](https://stephanbaum.github.io/skillvault-store/skills/meta-video-hook-script-extractor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-video-hook-script-extractor) | Marketing & Creative | BYOK `.env` + MCP | **$2.99** (Instant Buy) |
| [**Meta Ads ROAS, CPA & Creative Fatigue Auditor**](https://stephanbaum.github.io/skillvault-store/skills/meta-ads-roas-fatigue-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-ads-roas-fatigue-auditor) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$3.29** (Instant Buy) |
| [**Meta Pixel, CAPI Deduplication & UTM Auditor**](https://stephanbaum.github.io/skillvault-store/skills/meta-pixel-capi-utm-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-pixel-capi-utm-auditor) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.99** (Instant Buy) |
| [**Meta Ads Break-Even ROAS & Scaling Budget Planner**](https://stephanbaum.github.io/skillvault-store/skills/meta-ads-profit-scaling-calculator/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-ads-profit-scaling-calculator) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.49** (Instant Buy) |
| [**Meta Static Image & Carousel Ad Creative Briefs**](https://stephanbaum.github.io/skillvault-store/skills/meta-static-ad-angle-builder/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-static-ad-angle-builder) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.99** (Instant Buy) |
| [**Meta Lead Ads Qualifier & Weekly Agency Reporter**](https://stephanbaum.github.io/skillvault-store/skills/meta-lead-ads-agency-reporter/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-lead-ads-agency-reporter) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$3.29** (Instant Buy) |
| [**Meta Ads Agency Suite: Audit, Spy, Scale & Client Reports**](https://stephanbaum.github.io/skillvault-store/skills/meta-ads-agency-suite/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=meta-ads-agency-suite) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**Shop Product Photo Studio: 6 Ad Shots, No API Keys**](https://stephanbaum.github.io/skillvault-store/skills/shop-product-photo-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=shop-product-photo-studio) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$3.99** (Live) |
| [**Landing Page CRO & Anti-AI-Slop Conversion Rewriter**](https://stephanbaum.github.io/skillvault-store/skills/anti-ai-slop-cro-rewriter/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=anti-ai-slop-cro-rewriter) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$3.99** (Live) |
| [**Cold Outreach Machine: Signal Emails & LinkedIn DMs**](https://stephanbaum.github.io/skillvault-store/skills/b2b-cold-outreach-machine/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=b2b-cold-outreach-machine) | Sales & Lead Gen | BYOK `.env` + Free Fallback + MCP | **$3.99** (Live) |
| [**Stripe Billing & Webhook Auditor: Fix Revenue Leaks**](https://stephanbaum.github.io/skillvault-store/skills/stripe-webhook-billing-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=stripe-webhook-billing-auditor) | Dev & Ops | BYOK `.env` + MCP | **$2.99** (Live) |
| [**Supabase & Postgres RLS Clinic: Lock Down Data Leaks**](https://stephanbaum.github.io/skillvault-store/skills/supabase-rls-security-clinic/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=supabase-rls-security-clinic) | Dev & Ops | BYOK `.env` + MCP | **$2.99** (Live) |
| [**Playwright Flaky Test Fixer: Stop CI Retries Fast**](https://stephanbaum.github.io/skillvault-store/skills/playwright-flaky-test-fixer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=playwright-flaky-test-fixer) | Dev & Ops | BYOK `.env` + MCP | **$2.99** (Live) |
| [**ChatGPT Brand Citation & AI Share-of-Voice Auditor**](https://stephanbaum.github.io/skillvault-store/skills/chatgpt-brand-citation-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=chatgpt-brand-citation-auditor) | Marketing & Creative | BYOK `.env` + MCP | **$3.99** (Live) |
| [**Shopify Competitor Catalog & Price-Gap Spy**](https://stephanbaum.github.io/skillvault-store/skills/shopify-competitor-catalog-spy/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=shopify-competitor-catalog-spy) | E-Commerce | BYOK `.env` + MCP | **$3.99** (Live) |
| [**YouTube Transcript to Viral Shorts & Thread Extractor**](https://stephanbaum.github.io/skillvault-store/skills/youtube-transcript-clip-repurposer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=youtube-transcript-clip-repurposer) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.99** (Live) |
| [**Pieter Levels MAKE 7-Day Micro-SaaS Scope Cutter OS**](https://stephanbaum.github.io/skillvault-store/skills/pieter-levels-ship-fast-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=pieter-levels-ship-fast-os) | Product & Strategy | BYOK `.env` + MCP | **$4.99** (Live) |
| [**April Dunford Obviously Awesome Positioning OS**](https://stephanbaum.github.io/skillvault-store/skills/april-dunford-positioning-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=april-dunford-positioning-os) | Product & Strategy | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**David Ogilvy Direct-Response Headline & Copy Clinic OS**](https://stephanbaum.github.io/skillvault-store/skills/david-ogilvy-copywriting-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=david-ogilvy-copywriting-os) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**47 Psychological Hooks Engine & Viral Opener Lab**](https://stephanbaum.github.io/skillvault-store/skills/psychological-hooks-engine/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=psychological-hooks-engine) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$2.99** (Instant Buy) |
| [**Virgil Abloh FREE GAME & 3% Rule Brand OS**](https://stephanbaum.github.io/skillvault-store/skills/virgil-abloh-free-game-os/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=virgil-abloh-free-game-os) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$4.99** (Live) |
| [**6-Level Offer Upgrade Ladder & Risk-Reversal Builder**](https://stephanbaum.github.io/skillvault-store/skills/six-level-offer-upgrade-ladder/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=six-level-offer-upgrade-ladder) | Sales & Lead Gen | BYOK `.env` + Free Fallback + MCP | **$2.99** (Instant Buy) |
| [**Nasdaq Stock, Options & Earnings Signal Desk**](https://stephanbaum.github.io/skillvault-store/skills/nasdaq-stock-options-earnings-desk/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=nasdaq-stock-options-earnings-desk) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**AI Portfolio Manager, Risk & Rebalancer**](https://stephanbaum.github.io/skillvault-store/skills/ai-portfolio-risk-rebalancer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=ai-portfolio-risk-rebalancer) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$14.99** (Live) |
| [**Anti-Slop Website & App Redesign Studio**](https://stephanbaum.github.io/skillvault-store/skills/anti-slop-website-redesign-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=anti-slop-website-redesign-studio) | UX & UI Design | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Faceless Shorts & Animated Explainer Studio**](https://stephanbaum.github.io/skillvault-store/skills/faceless-shorts-explainer-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=faceless-shorts-explainer-studio) | Image & Video | BYOK `.env` + MCP | **$9.99** (Live) |
| [**PDF, Invoice & Bank Statement Verifier to CSV**](https://stephanbaum.github.io/skillvault-store/skills/pdf-invoice-bank-verifier-csv/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=pdf-invoice-bank-verifier-csv) | Finance & Accounting | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Codebase Architecture Map, Docs & QA Suite**](https://stephanbaum.github.io/skillvault-store/skills/codebase-architecture-docs-qa-suite/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=codebase-architecture-docs-qa-suite) | Code Quality & Review | BYOK `.env` + MCP | **$9.99** (Live) |
| [**Warren Buffett 20-Slot Punch Card Advisor**](https://stephanbaum.github.io/skillvault-store/skills/buffett-punch-card-value-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=buffett-punch-card-value-advisor) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Rich Dad Cashflow Quadrant & Freedom Advisor**](https://stephanbaum.github.io/skillvault-store/skills/rich-dad-cashflow-freedom-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=rich-dad-cashflow-freedom-advisor) | Finance & Accounting | BYOK `.env` + MCP | **$12.99** (Live) |
| [**The Power Law & Zero-to-One Bet Advisor**](https://stephanbaum.github.io/skillvault-store/skills/power-law-asymmetric-bet-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=power-law-asymmetric-bet-advisor) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Psychology of Money: Stay-Rich Wealth Advisor**](https://stephanbaum.github.io/skillvault-store/skills/psychology-of-money-wealth-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=psychology-of-money-wealth-advisor) | Finance & Accounting | BYOK `.env` + MCP | **$12.99** (Live) |
| [**Ray Dalio All-Weather & Debt Cycles Advisor**](https://stephanbaum.github.io/skillvault-store/skills/dalio-all-weather-debt-cycles-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=dalio-all-weather-debt-cycles-advisor) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Charlie Munger Inversion & 25-Bias Decision Advisor**](https://stephanbaum.github.io/skillvault-store/skills/munger-inversion-lollapalooza-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=munger-inversion-lollapalooza-advisor) | Trading & Investing | BYOK `.env` + MCP | **$12.99** (Live) |
| [**Rich Life Conscious Spending & Money Automation OS**](https://stephanbaum.github.io/skillvault-store/skills/ramit-conscious-spending-rich-life-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=ramit-conscious-spending-rich-life-advisor) | Finance & Accounting | BYOK `.env` + MCP | **$12.99** (Live) |
| [**Naval Leverage & Wealth Without Luck Advisor**](https://stephanbaum.github.io/skillvault-store/skills/naval-specific-knowledge-leverage-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=naval-specific-knowledge-leverage-advisor) | Business & Operations | BYOK `.env` + MCP | **$12.99** (Live) |
| [**Nassim Taleb Antifragile & Ruin-Proof Risk Advisor**](https://stephanbaum.github.io/skillvault-store/skills/taleb-antifragile-barbell-risk-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=taleb-antifragile-barbell-risk-advisor) | Trading & Investing | BYOK `.env` + Free Fallback + MCP | **$12.99** (Live) |
| [**Wealth Legends Board: 9 Billionaire Advisors OS**](https://stephanbaum.github.io/skillvault-store/skills/wealth-legends-board-of-9-advisors/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=wealth-legends-board-of-9-advisors) | Trading & Investing | BYOK `.env` + MCP | **$9.99** (Live) |
| [**Peter Lynch Tenbagger & PEG Stock Advisor**](https://stephanbaum.github.io/skillvault-store/skills/peter-lynch-tenbagger-peg-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=peter-lynch-tenbagger-peg-advisor) | Trading & Investing | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Benjamin Graham Intelligent Investor & Margin Advisor**](https://stephanbaum.github.io/skillvault-store/skills/benjamin-graham-intelligent-investor-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=benjamin-graham-intelligent-investor-advisor) | Trading & Investing | BYOK `.env` + MCP | **$7.99** (Live) |
| [**UI Motion & Framer Motion Micro-Interaction Studio**](https://stephanbaum.github.io/skillvault-store/skills/framer-motion-ui-choreographer-pro/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=framer-motion-ui-choreographer-pro) | UX & UI Design | BYOK `.env` + MCP | **$8.99** (Live) |
| [**Chris Voss Tactical Negotiation & Ackerman Coach**](https://stephanbaum.github.io/skillvault-store/skills/chris-voss-tactical-negotiation-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=chris-voss-tactical-negotiation-advisor) | Sales & Lead Gen | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Millionaire Fastlane CENTS Business Wealth Advisor**](https://stephanbaum.github.io/skillvault-store/skills/millionaire-fastlane-cents-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=millionaire-fastlane-cents-advisor) | Business & Operations | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Howard Marks Market Cycle & 2nd-Level Advisor**](https://stephanbaum.github.io/skillvault-store/skills/howard-marks-market-cycle-advisor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=howard-marks-market-cycle-advisor) | Trading & Investing | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Video & Game SFX Pack Studio (Cue Sheet + Real WAV)**](https://stephanbaum.github.io/skillvault-store/skills/video-game-sfx-pack-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=video-game-sfx-pack-studio) | Image & Video | BYOK `.env` + MCP | **$5** (Live) |
| [**Animated Chart Race & Data Video Maker (HTML to MP4)**](https://stephanbaum.github.io/skillvault-store/skills/animated-chart-race-video-maker/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=animated-chart-race-video-maker) | Image & Video | BYOK `.env` + MCP | **$7** (Live) |
| [**Influencer Finder, Fake-Follower Audit & Pitch Kit**](https://stephanbaum.github.io/skillvault-store/skills/influencer-finder-sponsorship-pitch-kit/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=influencer-finder-sponsorship-pitch-kit) | Social Media | BYOK `.env` + Free Fallback + MCP | **$5** (Live) |
| [**Academic Facts & Primary Source Researcher**](https://stephanbaum.github.io/skillvault-store/skills/academic-facts-source-researcher/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=academic-facts-source-researcher) | Research & Analysis | BYOK `.env` + MCP | **$5.99** (Live) |
| [**Academic Argumentation Defender & Reviewer-2 Lab**](https://stephanbaum.github.io/skillvault-store/skills/academic-argument-defender/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=academic-argument-defender) | Research & Analysis | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Back Up Academic Claims with Real Evidence**](https://stephanbaum.github.io/skillvault-store/skills/academic-claim-evidence-backer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=academic-claim-evidence-backer) | Research & Analysis | BYOK `.env` + MCP | **$9.99** (Live) |
| [**MATLAB Formula Verifier & Dimensional Unit Auditor**](https://stephanbaum.github.io/skillvault-store/skills/matlab-equation-bug-unit-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=matlab-equation-bug-unit-auditor) | Code Quality & Review | BYOK `.env` + MCP | **$6.99** (Live) |
| [**Data Table to Didactic Thesis Figures (SVG & MATLAB)**](https://stephanbaum.github.io/skillvault-store/skills/didactic-thesis-figure-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=didactic-thesis-figure-studio) | Research & Analysis | BYOK `.env` + MCP | **$9.99** (Live) |
| [**Lean 4 Formal Claim & Proof Rigor Checker**](https://stephanbaum.github.io/skillvault-store/skills/lean4-claim-rigor-checker/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=lean4-claim-rigor-checker) | Code Quality & Review | BYOK `.env` + MCP | **$8.99** (Live) |
| [**MATLAB Formula & Parameter Sweep Didactic Plot Lab**](https://stephanbaum.github.io/skillvault-store/skills/matlab-formula-plot-didactic-lab/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=matlab-formula-plot-didactic-lab) | Research & Analysis | BYOK `.env` + MCP | **$7.99** (Live) |
| [**Roblox Luau Systems & Anti-Exploit Auditor**](https://stephanbaum.github.io/skillvault-store/skills/roblox-luau-systems-exploit-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=roblox-luau-systems-exploit-auditor) | Game Development | BYOK `.env` + MCP | **$5** (Live) |
| [**LinkedIn & Instagram Carousel Studio (PDF + PNG)**](https://stephanbaum.github.io/skillvault-store/skills/linkedin-instagram-carousel-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=linkedin-instagram-carousel-studio) | Social Media | BYOK `.env` + MCP | **$5** (Live) |
| [**Interactive Product Demo Tour Builder (HTML)**](https://stephanbaum.github.io/skillvault-store/skills/interactive-product-demo-tour-builder/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=interactive-product-demo-tour-builder) | Frontend & Web Apps | BYOK `.env` + MCP | **$7** (Live) |
| [**n8n AI Agent Workflow Architect (Importable JSON)**](https://stephanbaum.github.io/skillvault-store/skills/n8n-ai-agent-workflow-json-architect/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=n8n-ai-agent-workflow-json-architect) | Workflow Automation | BYOK `.env` + MCP | **$6** (Live) |
| [**Blood Effects, Caps & Pre-Alpha Security Auditor**](https://stephanbaum.github.io/skillvault-store/skills/blood-effects-security-cap-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=blood-effects-security-cap-auditor) | Security | BYOK `.env` + MCP | **$7.99** (Instant Buy) |
| [**Blood Verify, Property & Deterministic Test Architect**](https://stephanbaum.github.io/skillvault-store/skills/blood-verify-test-architect/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=blood-verify-test-architect) | Testing & Debugging | BYOK `.env` + MCP | **$9.99** (Instant Buy) |
| [**5-Pillar SEO & AI Search (GEO) Master Auditor**](https://stephanbaum.github.io/skillvault-store/skills/five-pillar-seo-geo-master-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=five-pillar-seo-geo-master-auditor) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$5.99** (Live) |
| [**Radical-Honesty Sales Call & Dark-Pattern Closer**](https://stephanbaum.github.io/skillvault-store/skills/radical-honesty-sales-ethics-closer-auditor/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=radical-honesty-sales-ethics-closer-auditor) | Sales & Lead Gen | BYOK `.env` + MCP | **$5** (Live) |
| [**10 Marketing Principles & Price-Framing Lab**](https://stephanbaum.github.io/skillvault-store/skills/ten-marketing-principles-price-framing-lab/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=ten-marketing-principles-price-framing-lab) | Marketing & Creative | BYOK `.env` + Free Fallback + MCP | **$5** (Live) |
| [**TLA+ Spec Auditor & TLC Trace Decoder**](https://stephanbaum.github.io/skillvault-store/skills/tla-plus-model-checking-helper/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=tla-plus-model-checking-helper) | Code Quality & Testing | BYOK `.env` + MCP | **$2.99** (Instant Buy) |
| [**Novel & Book Editorial Publishing Studio (Pitch to EPUB/KDP)**](https://stephanbaum.github.io/skillvault-store/skills/novel-publishing-editorial-studio/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=novel-publishing-editorial-studio) | Writing & Content | BYOK `.env` + MCP | **$19** (Instant Buy) |
| [**Webpage to Native Elementor Pro JSON Template Cloner**](https://stephanbaum.github.io/skillvault-store/skills/webpage-to-elementor-json-cloner/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=webpage-to-elementor-json-cloner) | Frontend & Web Apps | BYOK `.env` + MCP | **$12.99** (Instant Buy) |
| [**LLM Fine-Tuning & Eval Prompt Dataset Builder (JSONL)**](https://stephanbaum.github.io/skillvault-store/skills/llm-eval-dataset-builder/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=llm-eval-dataset-builder) | LLM Ops & Testing | BYOK `.env` + MCP | **$12.99** (Instant Buy) |
| [**Blameless SRE Incident Postmortem & Timeline Engine**](https://stephanbaum.github.io/skillvault-store/skills/sre-incident-postmortem-engine/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=sre-incident-postmortem-engine) | DevOps & Cloud | BYOK `.env` + MCP | **$9.99** (Instant Buy) |
| [**Causal Timeline & Multi-Document Event Forensics Engine**](https://stephanbaum.github.io/skillvault-store/skills/causal-timeline-forensics-engine/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=causal-timeline-forensics-engine) | Research & Analysis | BYOK `.env` + MCP | **$14.99** (Instant Buy) |
| [**Multi-Asset Stock, Crypto, Gold & Forex Signal Desk**](https://stephanbaum.github.io/skillvault-store/skills/multi-asset-trading-signal-desk/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=multi-asset-trading-signal-desk) | Trading & Investing | BYOK `.env` + MCP | **$14.99** (Instant Buy) |
| [**Autonomous PR Code Reviewer & Security Gatekeeper**](https://stephanbaum.github.io/skillvault-store/skills/autonomous-pr-code-reviewer/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=autonomous-pr-code-reviewer) | Code Quality & Review | BYOK `.env` + MCP | **$9.99** (Instant Buy) |
| [**DESIGN.md Brand System & WCAG Token Architect**](https://stephanbaum.github.io/skillvault-store/skills/design-md-brand-system-architect/?utm_source=github-free-repo&utm_medium=catalog-table&utm_campaign=design-md-brand-system-architect) | UX & UI Design | BYOK `.env` + MCP | **$9.99** (Instant Buy) |

### Discounted Thematic Bundles

| Bundle | Includes | Price |
| :--- | :--- | ---: |
| [**Agency Growth & High-Ticket Sales Pack (6 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/agency-growth-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=agency-growth-pack) | 6 skills | ~~$41.96~~ **$14.99** (Save $26.97) |
| [**Executive Ops, Legal, Strategy & Compliance Pack (6 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/executive-ops-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=executive-ops-pack) | 6 skills | ~~$63.99~~ **$14.99** (Save $49.00) |
| [**Creator, 3D & E-Commerce Studio Pack (4 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/creator-ecom-studio-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=creator-ecom-studio-pack) | 4 skills | ~~$36.98~~ **$12.99** (Save $23.99) |
| [**Famous YouTuber & Creator Titans AAA Pack (7 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/creator-titans-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=creator-titans-pack) | 7 skills | ~~$34.93~~ **$14.99** (Save $19.94) |
| [**Meta Ads Full-Stack Mastery Pack (9 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/meta-ads-mastery-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=meta-ads-mastery-pack) | 9 skills | ~~$23.52~~ **$14.99** (Save $8.53) |
| [**High-Demand Growth, Creative & Outbound Pack (4 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/growth-conversion-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=growth-conversion-pack) | 4 skills | ~~$16.96~~ **$9.99** (Save $6.97) |
| [**Developer Production Clinic Trio (3 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/dev-clinic-trio-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=dev-clinic-trio-pack) | 3 skills | ~~$8.97~~ **$6.99** (Save $1.98) |
| [**Single-Tool High-Demand Snipers Pack (3 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/single-tool-snipers-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=single-tool-snipers-pack) | 3 skills | ~~$10.97~~ **$7.99** (Save $2.98) |
| [**Iconic Founder & Copy Playbooks Vol. 2 (3 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/founder-playbooks-vol2-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=founder-playbooks-vol2-pack) | 3 skills | ~~$14.97~~ **$9.99** (Save $4.98) |
| [**Wealth Legends Personal Finance & Investing Advisors (4 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/wealth-legends-advisory-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=wealth-legends-advisory-pack) | 4 skills | ~~$51.96~~ **$19.99** (Save $31.97) |
| [**Wealth Legends Finance & Strategy Advisors Vol. 2 (5 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/wealth-legends-vol2-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=wealth-legends-vol2-pack) | 5 skills | ~~$64.95~~ **$22.99** (Save $41.96) |
| [**Wealth Legends Complete Vault — 9 Advisors + Board (10 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/wealth-legends-complete-9-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=wealth-legends-complete-9-pack) | 10 skills | ~~$126.90~~ **$24.99** (Save $101.91) |
| [**Viral Creator, Video & Sponsorship Pack (5 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/viral-creator-media-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=viral-creator-media-pack) | 5 skills | ~~$17.00~~ **$12.99** (Save $4.01) |
| [**Viral Builders, Roblox, Carousels & n8n Pack (5 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/viral-builders-automation-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=viral-builders-automation-pack) | 5 skills | ~~$23.00~~ **$14.99** (Save $8.01) |
| [**SkillVault Complete All-Access Vault (All 111 Skills)**](https://stephanbaum.github.io/skillvault-store/bundles/skillvault-all-access/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=skillvault-all-access) | 111 skills | ~~$738.84~~ **$49** (Save $689.84) |
| [**Pro Engineering, Editorial & AI Ops 5-Pack (5-in-1)**](https://stephanbaum.github.io/skillvault-store/bundles/high-ticket-pro-workflows-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=high-ticket-pro-workflows-pack) | 5 skills | ~~$69.96~~ **$29.99** (Save $39.97) |
| [**Blood Lang Systems, Security & Verify Suite (3-in-1)**](https://stephanbaum.github.io/skillvault-store/bundles/blood-lang-systems-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=blood-lang-systems-pack) | 3 skills | ~~$17.98~~ **$14.99** (Save $2.99) |
| [**Academic Writing & Evidence Suite (5-in-1)**](https://stephanbaum.github.io/skillvault-store/bundles/academic-writing-evidence-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=academic-writing-evidence-pack) | 5 skills | ~~$23.97~~ **$16.99** (Save $6.98) |
| [**Academic STEM Formulas, Thesis Visuals & Lean 4 Pack (6-in-1)**](https://stephanbaum.github.io/skillvault-store/bundles/stem-formulas-visuals-lean-pack/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=stem-formulas-visuals-lean-pack) | 6 skills | ~~$33.96~~ **$19.99** (Save $13.97) |
| [**Academic Writing, STEM Formulas, Figures & Lean 4 (11-in-1)**](https://stephanbaum.github.io/skillvault-store/bundles/academic-thesis-master-suite/?utm_source=github-free-repo&utm_medium=bundle-table&utm_campaign=academic-thesis-master-suite) | 11 skills | ~~$57.93~~ **$29.99** (Save $27.94) |

### Live Storefronts

- **SkillVault Studio Full Catalog (123 Pages · Instant Whop Checkout):** https://stephanbaum.github.io/skillvault-store/
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=github-free-repo&utm_medium=readme&utm_campaign=multi-marketplace

Support & Issues: https://github.com/StephanBaum/skillvault-free-skills/issues
