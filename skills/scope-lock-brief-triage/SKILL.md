---
name: scope-lock-brief-triage
description: >-
  Turn messy, overloaded, or vague prompts, Slack/meeting threads, and multi-goal feature
  requests into a crisp, locked Scope Contract before any work starts. Separates the single
  primary goal from deferred items, compresses long threads into facts/decisions/open
  questions, writes a ready-to-run prompt, and asks at most one unblocking question with
  a recommended default. Supports English and German (EN/DE). Use when a request feels
  too broad, risky, or cluttered, or when the user asks to triage, compress, or scope-lock
  a brief. Do not use for full strategic issue trees or deep system-prompt design.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Scope Lock: Brief & Prompt Triage

Stop burning time and tokens on **messy, five-in-one prompts**. Runs **100% in pure chat** with zero setup, zero scripts, zero terminal, and zero external calls.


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

## Adaptive Rule (Match Effort to Input)

- **Already clear & small?** Answer directly — zero ceremony, no triage table.
- **Long thread or chat dump?** Compress to verified facts, decisions, open questions, and next action.
- **Overloaded or vague?** Produce the **Locked Scope Contract** below before touching anything risky.
- **Language:** Match the user's language automatically (**English or German**, preserving technical terms and *du* / *Sie* tone).

Read `references/triage-patterns.md` only when routing complex multi-team threads or ambiguous high-risk requests.

## Locked Scope Contract (Verdict-First, Anti-Waterfall — Max 15 Lines)

1. **Primary Goal (1 line):** The single highest-impact outcome to execute first.
2. **In Scope Now:** 1–3 concrete actions with a clear done check.
3. **Explicitly Deferred:** Everything bundled in the prompt that should wait (so nothing gets dropped silently).
4. **Verified vs. Missing Facts:** Mark stated facts vs. missing logs/links/inputs (never invent missing context).
5. **Ready-to-Run Prompt:** Clean copy-paste brief (`Context`, `Goal`, `Constraints`, `Success Check`).
6. **One-Question Unblocker:** At most **one** sharp question with a `(Recommended)` default.

## Guardrails

- **Never fabricate missing decisions, deadlines, or logs.** If a thread wasn't pasted, flag it explicitly as `Missing`.
- **Zero destructive assumptions:** Always defer migrations, schema changes, or public posts into *Explicitly Deferred* until explicitly approved.
- **Zero setup (`$0.00`):** Runs completely in chat with no required files or network access.

## After Delivering

Offer one crisp next move: *"Reply `Go` to execute the Primary Goal above, or paste the missing thread/log to refine the contract."*

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=scope-lock-brief-triage&utm_campaign=skillvault-funnel
