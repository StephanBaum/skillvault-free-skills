---
name: eu-us-company-kyb-checker
description: "Use when the user asks to verify a European or US company against official government registries (KYB), check EU VAT VIES numbers, detect dissolved or newly formed shell entities, confirm a counterparty's legal standing before onboarding or invoicing, or generate a KYB verification register via BYOK .env company registry CLI, free SEC EDGAR fallback, or any connected KYB MCP."
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# EU & US Official Company KYB Checker

Verify whether a prospect, vendor, SaaS customer, or agency partner is an active, legitimately registered entity across US Secretary of State and European commercial registers—powered by **free Corpo API register search** via BYOK .env or any connected MCP and a deterministic KYB scoring script.


## Universal Execution Modes (BYOK `.env`, Free Fallbacks, or Any MCP)

This portable edition works on **any** agent platform (Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw) with **zero vendor lock-in**. Resolve tools in this priority order:

1. **Connected MCP Server (Optional):** If the user already has Firecrawl MCP, Brave MCP, ElevenLabs MCP, or equivalent standard MCP / built-in agent tools connected, you may call them directly after budget confirmation.
2. **BYOK via `.env` / Environment Variables (Bundled Zero-Dep Runner):** Copy `assets/env-example.txt` to `.env` (or export variables in the shell) and run `scripts/byok-tools.mjs`. Always run `check-env` first so you know which providers are configured without ever reading or printing secret values:

```bash
node scripts/byok-tools.mjs check-env
```

3. **Free Zero-Key Fallbacks Available Immediately:** `company` work right away with **$0.00 API cost** even when `.env` is empty.

| Capability | Bundled BYOK Command | Supported `.env` Keys (any 1) | Free Zero-Key Fallback |
| :--- | :--- | :--- | :--- |
| `company` | `node scripts/byok-tools.mjs company --query "Acme Corp" [--jurisdiction us_de] [--out company.json]` | `OPENCORPORATES_API_TOKEN` / `COMPANIES_HOUSE_API_KEY` / `APOLLO_API_KEY` / `SEC_USER_AGENT` | Yes (Free public OpenCorporates/SEC EDGAR company lookup (optional key raises rate limits)) |

> **Credential Boundary:** Never hardcode keys in prompts or code. Keep all keys strictly in `.env` or shell environment variables (`OPENCORPORATES_API_TOKEN`, `COMPANIES_HOUSE_API_KEY`, `APOLLO_API_KEY`, `SEC_USER_AGENT`).

## Standalone Execution Map (BYOK .env, Free Fallbacks, or Standard MCP)

| Step | Purpose | BYOK .env / standard MCP tools | Typical Cost |
| :--- | :--- | :--- | :--- |
| Register Coverage | Check supported countries/states & fields | `node scripts/byok-tools.mjs company` | **Free ($0.00)** |
| Official Search | Search official business registers by name or reg ID | `node scripts/byok-tools.mjs company` | **Free ($0.00)** |
| Official Profile | Pull full legal standing, status & incorporation date | `node scripts/byok-tools.mjs company` | ~$0.065/call |
| KYB Verify | Official register cross-verification verdict | `node scripts/byok-tools.mjs company` | ~$0.065/call |
| EU VAT VIES | Validate EU VAT ID status & registered entity name | `node scripts/byok-tools.mjs company` | ~$0.065/call |
| Fast VAT Fallback | Cross-check VAT format & VIES status | `node scripts/byok-tools.mjs company` | ~$0.0281/call |

> Failed tool calls via BYOK / local CLI cost **$0.00**. `scripts/kyb-risk-check.js` runs 100% locally offline with zero external network calls.

## Inputs to Collect (Smart Defaults Supported)

Infer defaults when given a short prompt:
1. **Company name(s)** or **registration number / EU VAT ID**
2. **Jurisdiction hint** (optional, e.g., `de`, `gb`, `us_de`, `fr`)
3. **Mode** (`free-search` default, `full-kyb`, or `dry-run` on `assets/sample-kyb.json` at **$0.00**)

## Step 1: Mandatory Pre-Spend Budget Receipt

Before calling any paid verification tool (`node scripts/byok-tools.mjs company`, `.profile`, `.vat.verify`, `node scripts/byok-tools.mjs company`), present this receipt and wait for explicit approval:

| Tier | Scope | Tools Called | Est. Cost |
| :--- | :--- | :--- | ---: |
| **Tier 0 (Free — Default)** | Coverage check + official register search + deterministic KYB card | `node scripts/byok-tools.mjs company` & `.search` + Node scorer | **$0.00** |
| **Tier 1 (Recommended — 1 Entity)** | Official register profile + KYB verify + EU VAT VIES check | `.profile` + `.verify` + `.vat.verify` | **~$0.13 – $0.20** |
| **Tier 2 (Batch Onboarding — 5 Entities)** | Full profile + VAT check across up to 5 vendors | Up to 10 paid verification calls | **~$0.45 – $0.75** |

Ask: *"Reply **Tier 0** (Free), **Tier 1 (~$0.19)**, or **Tier 2 (~$0.65)** to proceed."*

## Step 2: $0.00 Dry-Run Sample Test (Optional)

Run the bundled deterministic engine against the included 4-entity sample fixture at $0.00 cost:

```bash
node scripts/kyb-risk-check.js --input assets/sample-kyb.json --out-dir ./kyb-check-output --as-of 2026-11-22
```

## Step 3: Query Official Business Registers

1. Call `node scripts/byok-tools.mjs company` if jurisdiction availability needs confirmation, then run `node scripts/byok-tools.mjs company` (**Free**) with the exact legal name or registration number.
2. If Tier 1+ is approved, enrich each candidate with `node scripts/byok-tools.mjs company` or `node scripts/byok-tools.mjs company`, and validate any supplied EU VAT ID via `node scripts/byok-tools.mjs company` (or `node scripts/byok-tools.mjs company`).
3. Save normalized entity records into `kyb-raw.json` with fields: `tradingName`, `legalName`, `registrationNumber`, `jurisdiction`, `status`, `incorporationDate`, `vatNumber`, `vatStatus`, `address`, and `sourceUrl`. Never invent dates or registration IDs—use `Unconfirmed` if missing.

## Step 4: Deterministic KYB Scoring & Verification Card

Read `references/kyb-jurisdiction-checklist.md` and `assets/kyb-card-template.md`, then run:

```bash
node scripts/kyb-risk-check.js --input kyb-raw.json --out-dir ./kyb-check-output
```

Review `./kyb-check-output/kyb-register.csv`, `./kyb-check-output/kyb-verification-card.md`, and `./kyb-check-output/kyb-report.json`, and summarize every `HOLD` or `REVIEW` flag clearly for the operator.

## Example Session

- **Prompt:** `"Run a quick EU KYB & VAT check on Example Robotics GmbH (DE319482710) before we sign their vendor agreement."`
- **Execution:** Runs free `node scripts/byok-tools.mjs company` → presents Tier 1 receipt → confirms active Handelsregister status & valid VIES VAT → runs `node scripts/kyb-risk-check.js` → delivers timestamped `PASS` verification card (96/100 score).

## Verdict-First Output (Anti-Waterfall Rule)

Always open your chat reply with a crisp **Verdict Summary** (<= 10 lines — never dump raw registry payloads or JSON into chat):
- **KYB Clearance Verdict** (`PASS`, `MANUAL REVIEW`, or `HIGH RISK`) + legal entity status & jurisdiction.
- **Top 3 Registry & Sanctions Checks** (official registration ID, active standing, officer/UBO & sanctions flags).
- **Missing Verification Steps** (any manual registry docs still needed before onboarding).
- **Saved Artifact Paths** pointing to `./kyb-check-output/` (`kyb-register.csv`, KYB card report, and summary JSON).

## Known Limitations & Boundaries

- Automated KYB checks summarize public registry & VIES data for operational onboarding triage; this skill does **not** perform regulated AML/KYC sanctions screening or replace licensed legal/compliance advice.
- Requires **Node.js >= 20** for `scripts/kyb-risk-check.js`.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=eu-us-company-kyb-checker&utm_campaign=skillvault-funnel
