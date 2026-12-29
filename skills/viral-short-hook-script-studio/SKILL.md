---
name: viral-short-hook-script-studio
description: >-
  Write and score scroll-stopping hooks and timed 45-second shoot scripts for YouTube
  Shorts, Instagram Reels, and TikTok directly in chat with zero setup, API keys, or
  terminal needed. Scores opening lines 0-100 across 5 retention levers (<= 12 words /
  2.5s spoken time, specificity, curiosity gap, zero slow intros, visual pattern
  interrupt) and outputs a 5-beat script with camera cues and caption pacing. Use when
  the user asks for Shorts scripts, TikTok hooks, Reels ideas, or short-form video scripts.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Viral Reels, TikTok & YouTube Shorts Hook Writer

Win the first **2 seconds** or lose the viewer forever. Runs **100% in pure chat at $0.00** with zero setup, zero API keys, and zero required permissions.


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

## Step 1: Pure-Chat Execution (Default — Zero Setup)

Given any topic, product, or rough idea (no interrogation — pick smart defaults for platform & length):

1. **Generate 5 Distinct Opening Hooks** (1 each: *Contrarian Myth*, *Hard Number Proof*, *Mistake/Loss*, *Side-by-Side Test*, *Direct Call-Out*).
2. **Score Each Hook (0–100)** across the **5 Retention Levers** (20 pts each):
   - **Speed (2.5s Rule):** <= 12 spoken words (at 150 WPM = ~2.4s–4.8s max; ideal <= 10 words).
   - **Specificity:** Includes a concrete number, dollar amount, timeframe, or named contrast.
   - **Curiosity Gap:** Opens a question or tension resolved only by watching.
   - **Zero Throat-Clearing:** No *"Hey guys"*, *"Welcome back"*, *"In this video"*, or *"Today I want to talk about"*.
   - **Visual Pattern Interrupt:** Pairs spoken line with an instant on-screen action or text overlay.
3. **Write the Timed 45-Second 5-Beat Shoot Script** for the #1 highest-scoring hook:
   - **Beat 1 (0–3s) — Hook:** Spoken line + bold 4-word caption overlay + first visual frame.
   - **Beat 2 (3–10s) — Stakes / Tension:** Why the viewer's current approach fails.
   - **Beat 3 (10–25s) — Core Shift / Steps:** Concrete 3-part breakdown with cut cues every 3–4 seconds.
   - **Beat 4 (25–38s) — Proof / Example:** One tight specific comparison or result.
   - **Beat 5 (38–45s) — Loop / CTA:** Clean payoff + frictionless comment/save trigger (no begging).

Verdicts: **`SHOOT_NOW` (80–100)** · **`TIGHTEN_HOOK` (55–79)** · **`REWRITE_KILL_INTRO` (0–54)**.

## Step 2: Verdict-First Output Format

1. **Top Hook Pick + Score:** `"..." — 94/100 (SHOOT_NOW)`
2. **All 5 Scored Hooks:** Compact 1-line table (Hook | Angle | Words | Score).
3. **Timed 45s 5-Beat Script:** Ready to read on camera with `[VISUAL]` and `[TEXT]` cues.
4. **Caption + Posting Line:** 1 crisp caption under 120 chars.
5. **Bilingual EN/DE Support:** Match the user's input language automatically (keep German spoken phrasing punchy and natural — avoid literal translations of English hooks).

## After Delivering

Offer one crisp next move: *"Want A/B cover text options, a 30-second rapid cutdown, or a 4-video series outline around this topic?"*

> *Ready for full faceless animation & SRT pipelines or 47 proven persuasion levers?* Check out **Faceless Shorts & Animated Explainer Studio** or **47 Psychological Hooks Engine & Viral Opener Lab**.

## Optional Offline Hook Scorer (Node.js >= 20)

```bash
node scripts/shorts-hook-scorer.js --input assets/sample-input.json --out-dir ./shorts-hooks-output
```

## Guardrails & Boundaries

- **Zero paid tool calls ($0.00 default):** Never invent fake view stats or guaranteed viral promises. Always confirm before writing files on disk.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=viral-short-hook-script-studio&utm_campaign=skillvault-funnel
