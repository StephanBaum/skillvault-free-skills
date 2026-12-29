---
name: kinetic-captions-ffmpeg-shorts-cutter
description: >-
  Turn long videos or transcripts into retention-scored 9:16 Shorts/Reels with
  word-highlighted kinetic ASS subtitles, mobile safe-zone checks, silence-gap trimming,
  and ready-to-run FFmpeg cut scripts. Validates 0-3s hooks, flags captions covered by
  TikTok/Reels UI overlays, and exports clean cutlists plus ASS caption files. Use when
  the user asks for kinetic captions, ASS subtitles, or FFmpeg Shorts auto-cutting. Not
  for interactive multi-track editing inside Premiere or CapCut.
license: MIT
compatibility: Claude Code, Cursor, Codex CLI, Gemini CLI, OpenClaw (Node.js >= 20 · BYOK .env or Any MCP)
version: 1.1.0
---

# Kinetic Captions & Shorts Auto-Cutter (FFmpeg + ASS)

Ship crisp, word-highlighted **9:16 animated captions** in seconds—**no Python, no Whisper weights, no broken installs**.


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
| `tts` | `node scripts/byok-tools.mjs tts --text "Spoken script..." --out ./voiceover.mp3 [--voice 21m00Tcm4TlvDq8ikWAM]` | `ELEVENLABS_API_KEY` / `OPENAI_API_KEY` | Requires key or MCP |

> **Credential Boundary:** Never hardcode keys in prompts or code. Keep all keys strictly in `.env` or shell environment variables (`ELEVENLABS_API_KEY`, `OPENAI_API_KEY`).

## Step 1: Choose Input Path & Confirm Spend First

1. **Offline Mode ($0.00 — Default):**
   Accept pasted/file SRT text, WebVTT text, or word-level timestamp JSON (`[{ word, start, end }]`). Run `scripts/kinetic-captions-builder.js` locally at **$0.00**.
2. **Optional Cloud Word-Timestamp Mode (~$0.0048/min):**
   If the user provides a public HTTPS video/audio URL with no transcript, quote cost and **ask for explicit user approval** before calling `node scripts/byok-tools.mjs tts`:
   - `body.audio_url`: public HTTPS URL (YouTube/TikTok/hosted MP4/MP3)
   - `body.model_id`: `"scribe_v2"`
   - `body.timestamps_granularity`: `"word"`
   - `body.expected_duration_minutes`: realistic audio length in minutes (prevents oversized holds)

> **Smart defaults:** If the user omits style or margins, default to `style: "hormozi-pop"`, `resolution: 1080x1920`, `marginBottom: 420`, `marginRight: 160`, `maxWordsPerChunk: 3`.

## Step 2: Run the Deterministic ASS & FFmpeg Builder

```bash
node scripts/kinetic-captions-builder.js --input <captions.json> --out-dir ./kinetic-captions-output
```

Three built-in ASS presets (documented in `references/ass-safe-zones-and-styles.md`):
- **`hormozi-pop`** — punchy bold uppercase chunks with `\fscx115\fscy115` pop-in + yellow/lime accent word
- **`karaoke-kf`** — smooth syllable/word fill sweep using true ASS `{\kf<centiseconds>}` tags
- **`highlight-pill`** — clean rounded-box high-contrast caption block with per-word emphasis

Automated QA checks:
- **Chunking:** 2–4 words per card, max 18 characters per line.
- **Reading Speed:** Flags any cue exceeding `22 chars/sec`.
- **9:16 Safe Zone Gate:** Flags `SAFE_ZONE_VIOLATION` if `marginBottom < 320` or `marginRight < 140` on `1080x1920` (prevents TikTok/Reels buttons & captions from overlapping).
- **Files Saved to `./kinetic-captions-output/`:**
  - `captions.ass` — ready for FFmpeg `libass`, Aegisub, or VLC
  - `render-short.sh` — macOS/Linux FFmpeg crop + caption burn + `-14 LUFS` loudnorm script
  - `render-short.ps1` — Windows PowerShell FFmpeg render script
  - `caption-qa-report.json` — chunk timing, CPS, safe-zone check, and verdict

## Step 3: Verdict-First Output Format (Anti-Waterfall)

1. **Verdict Line:** `VERDICT: READY_TO_RENDER | STYLE: hormozi-pop | CUES: 14 | MAX CPS: 17.8 | SAFE ZONE: PASS`
2. **Top 3 QA Findings:** Exact safe-zone status, fastest-reading cue, and any margin/speed warnings.
3. **One-Line Render Command:** Ready to copy-paste for the user's OS (macOS/Linux or Windows).
4. **Saved Artifacts:** List generated files inside `./kinetic-captions-output/`.

## Guardrails & Boundaries

- **Pre-spend confirmation:** Never run `node scripts/byok-tools.mjs tts` without quoting expected cost and receiving explicit approval.
- **File safety:** Ask before overwriting existing output videos or folders outside `./kinetic-captions-output/`.
- **Honest scope:** The script creates the verified `captions.ass` and runnable FFmpeg scripts; actual MP4 encoding requires FFmpeg with `libass` installed on the user's machine.

## Companion Paid Skills & Bundles (SkillVault Studio)

Enjoying this free MIT skill? Explore the full **SkillVault Studio** dual-mode (BYOK `.env` + MCP) catalog — all 93 paid production skills (**$738.84 individual value**) or the **SkillVault Complete All-Access Vault (All 111 Skills) ($49)**:

| Skill | Category | Price | Outcome |
| :--- | :--- | ---: | :--- |
| [**Lead Audit Sniper**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=lead-audit-sniper) | Sales & Lead Gen | $9.99 | Turn 1 prompt into a verified, audit-backed B2B prospect list |
| [**Hormozi $100M Sales Playbook OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=hormozi-sales-playbook) | Sales & Lead Gen | $4.99 | The complete $100M Offers, Leads, Money Models & C.L.O.S.E.R. engine — with real math |
| [**SOC 2 & ISO Evidence Collector**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=soc2-evidence-collector) | Security & Compliance | $15 | Assemble a timestamped SOC 2 CC6–CC9 evidence packet in 3 minutes |
| [**Company Due-Diligence Dossier**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=due-diligence-dossier) | Finance & Investing | $15 | Official registry, finance, news & risk flags — compiled in 1 prompt |
| [**MECE & Pyramid Problem Structuring OS**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=mece-structuring) | Strategy & Consulting | $9 | Zero gaps, zero overlaps — deterministic McKinsey MECE trees & SCQA briefs in 1 prompt |
| [**SEO & AI Overview Competitor Gap Engine**](https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=seo-ai-overview-gap-engine) | Research & SEO | $9.99 | Find 100+ competitor SEO & AI Overview gaps for ~$0.08 — skip $129/mo suites |

- **Primary Catalog & Bundles:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=skillvault-funnel&utm_content=skill-md-footer
- **Agensi.io (Zero-API-Key Managed MCP):** https://www.agensi.io/creators/stephano?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=skillvault-funnel
- **Whop All-Access Pass:** https://whop.com/brussobaum-de/products?utm_source=free-skill&utm_medium=kinetic-captions-ffmpeg-shorts-cutter&utm_campaign=skillvault-funnel
