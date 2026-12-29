---
name: academic-prose-clarity-editor
description: >-
  Edit dense or bloated academic drafts into crisp, journal-ready prose while keeping
  every citation, statistic, DOI, LaTeX equation, and verbatim quote intact. Audits
  nominalizations, throat-clearing openers, stacked hedges, wordy fillers, contractions,
  and IMRaD passive voice on a 0-100 Clarity Score, then runs a deterministic
  token-preservation proof. Use when the user asks to tighten a paper, abstract, thesis,
  or grant draft. Not for fabricating citations or evading plagiarism checks.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Academic Prose Clarity & Journal Style Editor

Turn stiff, bureaucratic academic paragraphs into lucid, authoritative journal prose — **and prove that not one citation, p-value, sample size, DOI, equation, or verbatim quote changed.** Runs 100% locally or in pure chat at **$0.00**.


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

## Step 1: Identify IMRaD Section & Lock Protected Tokens

When the user pastes a draft (or asks to edit a section), detect or apply the IMRaD section so passive-voice and cadence targets match scholarly norms:

| Section | Passive Ceiling | Style Priority |
| :--- | :---: | :--- |
| `abstract` | 30% | Maximum density, zero throat-clearing, crisp finding lead |
| `introduction` | 25% | Active problem framing, clear gap, tight subject-verb pairs |
| `methods` | 55% | Procedure clarity; passive voice standard where actor is irrelevant |
| `results` | 40% | Concrete statistical reporting, zero hedging over measured output |
| `discussion` | 25% | Calibrated interpretation, single clean hedges, crisp limits |
| `general` | 25% | Balanced journal clarity (default) |

**Never alter or drop any Protected Token:**
- Citations: `(Smith et al., 2024)`, `(Müller & García, 2022, p. 14)`, `[12]`, `[1–3]`
- Statistics & numbers: `p = 0.014`, `n = 142`, `95% CI [3.1%, 25.3%]`, `14.2%`, years
- Identifiers & math: DOIs (`10.xxxx/...`), LaTeX (`$...$`), equations
- Verbatim double-quoted passages (`"..."`, `“...”`)
- Legitimate domain terminology (e.g. `robust standard errors`, `robustness check`, `statistically significant`)

## Step 2: Apply the Clarity & Grace Editing Pass

Consult `references/williams-clarity-rubric.md` when editing complex paragraphs:
1. **Unpack nominalizations into live verbs:** *conduct an analysis of* → *analyze*; *make a determination of* → *determine*; *utilization of* → *use*; *implementation of* → *implement*; *facilitation of* → *facilitate*; *investigation of* → *investigate*.
2. **Cut throat-clearing & expletive openers:** *It is important to note that* → delete; *There are several factors that influence* → *Several factors influence*; *It can be observed that* → delete.
3. **Collapse stacked hedges & vague quantifiers:** *could potentially suggest* → *suggests*; *may possibly indicate* → *indicates*; flag bare *very significant* or *a lot of* for precise metrics or citations.
4. **Replace wordy fillers:** *due to the fact that* → *because*; *in order to* → *to*; *a large number of* → *many*; *in the event that* → *if*; *prior to* → *before*; *subsequent to* → *after*; *with regard to* → *regarding*.
5. **Shorten interrupted subject-verb clauses:** Keep grammatical subjects and main verbs within 12 words; split sprawling 38+ word sentences cleanly without losing logical connectors.
6. **Strip informal contractions outside verbatim quotes:** *don't* → *do not*; *isn't* → *is not*; *can't* → *cannot*.

## Step 3: Score & Prove Invariant Preservation

Run the deterministic Node >= 20 auditor when a terminal is available (cost **$0.00**):

```bash
# Audit original draft only
node scripts/academic-prose-auditor.js --input assets/sample-input.json --out-dir ./prose-output

# Audit original AND prove zero token drift in revisedText
node scripts/academic-prose-auditor.js --input draft-and-revision.json --section methods --out-dir ./prose-output
```

Verdicts:
- **`JOURNAL_READY`** (85–100, and invariant `PASS` if revised)
- **`REVISION_NEEDED`** (60–84, and invariant `PASS` if revised)
- **`HEAVY_PROSE_BLOAT`** (0–59)
- **`INVARIANT_BREACH`** (ANY dropped or mutated citation, statistic, DOI, LaTeX expression, or verbatim quote forces immediate fail!)

## Step 4: Verdict-First Output Format (Anti-Waterfall)

Lead with a compact verdict in chat — never dump raw checklists or bloated diff tables:
1. **Verdict Line:** `SECTION: discussion | BEFORE: 42/100 (HEAVY_PROSE_BLOAT) → AFTER: 96/100 (JOURNAL_READY) | INVARIANTS: PASS (100% locked)`
2. **Top 3 Clarity Fixes:** Concise bullets naming the exact nominalizations, fillers, hedges, or clause splits applied.
3. **Clean Revised Prose:** Ready to paste straight into your manuscript (zero meta-commentary preamble).
4. **Saved Artifacts (when writing files):** `./prose-output/prose-audit.md`, `prose-issues.csv`, `prose-audit.json`.

> *Next in the Academic Suite:* Check APA 7 / MLA 9 / Chicago / IEEE quoting & orphan citations with **Academic Quote & Citation Standards Checker**, verify facts with **Academic Facts & Primary Source Researcher**, stress-test your argument with **Academic Argumentation Defender & Reviewer-2 Lab**, or back claims with peer-reviewed studies using **Back Up Academic Claims with Real Evidence**.

## Guardrails & Boundaries

- **Zero paid calls ($0.00):** Runs purely in chat or offline Node.js with zero API keys.
- **Zero fabrication:** Never invent missing sample sizes, citations, p-values, or literature references.
- **Approval gate:** Always ask for explicit user approval and confirmation before overwriting manuscript files on disk.
- **Academic integrity:** Improves clarity, concision, and precision — never for bypassing plagiarism detection or misrepresenting authorship.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=academic-prose-clarity-editor&utm_campaign=skillvault-funnel
