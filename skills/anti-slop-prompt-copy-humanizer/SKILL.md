---
name: anti-slop-prompt-copy-humanizer
description: >-
  Rewrite robotic AI-generated drafts into crisp, human-sounding copy by catching
  overused AI clichés, throat-clearing intros, filler hedging, repetitive sentence
  rhythm, and weak abstract nouns. Scores drafts 0-100 across deterministic anti-slop
  detectors, preserves verified facts and numbers intact, and returns clean rewrites
  plus a line-level change audit. Use when the user asks to humanize AI text, remove
  AI slop, or sharpen robotic copy. Not for bypassing academic AI detection tools.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.3.0
---

# Humanize AI Copy & Kill Generic AI Slop

Strip robotic LLM phrasing and ship writing that reads like a sharp human specialist wrote it for the exact register you need. Runs **100% in pure chat at $0.00** with zero setup, zero API keys, and zero required permissions.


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

## Step 1: Detect or Match Register (Default — Pure Chat, Zero Setup)

When the user pastes any draft, auto-detect its register (or use the one they specify) and preserve 100% of verified facts, numbers, URLs, citations, equations, and code blocks:

1. **`academic`** (papers, abstracts, theses, literature reviews, grant proposals):
   - **Keep formal scholarly tone:** Never inject contractions, slang, or punchy 4–8 word LinkedIn-style sentences.
   - **Lock scholarly evidence:** Keep citations (`(Smith et al., 2024)`, `[12]`), statistics (`p = 0.014`, `n = 142`, `95% CI`), equations/LaTeX, and legitimate domain terminology (`robust standard errors`, `robustness check`, `statistically significant`, `"In conclusion"`).
   - **Strip universal + academic AI-slop tells** (see `references/ai-slop-blocklist.md`): *delve, multifaceted, intricate, meticulous, paramount, burgeoning, bolster, garner, linchpin, ever-evolving, rapidly evolving, shed light on, pave the way, plays a pivotal/crucial/vital role, serves as a, comprehensive overview*.
   - **Collapse stacked hedges & inflated verbiage:** *could potentially be suggested* → *suggests*; *due to the fact that* → *because*; *utilize* → *use*; *in order to* → *to*.
   - **Allow scholarly cadence & passive voice:** Standard methods/results passive voice up to **40%** of sentences and balanced 14–28 word sentences.
2. **`technical`** (docs, RFCs, READMEs, postmortems):
   - Direct, precise engineering prose. Keep commands, code blocks, metrics, and engineering terms (`robust error handling`, `robustness`). Passive tolerance **25%**.
3. **`marketing`** (landing pages, cold emails, ads, social posts):
   - Active voice (passive <= **15%**), mixed punchy cadence (4–22 words), zero hype clichés (*game-changer, seamless, elevate, synergy, unlock the power*) and no robotic openers/closers (*"In today's fast-paced world"*, *"In conclusion"*).
4. **`conversational`** (default when no specialized signals appear):
   - Clear, natural prose for blogs, memos, essays, and founder notes (passive <= **18%**).

## Step 2: Register-Calibrated Human Voice Score (0–100)

Start at **100** and apply the rules for the detected (or requested) register. These thresholds match `scripts/ai-slop-humanizer-linter.js` exactly:

| Signal | `marketing` | `conversational` | `technical` | `academic` |
| :--- | :---: | :---: | :---: | :---: |
| Universal AI clichés (`-6` each, cap `-48`) | Yes | Yes | Yes | Yes |
| Academic/technical AI tells (`-6` each, cap `-48`) | — | — | Yes | Yes |
| Domain-term protection (`robust standard errors`, `robust error handling`) | — | — | Protected | Protected |
| `"In conclusion"` closer penalty (`-8`) | Penalized | Penalized | Exempt | Exempt |
| Em-dash limit | 1 / 120 words (`-4`, cap `-16`) | 1 / 120 words (`-4`, cap `-16`) | 1 / 150 words (`-3`, cap `-12`) | 1 / 200 words (`-3`, cap `-12`) |
| Flat cadence penalty (abbreviation-safe split) | ≥3 sents & SD < 4.0 (`-10`) | ≥3 sents & SD < 4.0 (`-10`) | ≥3 sents & SD < 3.0 (`-8`) | ≥4 sents & SD < 2.2 (`-6`) |
| Overlong avg sentence penalty | — | — | Mean > 30 words (`-6`) | Mean > 34 words (`-6`) |
| Passive voice threshold (`-6` if exceeded) | > 15% | > 18% | > 25% | > 40% |
| Robotic opener / closer (`-8`) | Yes | Yes | Yes (excl. *In conclusion*) | Yes (excl. *In conclusion*) |
| Stacked hedges (`-4` each, cap `-12`) | — | — | Yes | Yes |
| Wordy filler (`-3` each, cap `-12`) | — | — | Yes | Yes |

Verdicts: **`PASS_HUMAN` (85–100)** · **`LIGHT_POLISH` (60–84)** · **`HEAVY_AI_SLOP` (0–59)**.

## Step 3: Verdict-First Output Format (Anti-Waterfall)

- **Default (Compact Audit + Rewrite):**
  1. **Score Line:** `REGISTER: academic | BEFORE: 27/100 (HEAVY_AI_SLOP) → AFTER: 100/100 (PASS_HUMAN)`
  2. **Top 3 Fixes Applied:** Short bullets naming the exact clichés, stacked hedges, wordy fillers, or cadence fixes made — plus any protected domain terms kept intact.
  3. **Clean Rewrite:** Ready to copy and paste immediately (no meta-commentary preamble).
- **Rewrite-Only Shortcut:** If the user says *"rewrite only"*, *"just clean it"*, or *"no commentary"*, return **only** the cleaned prose with zero preamble or score line.
- **Voice-Sample Matching (Optional):** If the user pastes 2–3 sentences of their own writing, extract and mirror their sentence-length range, contraction habit, punctuation style, and plain vocabulary instead of imposing a generic voice.
- **Multilingual & EN/DE Code-Switching:** Keep the dominant language of the input (never silently translate). Preserve natural code-switching terms. In German drafts, strip German AI clichés (*bahnbrechend, nahtlos, in der heutigen schnelllebigen Welt, spielt eine entscheidende Rolle, tauchen wir ein, umfassender Überblick, ganzheitlich*) and fix stiff English translationese without dropping formal *Sie* / *du* register.

If the user passes a batch or requests a saved report, write full diagnostic details to `./humanizer-output/` instead of dumping raw tables into chat.

## After Delivering

Offer one crisp next move: *"Want a rewrite-only copy in your own voice sample, a tighter academic pass, or three punchier opening lines?"*

> *Need full conversion-page surgery or 47 proven scroll-stopping openers?* Check out **Anti-AI-Slop Landing Page CRO Rewriter**, **Anti-Slop Website & App Redesign Studio**, or **47 Psychological Hooks Engine**.

## Optional Offline Batch Linter (Node.js >= 20)

```bash
# Marketing / general draft (auto-detects register)
node scripts/ai-slop-humanizer-linter.js --input assets/sample-input.json --out-dir ./humanizer-output

# Academic abstract / paper section (auto-detects or force --register academic)
node scripts/ai-slop-humanizer-linter.js --input assets/sample-academic-input.json --register academic --out-dir ./humanizer-output
```

## Guardrails & Boundaries

- **Zero paid calls ($0.00 default):** Runs locally or in pure chat with no API keys required.
- **No fabricated facts or citations:** Never invent statistics, quotes, DOIs, or study results. Keep verified numbers, links, equations, and code blocks verbatim.
- **Academic integrity:** Built for editorial clarity, concision, and natural register — not to bypass academic plagiarism/integrity policies or misrepresent authorship.
- **File safety:** Always ask for explicit user approval and confirmation before modifying files on disk.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=anti-slop-prompt-copy-humanizer&utm_campaign=skillvault-funnel
