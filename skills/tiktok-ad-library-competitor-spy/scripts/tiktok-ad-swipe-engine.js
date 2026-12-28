#!/usr/bin/env node
/**
 * tiktok-ad-swipe-engine.js — Deterministic TikTok Ad Library winner & hook analyzer.
 * Zero external dependencies. Runs offline ($0.00).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DAY_MS = 24 * 60 * 60 * 1000;

const HOOK_RULES = [
  {
    archetype: 'Contrarian',
    patterns: [
      /\b(stop|don't|never|myth|wrong|lie|nobody tells|everyone gets|actually|quit|ditch|replace)\b/i,
    ],
  },
  {
    archetype: 'Social Proof',
    patterns: [
      /\b(reviews?|customers?|million|thousand|\d+k\+?|rated|stars?|viral|sold out|doctors?|trusted|switched)\b/i,
    ],
  },
  {
    archetype: 'Offer/Urgency',
    patterns: [
      /\b(\d+%\s*off|discount|free shipping|bundle|deal|sale|limited|today only|last chance|save \$|bogo|code)\b/i,
    ],
  },
  {
    archetype: 'Demo/Before-After',
    patterns: [
      /\b(before|after|watch|unbox|pov|try on|test|results? in|in \d+ days?|day \d+|transformed|how i)\b/i,
    ],
  },
  {
    archetype: 'Pain/Problem',
    patterns: [
      /\b(tired of|sick of|struggling|hate|fix|problem|waste|expensive|slow|broken|finally|why your|hurts?)\b/i,
    ],
  },
];

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--input' && argv[i + 1]) args.input = argv[++i];
    else if (argv[i] === '--out-dir' && argv[i + 1]) args.outDir = argv[++i];
  }
  return args;
}

function parseDateMs(val) {
  if (!val) return null;
  if (typeof val === 'number' && Number.isFinite(val)) {
    return val > 1e12 ? val : val * 1000;
  }
  const ms = Date.parse(String(val));
  return Number.isFinite(ms) ? ms : null;
}

function parseReachMidpoint(ad) {
  if (typeof ad.reachMidpoint === 'number' && Number.isFinite(ad.reachMidpoint)) {
    return ad.reachMidpoint;
  }
  if (typeof ad.views === 'number' && Number.isFinite(ad.views)) {
    return ad.views;
  }
  const min = Number(ad.reachMin ?? ad.audienceMin ?? 0);
  const max = Number(ad.reachMax ?? ad.audienceMax ?? 0);
  if (min > 0 && max >= min) return Math.round((min + max) / 2);
  if (min > 0) return min;
  if (max > 0) return max;
  if (typeof ad.reach === 'string') {
    const nums = ad.reach.replace(/,/g, '').match(/\d+(?:\.\d+)?\s*[kKmM]?/g);
    if (nums && nums.length > 0) {
      const parsed = nums.map((tok) => {
        const clean = tok.trim().toUpperCase();
        const mult = clean.endsWith('M') ? 1e6 : clean.endsWith('K') ? 1e3 : 1;
        return parseFloat(clean) * mult;
      });
      return Math.round(parsed.reduce((a, b) => a + b, 0) / parsed.length);
    }
  }
  return 0;
}

function classifyHookArchetype(text) {
  const source = String(text || '').trim();
  if (!source) return 'Unknown';
  let best = { archetype: 'Pain/Problem', hits: 0 };
  for (const rule of HOOK_RULES) {
    let hits = 0;
    for (const rx of rule.patterns) {
      const matches = source.match(new RegExp(rx.source, 'gi'));
      if (matches) hits += matches.length;
    }
    if (hits > best.hits) {
      best = { archetype: rule.archetype, hits };
    }
  }
  return best.hits > 0 ? best.archetype : 'Direct Pitch';
}

function longevityTier(daysActive) {
  if (daysActive >= 21) return 'EVERGREEN_WINNER';
  if (daysActive >= 7) return 'SCALING_TEST';
  return 'EARLY_TEST';
}

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export function analyzeTikTokAds(input) {
  const ads = Array.isArray(input?.ads) ? input.ads : Array.isArray(input) ? input : [];
  const refNow = parseDateMs(input?.referenceDate) ?? Date.now();
  const query = String(input?.query || 'TikTok Competitor Audit').trim();
  const region = String(input?.region || 'DE').trim().toUpperCase();
  const sourceMode = String(input?.sourceMode || 'offline-sample').trim();

  const normalized = ads.map((ad, idx) => {
    const firstMs = parseDateMs(ad.firstShownDate ?? ad.firstShown ?? ad.startDate);
    const lastMs = parseDateMs(ad.lastShownDate ?? ad.lastShown ?? ad.endDate) ?? refNow;

    let daysActive = 0;
    if (typeof ad.daysActive === 'number' && Number.isFinite(ad.daysActive) && ad.daysActive >= 0) {
      daysActive = Math.round(ad.daysActive);
    } else if (firstMs !== null) {
      daysActive = Math.max(1, Math.round(Math.max(0, lastMs - firstMs) / DAY_MS) + 1);
    } else {
      daysActive = 1;
    }

    const hookText = String(ad.hookText ?? ad.transcript ?? ad.caption ?? ad.text ?? '').trim();
    const archetype = classifyHookArchetype(hookText);
    const reachMid = parseReachMidpoint(ad);
    const reachPerDay = daysActive > 0 ? Math.round(reachMid / daysActive) : 0;
    const tier = longevityTier(daysActive);

    const longevityPts = Math.min(60, Math.round((daysActive / 45) * 60));
    const velocityPts = reachPerDay > 0 ? Math.min(30, Math.round(Math.log10(reachPerDay + 1) * 6)) : 5;
    const hookPts = hookText.length >= 12 ? 10 : 4;
    const winnerScore = Math.min(100, longevityPts + velocityPts + hookPts);

    return {
      rank: 0,
      id: String(ad.id ?? ad.adId ?? 'ad_' + (idx + 1)),
      advertiser: String(ad.advertiser ?? ad.brand ?? 'Unknown Advertiser'),
      hookText,
      hookArchetype: archetype,
      daysActive,
      tier,
      reachMidpoint: reachMid,
      reachPerDay,
      winnerScore,
      format: String(ad.format ?? 'UGC Vertical Video'),
      cta: String(ad.cta ?? 'Shop Now'),
      url: String(ad.url ?? ad.videoUrl ?? ''),
    };
  });

  normalized.sort((a, b) => {
    if (b.daysActive !== a.daysActive) return b.daysActive - a.daysActive;
    if (b.winnerScore !== a.winnerScore) return b.winnerScore - a.winnerScore;
    return b.reachPerDay - a.reachPerDay;
  });

  normalized.forEach((row, i) => {
    row.rank = i + 1;
  });

  const archetypeCounts = {};
  const tierCounts = { EVERGREEN_WINNER: 0, SCALING_TEST: 0, EARLY_TEST: 0 };
  for (const ad of normalized) {
    tierCounts[ad.tier] = (tierCounts[ad.tier] || 0) + 1;
    if (!archetypeCounts[ad.hookArchetype]) {
      archetypeCounts[ad.hookArchetype] = { count: 0, totalDays: 0, evergreenCount: 0 };
    }
    archetypeCounts[ad.hookArchetype].count += 1;
    archetypeCounts[ad.hookArchetype].totalDays += ad.daysActive;
    if (ad.tier === 'EVERGREEN_WINNER') archetypeCounts[ad.hookArchetype].evergreenCount += 1;
  }

  const archetypeRanking = Object.entries(archetypeCounts)
    .map(([archetype, stats]) => ({
      archetype,
      count: stats.count,
      evergreenCount: stats.evergreenCount,
      avgDaysActive: Math.round((stats.totalDays / stats.count) * 10) / 10,
    }))
    .sort((a, b) => b.evergreenCount - a.evergreenCount || b.avgDaysActive - a.avgDaysActive);

  const topAngle = archetypeRanking[0]?.archetype || 'None';
  const topAd = normalized[0] || null;
  const verdict =
    tierCounts.EVERGREEN_WINNER > 0
      ? 'CLEAR_WINNERS_FOUND'
      : tierCounts.SCALING_TEST > 0
        ? 'ACTIVE_TESTING_SIGNAL'
        : normalized.length > 0
          ? 'EARLY_TESTS_ONLY'
          : 'NO_ADS_FOUND';

  return {
    verdict,
    query,
    region,
    sourceMode,
    totalAds: normalized.length,
    tierCounts,
    topAngle,
    longestRunningDays: topAd ? topAd.daysActive : 0,
    topAdvertiser: topAd ? topAd.advertiser : null,
    archetypeRanking,
    ads: normalized,
  };
}

function buildCsv(result) {
  const header = [
    'Rank',
    'ID',
    'Advertiser',
    'Tier',
    'Days_Active',
    'Winner_Score',
    'Hook_Archetype',
    'Reach_Midpoint',
    'Reach_Per_Day',
    'CTA',
    'Hook_Text',
    'URL',
  ];
  const lines = [header.join(',')];
  for (const ad of result.ads) {
    lines.push(
      [
        ad.rank,
        ad.id,
        ad.advertiser,
        ad.tier,
        ad.daysActive,
        ad.winnerScore,
        ad.hookArchetype,
        ad.reachMidpoint,
        ad.reachPerDay,
        ad.cta,
        ad.hookText,
        ad.url,
      ]
        .map(csvEscape)
        .join(','),
    );
  }
  return lines.join('\n') + '\n';
}

function buildBrief(result) {
  const top3 = result.ads.slice(0, 3);
  const rows = top3.map(
    (ad) =>
      '| ' +
      ad.rank +
      ' | ' +
      ad.advertiser +
      ' | ' +
      ad.daysActive +
      'd | `' +
      ad.tier +
      '` | ' +
      ad.hookArchetype +
      ' | ' +
      ad.winnerScore +
      '/100 |',
  );
  const angleLines = result.archetypeRanking.map(
    (a) =>
      '- **' +
      a.archetype +
      '**: ' +
      a.count +
      ' ads (' +
      a.evergreenCount +
      ' evergreen, avg ' +
      a.avgDaysActive +
      ' days)',
  );

  return [
    '# TikTok Ad Library Swipe Brief — ' + result.query + ' (' + result.region + ')',
    '',
    '**Verdict:** `' +
      result.verdict +
      '` | **Top Angle:** ' +
      result.topAngle +
      ' | **Evergreen Winners:** ' +
      result.tierCounts.EVERGREEN_WINNER +
      '/' +
      result.totalAds +
      ' | **Longest Active:** ' +
      result.longestRunningDays +
      ' days',
    '**Data Source:** ' + result.sourceMode,
    '',
    '## Top 3 Longest-Running Ads',
    '',
    '| # | Advertiser | Active | Tier | Hook Archetype | Score |',
    '| :-: | :--- | :-: | :--- | :--- | :-: |',
    ...rows,
    '',
    '## Hook Archetype Breakdown',
    '',
    ...angleLines,
    '',
    '## 3 Counter-Hook Test Angles',
    '',
    '1. **Pattern-Interrupt Contrarian:** Challenge the #1 claim used by ' +
      (result.topAdvertiser || 'the top advertiser') +
      ' inside the first 2 seconds.',
    '2. **Specific Proof Flip:** Lead with a concrete side-by-side number, demo, or timed result.',
    '3. **Risk-Reversal Offer:** Pair the dominant ' +
      result.topAngle +
      ' tension with a clearer guarantee or bundle offer.',
    '',
  ].join('\n');
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) {
    console.error('Usage: node scripts/tiktok-ad-swipe-engine.js --input <ads.json> [--out-dir ./tiktok-ad-spy-output]');
    process.exit(1);
  }
  const input = JSON.parse(fs.readFileSync(path.resolve(args.input), 'utf8'));
  const result = analyzeTikTokAds(input);

  if (args.outDir) {
    const dir = path.resolve(args.outDir);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'winning-tiktok-ads.csv'), buildCsv(result), 'utf8');
    fs.writeFileSync(path.join(dir, 'hook-swipe-brief.md'), buildBrief(result), 'utf8');
    fs.writeFileSync(path.join(dir, 'tiktok-ad-analysis.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
  }
  console.log(JSON.stringify(result, null, 2));
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isDirect) main();
