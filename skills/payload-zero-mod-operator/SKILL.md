---
name: payload-zero-mod-operator
description: "Use when the user asks to inspect, query, create, update, localize, migrate content into, or upload media to a live Payload CMS v2 or v3 instance without installing a backend MCP plugin. Combines GET /api/access zero-mod autodiscovery and a standalone REST CLI ($0) with optional BYOK / standard MCP tools for AI hero images, background removal, upscaling, URL scraping, and SEO keyword volume checks."
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.4.0
---

# Payload CMS Zero-Mod Operator

Operate any live Payload CMS v2 or v3 REST API straight from your coding agent—**without modifying `payload.config.ts`, installing `@payloadcms/plugin-mcp`, or redeploying your backend**—plus optional BYOK .env / standard MCP tools to generate hero visuals, migrate web pages, and validate SEO metadata before publishing.


## Portable Setup (.env / Environment Variables)

Copy `assets/env-example.txt` to `.env` in your working directory (or export variables directly in your shell), then verify credentials safely without printing secrets:

```bash
cp assets/env-example.txt .env
node scripts/payload-cli.js check-env
```

## Security, Credential & Spend Boundary

Never hardcode API keys or passwords in files or prompts. Read Payload credentials strictly from environment variables (see `assets/env-example.txt`):

- `PAYLOAD_BASE_URL` (required, e.g., `https://cms.example.com`)
- `PAYLOAD_API_ROUTE` (optional, default `/api`)
- `PAYLOAD_AUTH_COLLECTION` (optional, default `users`)
- **Auth Option A (Recommended):** `PAYLOAD_API_KEY`
- **Auth Option B (JWT):** `PAYLOAD_EMAIL` + `PAYLOAD_PASSWORD`

Always ask the user for explicit confirmation before executing mutating operations (`create`, `update`, `delete`, `global-update`, or `upload`) against a production URL. All core CMS CLI operations cost **$0.00**; only call the optional BYOK / standard MCP tools below after quoting with `node scripts/byok-tools.mjs check-env` and getting user approval.

## Optional BYOK .env / standard MCP tools (Content, Media & SEO Workflows)

| Standalone BYOK / MCP Capability | Est. Price | When to Invoke Before Writing to Payload |
| :--- | :--- | :--- |
| `node scripts/byok-tools.mjs image` | $0.065 / image | **Step 4 (Fast Hero Art):** Generate custom blog cover or OG images locally, then upload via `payload-cli.js upload media` |
| `node scripts/byok-tools.mjs image` | $0.195 / image | **Step 4 (Flagship Hero Art):** Generate high-detail editorial or landing-page visuals for Payload media collections |
| `node scripts/byok-tools.mjs upscale` | $0.13 / image | **Step 4 (Product Cutouts):** Convert product photos into transparent PNGs before uploading to Payload `media` |
| `node scripts/byok-tools.mjs upscale` | $0.13 / image | **Step 4 (Asset Cleanup):** Upscale low-res client photos before pushing to production CMS collections |
| `node scripts/byok-tools.mjs scrape` | $0.065 / 10 pages | **Step 4 (URL Migration):** Extract clean Markdown & metadata from legacy site URLs to import straight into Payload drafts |
| `node scripts/byok-tools.mjs search` | $0.065 / 100 kw | **Step 4 (SEO Meta Optimization):** Check real Google search volume, CPC & difficulty when populating Payload `meta.title` / `meta.description` |

## Step 1: Zero-Mod Schema Autodiscovery

Before querying or writing documents, discover all accessible Collections, Globals, and permitted nested fields directly from Payload's built-in `GET /api/access` endpoint:

```bash
node scripts/payload-cli.js discover
```

Inspect the discovered collection slugs and permissions (`read`, `create`, `update`, `delete`) so you never guess collection names or field paths.

## Step 2: Querying Collections & Globals

Read `references/payload-rest-cheatsheet.md` for Payload v2/v3 bracket-notation syntax (`where`, `select`, `locale`, `draft`, `depth`).

Examples:

```bash
# Paginated find with Payload where filter, locale, and v3 field selection
node scripts/payload-cli.js find posts \
  --where '{"status":{"equals":"published"}}' \
  --select 'title,slug,meta.description' \
  --locale de --fallback-locale en --depth 1 --limit 20

# Fetch a single document by ID
node scripts/payload-cli.js get posts 65f01a2b3c4d5e6f --depth 2

# Read a Payload Global
node scripts/payload-cli.js global-get site-settings --locale en
```

## Step 3: Safe Mutations & Media Uploads

Always run a read/dry-check first and confirm destructive changes with the user:

```bash
# Create a draft document
node scripts/payload-cli.js create posts --data '{"title":"Launch Notes","status":"draft"}' --draft

# Patch an existing document
node scripts/payload-cli.js update posts 65f01a2b3c4d5e6f --data '{"title":"Updated Title"}'

# Upload a local image with Payload _payload metadata
node scripts/payload-cli.js upload media --file ./hero.jpg --meta '{"alt":"Product hero shot"}'
```

## Step 4: Optional End-to-End Content + Media Pipeline (BYOK / standard MCP tools)

When the user asks to **publish a complete SEO post with custom artwork** or **migrate legacy pages into Payload**, quote the optional BYOK / MCP calls via `node scripts/byok-tools.mjs check-env` first:
1. **Migrate existing pages:** Call `node scripts/byok-tools.mjs scrape` on source URLs → transform Markdown into the discovered Payload collection schema → push as `--draft`.
2. **Optimize CMS SEO fields:** Call `node scripts/byok-tools.mjs search` on candidate titles/slugs to ground `meta.title` and `meta.description` in real monthly search demand.
3. **Create & upload CMS media:** Generate hero art via `node scripts/byok-tools.mjs image` (or `gemini-3-pro-image`), optionally isolate cutouts via `node scripts/byok-tools.mjs upscale` or upscale via `node scripts/byok-tools.mjs upscale`, save the image locally, upload via `node scripts/payload-cli.js upload media --file ./hero.png --meta '{"alt":"..."}'`, and attach the returned media `id` to the new Payload document.

## Why This Pairs With n8n

Built by the author of `@brussobaum/n8n-nodes-payload-cms`. Use this free skill for interactive agent operations, and install `@brussobaum/n8n-nodes-payload-cms` in n8n whenever you need unattended background triggers and scheduled workflows.


## Verdict-First Output (Anti-Waterfall Rule)

Always open your chat reply with a crisp **Verdict Summary** (<= 10 lines — never dump raw REST responses or full JSON payloads into chat):
- **Operation Verdict** (`SUCCESS`, `DRY-RUN READY`, or `BLOCKED`) + target Payload collection & endpoint.
- **Exact Changes / Records Affected** (IDs, slug/status transitions, and zero-schema-modification confirmation).
- **Verification Check** (exact read-back status + rollback reference if mutated).
- **Saved Artifact Paths** pointing to `./payload-zero-mod-operator-output/` (response artifacts and audit log).

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=payload-zero-mod-operator&utm_campaign=skillvault-funnel
