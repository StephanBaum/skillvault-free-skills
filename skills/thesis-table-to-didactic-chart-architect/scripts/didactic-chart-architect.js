#!/usr/bin/env node
/**
 * didactic-chart-architect.js — Statistical table profiler, didactic chart router,
 * Tufte Lie Factor & accessibility auditor, and journal caption generator.
 * Runs completely offline ($0.00) on Node >= 20.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OKABE_ITO = {
  focusBlue: '#0072B2',
  highlightVermilion: '#D55E00',
  secondaryTeal: '#009E73',
  accentAmber: '#E69F00',
  contextGray: '#94A3B8',
  mutedLine: '#CBD5E1',
  ink: '#0F172A',
};

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (c === ',' && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  out.push(cur.trim());
  return out;
}

export function parseTableInput(input) {
  if (Array.isArray(input.rows) && input.rows.length > 0) {
    const headers = Object.keys(input.rows[0]);
    return { headers, rows: input.rows };
  }
  const text = String(input.tableText || '').trim();
  if (!text) return { headers: [], rows: [] };
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return { headers: [], rows: [] };

  // Detect Markdown pipe table vs CSV
  if (lines[0].includes('|')) {
    const stripPipes = (l) => l.replace(/^\||\|$/g, '').split('|').map((s) => s.trim());
    const headers = stripPipes(lines[0]);
    const bodyLines = lines.slice(1).filter((l) => !/^[\s|:-]+$/.test(l));
    const rows = bodyLines.map((l) => {
      const cells = stripPipes(l);
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = cells[idx] ?? ''; });
      return obj;
    });
    return { headers, rows };
  }

  const headers = parseCsvLine(lines[0]);
  const rows = lines.slice(1).map((l) => {
    const cells = parseCsvLine(l);
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = cells[idx] ?? ''; });
    return obj;
  });
  return { headers, rows };
}

function toNum(v) {
  if (v === null || v === undefined || v === '') return NaN;
  const cleaned = String(v).replace(/[%,$\s]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

function median(sorted) {
  if (sorted.length === 0) return NaN;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function statsFor(vals) {
  const clean = vals.filter(Number.isFinite).sort((a, b) => a - b);
  if (clean.length === 0) return null;
  const n = clean.length;
  const mean = clean.reduce((a, b) => a + b, 0) / n;
  const variance = n > 1 ? clean.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);
  const q1 = median(clean.slice(0, Math.floor(n / 2)));
  const q3 = median(clean.slice(Math.ceil(n / 2)));
  const iqr = Number.isFinite(q1) && Number.isFinite(q3) ? q3 - q1 : 0;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const outliers = clean.filter((x) => iqr > 0 && (x < lowFence || x > highFence));
  return {
    n,
    min: clean[0],
    max: clean[n - 1],
    mean: Number(mean.toFixed(4)),
    median: Number(median(clean).toFixed(4)),
    sd: Number(sd.toFixed(4)),
    iqr: Number(iqr.toFixed(4)),
    outliers,
  };
}

function pearsonR(xs, ys) {
  const pairs = [];
  for (let i = 0; i < Math.min(xs.length, ys.length); i++) {
    if (Number.isFinite(xs[i]) && Number.isFinite(ys[i])) pairs.push([xs[i], ys[i]]);
  }
  if (pairs.length < 3) return null;
  const mx = pairs.reduce((a, p) => a + p[0], 0) / pairs.length;
  const my = pairs.reduce((a, p) => a + p[1], 0) / pairs.length;
  let num = 0, dx2 = 0, dy2 = 0;
  for (const [x, y] of pairs) {
    num += (x - mx) * (y - my);
    dx2 += (x - mx) ** 2;
    dy2 += (y - my) ** 2;
  }
  if (dx2 === 0 || dy2 === 0) return null;
  const r = num / Math.sqrt(dx2 * dy2);
  return { r: Number(r.toFixed(4)), r2: Number((r * r).toFixed(4)), n: pairs.length };
}

function looksTemporal(header, vals) {
  if (/\b(year|month|week|day|date|time|quarter|epoch|step|hour|period|t)\b/i.test(header)) return true;
  const strHit = vals.filter((v) => /^\d{4}(-\d{2})?|^Q[1-4]|^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(String(v))).length;
  return strHit >= Math.ceil(vals.length * 0.7);
}

function profileTable(headers, rows) {
  const columns = headers.map((h) => {
    const rawVals = rows.map((r) => r[h]);
    const nums = rawVals.map(toNum);
    const numericCount = nums.filter(Number.isFinite).length;
    const isCi = /\b(ci|err|sd|se|std|lower|upper|error)\b/i.test(h);
    const temporal = looksTemporal(h, rawVals);
    const type = temporal ? 'temporal' : numericCount >= Math.ceil(rows.length * 0.7) ? (isCi ? 'uncertainty' : 'numeric') : 'categorical';
    return {
      name: h,
      type,
      stats: type === 'numeric' || type === 'uncertainty' ? statsFor(nums) : null,
      uniqueCount: new Set(rawVals.map((v) => String(v))).size,
      rawNums: nums,
    };
  });

  const numCols = columns.filter((c) => c.type === 'numeric');
  const correlations = [];
  for (let i = 0; i < numCols.length; i++) {
    for (let j = i + 1; j < numCols.length; j++) {
      const corr = pearsonR(numCols[i].rawNums, numCols[j].rawNums);
      if (corr) correlations.push({ x: numCols[i].name, y: numCols[j].name, ...corr });
    }
  }

  let pairedDelta = null;
  if (numCols.length === 2) {
    const deltas = rows
      .map((r) => toNum(r[numCols[1].name]) - toNum(r[numCols[0].name]))
      .filter(Number.isFinite);
    if (deltas.length > 0) {
      pairedDelta = {
        from: numCols[0].name,
        to: numCols[1].name,
        meanDelta: Number((deltas.reduce((a, b) => a + b, 0) / deltas.length).toFixed(4)),
        maxDelta: Number(Math.max(...deltas).toFixed(4)),
        minDelta: Number(Math.min(...deltas).toFixed(4)),
      };
    }
  }

  return {
    rowCount: rows.length,
    columnCount: headers.length,
    columns: columns.map(({ rawNums, ...rest }) => { void rawNums; return rest; }),
    numericCount: numCols.length,
    temporalCols: columns.filter((c) => c.type === 'temporal').map((c) => c.name),
    categoricalCols: columns.filter((c) => c.type === 'categorical').map((c) => c.name),
    uncertaintyCols: columns.filter((c) => c.type === 'uncertainty').map((c) => c.name),
    correlations,
    pairedDelta,
  };
}

function selectChart(profile, claim) {
  const c = String(claim || '').toLowerCase();
  const hasSeriesGt5 = profile.numericCount > 5;
  const wantsCorr = /\b(correlat|relationship|predict|driver|associat|linear|regres|vs\.?|effect of .* on)\b/.test(c);
  const wantsBeforeAfter = /\b(before|after|pre|post|baseline|treatment|control|gain|improv|shift|delta|gap)\b/.test(c);
  const wantsBridge = /\b(bridge|waterfall|decompos|contribut|breakdown|drivers of total)\b/.test(c);
  const wantsDiverging = /\b(likert|sentiment|net|diverg|positive.*negative|agree.*disagree)\b/.test(c);

  if (hasSeriesGt5) {
    return {
      primary: 'small_multiples',
      backup: 'annotated_line_ci',
      rationale: profile.numericCount + ' numeric series exceeds the 5-line spaghetti threshold; shared-scale small multiples preserve legibility.',
    };
  }
  if (wantsBridge) {
    return { primary: 'waterfall_bridge', backup: 'sorted_lollipop_benchmark', rationale: 'Decomposition claim reads clearest as an additive waterfall bridge.' };
  }
  if (wantsDiverging) {
    return { primary: 'diverging_bar', backup: 'sorted_lollipop_benchmark', rationale: 'Bipolar scale data belongs on a zero-centered diverging bar chart.' };
  }
  if (profile.temporalCols.length > 0) {
    if (profile.rowCount === 2 && profile.numericCount >= 2) {
      return { primary: 'slopegraph', backup: 'dumbbell_gap', rationale: 'Exactly two timepoints — a slopegraph makes rank changes and steep deltas pop instantly.' };
    }
    return {
      primary: 'annotated_line_ci',
      backup: 'small_multiples',
      rationale: 'Temporal series with continuous trend; pair focus-vs-context line with uncertainty bands and direct end labels.',
    };
  }
  if (wantsBeforeAfter && profile.numericCount >= 2) {
    return {
      primary: 'dumbbell_gap',
      backup: 'slopegraph',
      rationale: 'Paired before/after or control/treatment comparison shows exact gap magnitudes without doubled bar clutter.',
    };
  }
  if (wantsCorr && profile.numericCount >= 2) {
    return {
      primary: 'annotated_scatter_ols',
      backup: 'small_multiples',
      rationale: 'Relationship claim across two continuous variables — scatter plot with OLS line and R²/r proves direction and spread.',
    };
  }
  if (profile.categoricalCols.length > 0 && profile.numericCount >= 1) {
    return {
      primary: 'sorted_lollipop_benchmark',
      backup: 'dumbbell_gap',
      rationale: 'Ranked category comparison against a reference benchmark reads fastest horizontally with zero-baseline honesty.',
    };
  }
  return {
    primary: 'annotated_scatter_ols',
    backup: 'sorted_lollipop_benchmark',
    rationale: 'Continuous numeric table defaults to scatter with OLS fit to expose variance and outliers.',
  };
}

function buildActionTitle(claim, profile, recChart) {
  const trimmed = String(claim || '').trim().replace(/[.]+$/, '');
  if (trimmed.length >= 20 && trimmed.length <= 105) {
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }
  if (profile.pairedDelta) {
    const dir = profile.pairedDelta.meanDelta >= 0 ? 'increases' : 'reduces';
    return 'Intervention ' + dir + ' ' + profile.pairedDelta.to + ' by mean ' + Math.abs(profile.pairedDelta.meanDelta) + ' vs. ' + profile.pairedDelta.from;
  }
  if (profile.correlations.length > 0) {
    const top = profile.correlations.sort((a, b) => Math.abs(b.r) - Math.abs(a.r))[0];
    return top.y + ' correlates with ' + top.x + ' (r = ' + top.r + ', R² = ' + top.r2 + ')';
  }
  return 'Key comparison across ' + profile.rowCount + ' observations (' + recChart.replace(/_/g, ' ') + ')';
}

export function runArchitect(input) {
  const { headers, rows } = parseTableInput(input);
  if (headers.length === 0 || rows.length === 0) {
    return {
      verdict: 'DATA_INPUT_ERROR',
      score: 0,
      lieFactor: null,
      issues: [{ severity: 'FATAL', code: 'EMPTY_TABLE', message: 'Provide valid CSV, Markdown pipe table, or JSON rows.', fix: 'Supply at least 1 header row and 1 data row.' }],
    };
  }

  const profile = profileTable(headers, rows);
  const claim = String(input.thesisClaim || '').trim();
  const journalStyle = String(input.journalStyle || 'APA 7');
  const proposed = input.proposedChart && typeof input.proposedChart === 'object' ? input.proposedChart : {};
  const recommendation = selectChart(profile, claim);

  const issues = [];
  let lieFactor = 1.0;

  // 1. Truncated bar baseline kill-switch (Tufte Lie Factor)
  const propType = String(proposed.type || '').toLowerCase();
  const yMin = Number(proposed.yAxisMin);
  if ((propType.includes('bar') || propType.includes('column')) && Number.isFinite(yMin) && yMin > 0) {
    const firstNum = profile.columns.find((c) => c.type === 'numeric' && c.stats);
    if (firstNum && firstNum.stats.max > yMin) {
      const trueRatio = (firstNum.stats.max - firstNum.stats.min) / Math.max(1e-9, firstNum.stats.max);
      const shownRatio = (firstNum.stats.max - firstNum.stats.min) / Math.max(1e-9, firstNum.stats.max - yMin);
      lieFactor = Number((shownRatio / Math.max(1e-9, trueRatio)).toFixed(2));
    } else {
      lieFactor = 2.0;
    }
    issues.push({
      severity: 'FATAL',
      code: 'TRUNCATED_BAR_ZERO_BASELINE',
      message: 'Bar/column chart starts y-axis at ' + yMin + ' instead of 0, inflating visual bar differences (Lie Factor ' + lieFactor + ').',
      fix: 'Anchor bar baseline at 0, or switch to a dot/dumbbell plot if inspecting a narrow range.',
    });
  }

  // 2. Dual axis deception
  if (proposed.hasDualAxis) {
    issues.push({
      severity: 'FATAL',
      code: 'DUAL_AXIS_DECEPTION',
      message: 'Dual y-axes allow arbitrary scaling that manufactures fake crossings or correlations.',
      fix: 'Split into stacked shared-x small multiples or index both series to baseline = 100.',
    });
  }

  // 3. Pie / 3D pie overload
  if (propType.includes('pie') || propType.includes('donut')) {
    if (/3d/i.test(propType) || profile.rowCount > 4) {
      issues.push({
        severity: 'MAJOR',
        code: 'PIE_OVERLOAD',
        message: 'Pie/donut encoding with ' + profile.rowCount + ' categories (or 3D perspective) impairs angle perception.',
        fix: 'Replace with a horizontal sorted bar/lollipop chart with direct value labels.',
      });
    }
  }

  // 4. Rainbow / non-colorblind palette
  if (/\b(jet|rainbow|hsv|red[-_ ]?green)\b/i.test(String(proposed.palette || ''))) {
    issues.push({
      severity: 'MAJOR',
      code: 'RAINBOW_COLORBLIND_TRAP',
      message: 'Palette "' + proposed.palette + '" introduces false luminance edges and fails deuteranopia checks.',
      fix: 'Use Okabe-Ito focus/context palette (#0072B2 focus, #94A3B8 context, #D55E00 alert).',
    });
  }

  // 5. Spaghetti overload
  if (profile.numericCount > 5) {
    issues.push({
      severity: 'MAJOR',
      code: 'SPAGHETTI_OVERLOAD',
      message: 'Plotting ' + profile.numericCount + ' numeric series on one axis creates visual clutter.',
      fix: 'Use shared-scale small multiples with muted ghost context lines.',
    });
  }

  // 6. Missing uncertainty encoding
  if (profile.uncertaintyCols.length === 0 && proposed.hasErrorBars === false) {
    issues.push({
      severity: 'MINOR',
      code: 'MISSING_UNCERTAINTY_ENCODING',
      message: 'No SD, SE, or 95% CI column detected or plotted for sample estimates.',
      fix: 'Add error bars or shaded CI bands, or state clearly in the caption that values represent exact census totals.',
    });
  }

  // 7. Passive title trap
  const pTitle = String(proposed.title || '').trim();
  if (pTitle && /^(figure|fig\.?|chart|graph|table|plot|overview|results|comparison of|summary of)\b/i.test(pTitle)) {
    issues.push({
      severity: 'MINOR',
      code: 'PASSIVE_TITLE_TRAP',
      message: 'Proposed title "' + pTitle + '" states the topic instead of the thesis finding.',
      fix: 'Replace with an active sentence declaring the takeaway.',
    });
  }

  const fatal = issues.filter((i) => i.severity === 'FATAL').length;
  const major = issues.filter((i) => i.severity === 'MAJOR').length;
  const minor = issues.filter((i) => i.severity === 'MINOR').length;
  const score = Math.max(0, 100 - fatal * 32 - major * 15 - minor * 6);
  const verdict =
    fatal > 0
      ? 'MISLEADING_CHART_BLOCK'
      : major > 0
        ? 'REDESIGN_RECOMMENDED'
        : 'BLUEPRINT_READY';

  const actionTitle = buildActionTitle(claim, profile, recommendation.primary);
  const caption =
    journalStyle === 'IEEE'
      ? 'Fig. 1. ' + actionTitle + '. Data represent n = ' + profile.rowCount + ' observations; focus series highlighted in Okabe-Ito blue (#0072B2) against muted context.'
      : '*Figure 1.* ' + actionTitle + '. *Note.* Values derived from supplied table (n = ' + profile.rowCount + '). Colorblind-safe Okabe-Ito encoding with zero-baseline integrity where applicable.';

  return {
    verdict,
    score,
    lieFactor,
    recommendation,
    actionTitle,
    caption,
    palette: OKABE_ITO,
    profile,
    issues,
  };
}

function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function writeOutputs(result, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const csv = [
    'severity,code,message,fix',
    ...(result.issues || []).map((i) => [i.severity, i.code, i.message, i.fix].map(csvCell).join(',')),
    '',
  ].join('\n');

  const md = [
    '# Didactic Thesis Chart Blueprint',
    '',
    'VERDICT: ' + result.verdict + ' (' + result.score + '/100) | RECOMMENDED: ' + (result.recommendation?.primary || 'N/A') + ' | LIE FACTOR: ' + (result.lieFactor ?? 'N/A'),
    '',
    '## Recommended Encoding',
    '- **Primary Chart:** `' + (result.recommendation?.primary || 'N/A') + '`',
    '- **Backup Chart:** `' + (result.recommendation?.backup || 'N/A') + '`',
    '- **Why:** ' + (result.recommendation?.rationale || ''),
    '- **Action Title:** ' + (result.actionTitle || ''),
    '- **Caption:** ' + (result.caption || ''),
    '',
    '## Honesty & Accessibility Audit',
    '',
    ...((result.issues || []).length === 0
      ? ['- Passed all zero-baseline, axis, palette, and clutter checks.']
      : result.issues.map((i) => '- **[' + i.severity + '] ' + i.code + '**: ' + i.message + ' *Fix:* ' + i.fix)),
    '',
  ].join('\n');

  fs.writeFileSync(path.join(outDir, 'chart-blueprint.md'), md, 'utf8');
  fs.writeFileSync(path.join(outDir, 'honesty-audit.csv'), csv, 'utf8');
  fs.writeFileSync(path.join(outDir, 'table-profile.json'), JSON.stringify(result.profile || {}, null, 2), 'utf8');
  fs.writeFileSync(path.join(outDir, 'figure-spec.json'), JSON.stringify(result, null, 2), 'utf8');
}

function main() {
  const args = process.argv.slice(2);
  let inputPath = '';
  let outDir = '';
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--input') inputPath = args[++i];
    else if (args[i] === '--out-dir') outDir = args[++i];
  }
  if (!inputPath) {
    console.error('Usage: node scripts/didactic-chart-architect.js --input <file.json> [--out-dir <dir>]');
    process.exit(1);
  }
  const input = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const result = runArchitect(input);
  if (outDir) writeOutputs(result, outDir);
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
