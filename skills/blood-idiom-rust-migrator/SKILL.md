---
name: blood-idiom-rust-migrator
description: >-
  Audit Blood (.blood) source files and Rust-to-Blood code migrations against Blood v0.0.25
  syntax rules. Strips line comments, raw strings, and triple-quoted strings before checking
  16 real traps (let mut, :: paths, as casts, |x| closures, bare Some/Ok/Err, C block comments,
  needs/fails before return type, dotted "$obj.field" interpolation, silent clones, and legacy
  blood.toml manifests). Also decodes blood --json check refusal codes and maps fixes to
  built-in blood rewrite passes. Use when writing, reviewing, fixing, or migrating Blood code.
  Not a replacement for running blood check locally.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.0.0
---

# Blood Idiom & Rust-to-Blood Syntax Auditor

Blood (`anomalyco/blood`, pre-alpha `v0.0.25`) looks superficially like Rust, so AI coding agents routinely hallucinate `let mut`, `::`, `as u64`, `|x|`, `use`, `Some(x)`, and `blood.toml`. Audit every `.blood` file and manifest before running `blood check`.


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

## Step 1: Gather Inputs

Accept any of:
- Inline `.blood` source snippet or array of `{ path, content }` files (including `package.blood` / `blood.toml`).
- Optional `diagnostics` array from `blood --json check` or pasted `compilerOutput` text.

Read `references/blood-v025-idioms-and-diagnostics.md` when decoding unfamiliar refusal codes or generating rewrite commands.

## Step 2: Run Offline Auditor (Node.js >= 20, $0.00)

```bash
node scripts/blood-idiom-auditor.js --input assets/sample-input.json --out-dir ./blood-idiom-output
```

Add `--run-blood --project-dir <path>` **only** if the user has `blood` installed locally (runs with `shell: false` and a 15s timeout). Without it (or if `blood` is missing), the auditor sets `compilerStatus: "STATIC_AUDIT_ONLY"` and caps clean results at `STATIC_CLEAN_NEEDS_BLOOD_CHECK`.

Writes:
- `verdict-report.md` — Sharp verdict, top 3 findings, decoded diagnostics, and rewrite commands
- `findings.csv` — Ranked defects (`FATAL` / `MAJOR` / `MINOR`) with exact line and Blood v0.0.25 fix
- `rewrite-plan.json` — Applicable `blood rewrite --pass` commands
- `idiom-scorecard.json` — Machine-readable audit payload

## Step 3: Verdict-First Output Format (Anti-Waterfall)

1. **Verdict Line:** `VERDICT: NEEDS_SYNTAX_FIXES (20/100) | COMPILER: STATIC_AUDIT_ONLY | FATAL: 4 | MAJOR: 1`
2. **Top 3 Fixes:** Rule, `file:line`, why Blood rejects it, and exact v0.0.25 replacement.
3. **Rewrite / Verification Commands:** Copy-paste `blood rewrite --pass ...` (note Linux/macOS only) and `blood check && blood lint`.
4. **Saved Artifacts:** Paths under `./blood-idiom-output/`.

## Guardrails & Boundaries

- **Zero fake verification:** Never report `COMPILER_VERIFIED` unless local `blood --json check` actually exited `0` with 0 diagnostics.
- **Zero paid calls ($0.00):** Runs completely offline with zero API keys or external tools.
- **Approval gate:** Always ask for explicit user approval before modifying existing `.blood` files or running `blood rewrite --apply`.
- **Pre-alpha notice:** Blood changes before 1.0 with no backward compatibility; crypto/TLS modules are unaudited.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=blood-idiom-rust-migrator&utm_campaign=skillvault-funnel
