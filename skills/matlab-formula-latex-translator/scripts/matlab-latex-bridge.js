#!/usr/bin/env node
/**
 * matlab-latex-bridge.js — Bidirectional MATLAB/Octave <-> LaTeX equation translator
 * with automatic symbol extraction and thesis Nomenclature / List of Symbols builder.
 * Runs completely offline ($0.00) on Node >= 20.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const GREEK_LOWER = new Set([
  'alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta',
  'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'pi', 'rho', 'sigma',
  'tau', 'upsilon', 'phi', 'chi', 'psi', 'omega',
]);
const GREEK_UPPER = new Set([
  'Gamma', 'Delta', 'Theta', 'Lambda', 'Xi', 'Pi', 'Sigma', 'Upsilon', 'Phi', 'Psi', 'Omega',
]);
const ALL_GREEK = new Set([...GREEK_LOWER, ...GREEK_UPPER]);

const BUILTINS = new Set([
  'sin', 'cos', 'tan', 'sind', 'cosd', 'tand', 'asin', 'acos', 'atan', 'atan2',
  'asind', 'acosd', 'atand', 'sinh', 'cosh', 'tanh', 'exp', 'log', 'log10', 'log2',
  'sqrt', 'abs', 'sign', 'floor', 'ceil', 'round', 'mod', 'rem', 'min', 'max',
  'sum', 'mean', 'std', 'var', 'norm', 'det', 'inv', 'zeros', 'ones', 'linspace',
  'real', 'imag', 'conj', 'angle', 'erf', 'erfc', 'gamma', 'ln', 'frac', 'mathrm',
  'left', 'right', 'cdot', 'times', 'mathrm', 'text', 'mathbf', 'hat', 'bar', 'vec',
  'inf', 'Inf', 'nan', 'NaN', 'eps', 'true', 'false', 'end', 'function',
]);

const GREEK_MAP_REVERSE = Object.fromEntries(
  [...ALL_GREEK].map((g) => ['\\' + g, g]),
);

function findMatchingDelim(str, openIdx, openCh, closeCh) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === openCh) depth++;
    else if (str[i] === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function replaceFuncCall(expr, fnName, transformer) {
  let out = '';
  let i = 0;
  const rx = new RegExp('\\b' + fnName + '\\s*\\(', 'g');
  let m;
  while ((m = rx.exec(expr)) !== null) {
    if (m.index > 0 && expr[m.index - 1] === '\\') continue;
    const openIdx = expr.indexOf('(', m.index);
    const closeIdx = findMatchingDelim(expr, openIdx, '(', ')');
    if (closeIdx === -1) break;
    out += expr.slice(i, m.index);
    const inner = expr.slice(openIdx + 1, closeIdx);
    out += transformer(inner);
    i = closeIdx + 1;
    rx.lastIndex = i;
  }
  out += expr.slice(i);
  return out;
}

function splitTopLevelAddSub(expr) {
  const parts = [];
  let depthParen = 0;
  let depthBrace = 0;
  let start = 0;
  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (c === '(') depthParen++;
    else if (c === ')') depthParen--;
    else if (c === '{') depthBrace++;
    else if (c === '}') depthBrace--;
    else if ((c === '+' || c === '-') && depthParen === 0 && depthBrace === 0 && i > start) {
      const prev = expr[i - 1];
      if (!/[eE*^/\\(,]/.test(prev) && expr.slice(start, i).trim().length > 0) {
        parts.push({ term: expr.slice(start, i).trim(), op: c });
        start = i + 1;
      }
    }
  }
  parts.push({ term: expr.slice(start).trim(), op: null });
  return parts;
}

function splitTopLevelDiv(term) {
  // Split at top-level '/' only when it is unambiguous single numerator/denominator chain
  let depthParen = 0;
  let depthBrace = 0;
  const idxs = [];
  for (let i = 0; i < term.length; i++) {
    const c = term[i];
    if (c === '(') depthParen++;
    else if (c === ')') depthParen--;
    else if (c === '{') depthBrace++;
    else if (c === '}') depthBrace--;
    else if (c === '/' && depthParen === 0 && depthBrace === 0) {
      idxs.push(i);
    }
  }
  return idxs;
}

function stripOuterParens(s) {
  const t = s.trim();
  if (!t.startsWith('(') || !t.endsWith(')')) return t;
  const close = findMatchingDelim(t, 0, '(', ')');
  if (close === t.length - 1) return t.slice(1, -1).trim();
  return t;
}

function formatSymbolLatex(ident) {
  if (ALL_GREEK.has(ident)) return '\\' + ident;
  const m = ident.match(/^([A-Za-z]+)_([A-Za-z0-9_]+)$/);
  if (m) {
    const base = ALL_GREEK.has(m[1]) ? '\\' + m[1] : m[1];
    const sub = ALL_GREEK.has(m[2]) ? '\\' + m[2] : '\\mathrm{' + m[2].replace(/_/g, ',') + '}';
    return base + '_{' + sub + '}';
  }
  return ident;
}

function formatMatlabAtomToLatex(atom) {
  let s = atom.trim();
  // Strip outer parens for numerator/denominator recursively after handling functions
  // Replace powers with balanced braces
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '^') {
      if (s[i + 1] === '(') {
        const close = findMatchingDelim(s, i + 1, '(', ')');
        if (close !== -1) {
          const inner = convertMatlabExprToLatex(s.slice(i + 2, close));
          out += '^{' + inner + '}';
          i = close;
          continue;
        }
      }
      const m = s.slice(i + 1).match(/^([+-]?[A-Za-z0-9_.]+)/);
      if (m) {
        out += '^{' + formatIdentTokens(m[1]) + '}';
        i += m[1].length;
        continue;
      }
    }
    out += s[i];
  }
  return out;
}

function formatIdentTokens(str) {
  return str.replace(/\b([A-Za-z][A-Za-z0-9_]*)\b/g, (tok) => {
    if (BUILTINS.has(tok)) return tok;
    return formatSymbolLatex(tok);
  });
}

function convertMatlabExprToLatex(rawExpr, notes = []) {
  let s = rawExpr.trim().replace(/;+$/, '');
  // Normalize elementwise operators first
  s = s.replace(/\.\*/g, '*').replace(/\.\//g, '/').replace(/\.\^/g, '^');

  // Detect degree-mode trig before converting
  for (const trig of ['sind', 'cosd', 'tand', 'asind', 'acosd', 'atand']) {
    if (new RegExp('\\b' + trig + '\\s*\\(').test(s)) {
      notes.push('Degree-mode function ' + trig + '() converted to standard LaTeX trig; confirm angle unit is deg in Nomenclature.');
    }
  }

  // Handle nested parenthesized subexpressions inside fractions via top-level add/sub split
  const parts = splitTopLevelAddSub(s);
  if (parts.length > 1) {
    let result = '';
    for (let k = 0; k < parts.length; k++) {
      result += convertMatlabExprToLatex(parts[k].term, notes);
      if (parts[k].op) result += ' ' + parts[k].op + ' ';
    }
    return result;
  }

  // Handle balanced division at top level when numerator / denominator are clear
  const divIdxs = splitTopLevelDiv(s);
  if (divIdxs.length === 1) {
    const idx = divIdxs[0];
    const num = stripOuterParens(s.slice(0, idx));
    const den = stripOuterParens(s.slice(idx + 1));
    return '\\frac{' + convertMatlabExprToLatex(num, notes) + '}{' + convertMatlabExprToLatex(den, notes) + '}';
  }

  // Handle parenthesized multi-term groups recursively BEFORE identifier mapping
  let grpOut = '';
  let idx = 0;
  while (idx < s.length) {
    if (s[idx] === '(') {
      // Check if preceded by function name
      const prev = s.slice(0, idx).match(/([A-Za-z0-9_]+)\s*$/);
      const close = findMatchingDelim(s, idx, '(', ')');
      if (close !== -1) {
        const inner = s.slice(idx + 1, close);
        const convertedInner = convertMatlabExprToLatex(inner, notes);
        if (prev && (BUILTINS.has(prev[1]) || ALL_GREEK.has(prev[1]))) {
          grpOut += '(' + convertedInner + ')';
        } else {
          grpOut += '\\left(' + convertedInner + '\\right)';
        }
        idx = close + 1;
        continue;
      }
    }
    grpOut += s[idx];
    idx++;
  }
  s = grpOut;

  // Function mappings
  s = replaceFuncCall(s, 'sqrt', (inner) => '\\sqrt{' + inner + '}');
  s = replaceFuncCall(s, 'abs', (inner) => '\\left|' + inner + '\\right|');
  s = replaceFuncCall(s, 'exp', (inner) => '\\exp\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'log10', (inner) => '\\log_{10}\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'log2', (inner) => '\\log_{2}\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'log', (inner) => '\\ln\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'sind', (inner) => '\\sin\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'cosd', (inner) => '\\cos\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'tand', (inner) => '\\tan\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'sin', (inner) => '\\sin\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'cos', (inner) => '\\cos\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'tan', (inner) => '\\tan\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'sinh', (inner) => '\\sinh\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'cosh', (inner) => '\\cosh\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'tanh', (inner) => '\\tanh\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'asin', (inner) => '\\arcsin\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'acos', (inner) => '\\arccos\\left(' + inner + '\\right)');
  s = replaceFuncCall(s, 'atan', (inner) => '\\arctan\\left(' + inner + '\\right)');
  // Clean doubled \left(\left( from inner conversions
  s = s.replace(/\\left\(\\left\(/g, '\\left(').replace(/\\right\)\\right\)/g, '\\right)');

  // Powers
  s = formatMatlabAtomToLatex(s);

  // Convert standalone identifiers (skip LaTeX commands starting with )
  s = s.replace(/(\\[A-Za-z]+)|\b([A-Za-z][A-Za-z0-9_]*)\b/g, (match, cmd, ident) => {
    if (cmd) return cmd;
    if (BUILTINS.has(ident)) return ident;
    return formatSymbolLatex(ident);
  });

  // Multiplication sign
  s = s.replace(/\s*\*\s*/g, ' \\cdot ');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function replaceLatexCommandWithArg(expr, cmd, transformer) {
  let result = '';
  let i = 0;
  const token = '\\' + cmd;
  while (i < expr.length) {
    const idx = expr.indexOf(token, i);
    if (idx === -1) {
      result += expr.slice(i);
      break;
    }
    const nextChar = expr[idx + token.length];
    if (nextChar && /[A-Za-z]/.test(nextChar)) {
      result += expr.slice(i, idx + token.length);
      i = idx + token.length;
      continue;
    }
    let pos = idx + token.length;
    while (pos < expr.length && expr[pos] === ' ') pos++;
    if (expr[pos] !== '{') {
      result += expr.slice(i, idx + token.length);
      i = idx + token.length;
      continue;
    }
    const close1 = findMatchingDelim(expr, pos, '{', '}');
    if (close1 === -1) {
      result += expr.slice(i);
      break;
    }
    const arg1 = expr.slice(pos + 1, close1);
    const out = transformer(arg1, expr, close1 + 1);
    result += expr.slice(i, idx) + out.text;
    i = out.nextIdx;
  }
  return result;
}

function convertLatexExprToMatlab(rawExpr, knownSymbols = [], notes = []) {
  let s = rawExpr.trim();
  s = s.replace(/^\$+|\$+$/g, '').trim();
  s = s.replace(/\\left/g, '').replace(/\\right/g, '');
  s = s.replace(/\\(?:mathrm|text|mathbf)\{([^}]+)\}/g, '$1');

  // Recursively replace rac{a}{b}
  let prev = '';
  while (prev !== s) {
    prev = s;
    s = replaceLatexCommandWithArg(s, 'frac', (num, full, nextPos) => {
      let p = nextPos;
      while (p < full.length && full[p] === ' ') p++;
      if (full[p] !== '{') return { text: '(' + num + ')', nextIdx: nextPos };
      const close2 = findMatchingDelim(full, p, '{', '}');
      if (close2 === -1) return { text: '(' + num + ')', nextIdx: nextPos };
      const den = full.slice(p + 1, close2);
      const mNum = convertLatexExprToMatlab(num, knownSymbols, notes);
      const mDen = convertLatexExprToMatlab(den, knownSymbols, notes);
      return { text: '((' + mNum + ') ./ (' + mDen + '))', nextIdx: close2 + 1 };
    });
  }

  // Replace sqrt{x}
  prev = '';
  while (prev !== s) {
    prev = s;
    s = replaceLatexCommandWithArg(s, 'sqrt', (arg, _f, nextPos) => {
      return { text: 'sqrt(' + convertLatexExprToMatlab(arg, knownSymbols, notes) + ')', nextIdx: nextPos };
    });
  }

  // Functions & operators
  s = s.replace(/\\log_\{?10\}?/g, 'log10');
  s = s.replace(/\\log_\{?2\}?/g, 'log2');
  s = s.replace(/\\ln\b/g, 'log');
  s = s.replace(/\\exp\b/g, 'exp');
  s = s.replace(/\\sin\b/g, 'sin');
  s = s.replace(/\\cos\b/g, 'cos');
  s = s.replace(/\\tan\b/g, 'tan');
  s = s.replace(/\\sinh\b/g, 'sinh');
  s = s.replace(/\\cosh\b/g, 'cosh');
  s = s.replace(/\\tanh\b/g, 'tanh');
  s = s.replace(/\\arcsin\b/g, 'asin');
  s = s.replace(/\\arccos\b/g, 'acos');
  s = s.replace(/\\arctan\b/g, 'atan');
  s = s.replace(/\\(?:cdot|times)/g, ' .* ');

  // Subscripts: v_{max} -> v_max
  s = s.replace(/([A-Za-z0-9]+)_\{([^}]+)\}/g, (_, base, sub) => base + '_' + sub.replace(/\s*,\s*/g, '_'));

  // Powers: x^{2} -> x.^2, x^2 -> x.^2
  s = s.replace(/\^\{([^}]+)\}/g, (_, exp) => '.^(' + convertLatexExprToMatlab(exp, knownSymbols, notes) + ')');
  s = s.replace(/(?<!\.)\^([A-Za-z0-9_]+)/g, '.^$1');

  // Greek macros: alpha -> alpha
  for (const [macro, plain] of Object.entries(GREEK_MAP_REVERSE)) {
    const rx = new RegExp(macro + '\\b', 'g');
    s = s.replace(rx, plain);
  }

  // Remove remaining simple braces around single expressions
  s = s.replace(/\{([^{}]+)\}/g, '($1)');

  // Implicit multiplication handling:
  // 1) number followed by identifier/paren: 2 pi -> 2 .* pi, 4ac -> handled carefully
  s = s.replace(/(\d)\s+([A-Za-z(])/g, '$1 .* $2');
  s = s.replace(/(\d)([A-Za-z])/g, '$1 .* $2');
  // 2) closing paren followed by ident/number/paren
  s = s.replace(/\)\s*([A-Za-z0-9(])/g, ') .* $1');
  // 3) space-separated tokens that are NOT operators/functions: e.g. "pi f t" or "m g h" or "b^2 - 4 a c"
  const tokens = s.split(/\s+/).filter(Boolean);
  const rebuilt = [];
  const isIdentOrNum = (tok) => /^[A-Za-z0-9_.()]+$/.test(tok) && !['.*', './', '.^', '+', '-', '*', '/', '='].includes(tok);
  for (let i = 0; i < tokens.length; i++) {
    const cur = tokens[i];
    if (i > 0) {
      const prv = tokens[i - 1];
      const prvClean = prv.replace(/^\(+|\)+$/g, '');
      const curClean = cur.replace(/^\(+|\)+$/g, '');
      const prvIsFn = BUILTINS.has(prvClean);
      const prvEndsValue = isIdentOrNum(prv) && !prvIsFn && !prv.endsWith('(') && !prv.endsWith('+') && !prv.endsWith('-');
      const curStartsValue = (isIdentOrNum(cur) || cur.startsWith('(')) && !cur.startsWith('+') && !cur.startsWith('-');
      if (prvEndsValue && curStartsValue && !cur.startsWith('.') && !prv.endsWith('.') && curClean.length > 0) {
        rebuilt.push('.*');
        notes.push('Inserted implicit multiplication between "' + prv + '" and "' + cur + '".');
      }
    }
    rebuilt.push(cur);
  }
  s = rebuilt.join(' ');
  // Normalize whitespace & clean redundant .* around operators
  s = s.replace(/\.\*\s+\.\*/g, '.*');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function extractSymbols(text) {
  const cleaned = text
    .replace(/\\(?:frac|sqrt|left|right|mathrm|text|mathbf|cdot|times|begin|end|label|ln|log|exp|sin|cos|tan|sinh|cosh|tanh|arcsin|arccos|arctan)\b/g, ' ')
    .replace(/\\([A-Za-z]+)/g, ' $1 ')
    .replace(/\{([^{}]+)\}/g, ' $1 ');
  // Reconstruct v_{max} style subscripts first from raw text
  const rawNormalized = text
    .replace(/\\(?:mathrm|text|mathbf)\{([^}]+)\}/g, '$1')
    .replace(/\\([A-Za-z]+)/g, '$1')
    .replace(/([A-Za-z]+)_\{([^}]+)\}/g, '$1_$2');
  const seen = new Set();
  const matches = rawNormalized.match(/\b[A-Za-z][A-Za-z0-9_]*\b/g) || [];
  const symbols = [];
  for (const m of matches) {
    if (BUILTINS.has(m)) continue;
    if (/^(eq|equation|frac|sqrt|left|right|cdot|times|mathrm|text|mathbf|pi|e)$/.test(m)) continue;
    // Skip bare subscript fragments if full name already captured
    if (seen.has(m)) continue;
    seen.add(m);
    symbols.push(m);
  }
  void cleaned;
  return symbols;
}

function slugifyLabel(label, fallbackIdx) {
  const clean = String(label || 'eq_' + (fallbackIdx + 1))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return clean || 'eq_' + (fallbackIdx + 1);
}

export function runBridge(input) {
  const equations = Array.isArray(input.equations) ? input.equations : [];
  const symbolTable = input.symbolTable && typeof input.symbolTable === 'object' ? input.symbolTable : {};
  const knownSymbols = Object.keys(symbolTable);
  const directionDefault = input.direction || 'matlab_to_latex';

  const converted = [];
  const allSymbols = new Set();
  const allNotes = [];
  let syntaxWarnings = 0;

  for (let i = 0; i < equations.length; i++) {
    const item = equations[i];
    const dir = item.direction || directionDefault;
    const label = slugifyLabel(item.label || item.name, i);
    const notes = [];
    let matlabCode = '';
    let latexExpr = '';
    let lhs = '';
    let rhs = '';

    const source = dir === 'latex_to_matlab' ? String(item.latex || item.expression || '') : String(item.matlab || item.expression || '');
    if (!source.trim()) {
      syntaxWarnings++;
      notes.push('Empty equation input skipped.');
      converted.push({ index: i + 1, label, direction: dir, matlab: '', latex: '', latexBlock: '', notes });
      continue;
    }

    const eqSplitIdx = source.indexOf('=');
    if (eqSplitIdx !== -1 && source[eqSplitIdx + 1] !== '=') {
      lhs = source.slice(0, eqSplitIdx).trim();
      rhs = source.slice(eqSplitIdx + 1).trim();
    } else {
      rhs = source.trim();
    }

    // Balanced delimiter sanity check
    const opens = (source.match(/\(/g) || []).length;
    const closes = (source.match(/\)/g) || []).length;
    const bOpens = (source.match(/\{/g) || []).length;
    const bCloses = (source.match(/\}/g) || []).length;
    if (opens !== closes || bOpens !== bCloses) {
      syntaxWarnings++;
      notes.push('Unbalanced parentheses or braces detected in source equation.');
    }

    if (dir === 'latex_to_matlab') {
      const mLhs = lhs ? convertLatexExprToMatlab(lhs, knownSymbols, notes) : '';
      const mRhs = convertLatexExprToMatlab(rhs, knownSymbols, notes);
      matlabCode = mLhs ? mLhs + ' = ' + mRhs + ';' : mRhs + ';';
      latexExpr = lhs ? lhs + ' = ' + rhs : rhs;
      for (const sym of extractSymbols(source)) allSymbols.add(sym);
    } else {
      const lLhs = lhs ? convertMatlabExprToLatex(lhs, notes) : '';
      const lRhs = convertMatlabExprToLatex(rhs, notes);
      latexExpr = lLhs ? lLhs + ' = ' + lRhs : lRhs;
      matlabCode = source.trim().endsWith(';') ? source.trim() : source.trim() + ';';
      for (const sym of extractSymbols(source)) allSymbols.add(sym);
    }

    const latexBlock = [
      '\\begin{equation}',
      '  ' + latexExpr,
      '  \\label{eq:' + label + '}',
      '\\end{equation}',
    ].join('\n');

    allNotes.push(...notes.map((n) => '[' + label + '] ' + n));
    converted.push({
      index: i + 1,
      label,
      direction: dir,
      matlab: matlabCode,
      latex: latexExpr,
      latexBlock,
      notes,
    });
  }

  const nomenclature = [...allSymbols].sort().map((sym) => {
    const meta = symbolTable[sym] || {};
    const unit = meta.unit ? String(meta.unit) : '[NEEDS_UNIT]';
    const description = meta.description ? String(meta.description) : '[NEEDS_DESC]';
    return {
      symbol: sym,
      latexSymbol: formatSymbolLatex(sym),
      unit,
      description,
      missingUnit: unit === '[NEEDS_UNIT]',
      missingDescription: description === '[NEEDS_DESC]',
    };
  });

  const missingUnits = nomenclature.filter((n) => n.missingUnit).length;
  const verdict =
    syntaxWarnings > 0
      ? 'SYNTAX_WARNING'
      : missingUnits > 0
        ? 'NEEDS_NOMENCLATURE_UNITS'
        : 'TRANSLATION_READY';

  return {
    verdict,
    summary: {
      equationsConverted: converted.length,
      symbolsExtracted: nomenclature.length,
      missingUnits,
      syntaxWarnings,
    },
    equations: converted,
    nomenclature,
    notes: [...new Set(allNotes)],
  };
}

function writeOutputs(result, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const eqTex = [
    '% Generated by matlab-latex-bridge.js (zero API fees)',
    ...result.equations.map((e) => e.latexBlock),
    '',
  ].join('\n\n');

  const matlabFile = [
    '% Generated vectorized MATLAB / GNU Octave model',
    '% Review [NEEDS_UNIT] entries before running simulations.',
    '',
    ...result.equations.map((e) => '% eq:' + e.label + '\n' + e.matlab),
    '',
  ].join('\n');

  const nomRows = result.nomenclature.map(
    (n) => '$' + n.latexSymbol + '$ & ' + n.description + ' & ' + n.unit + ' \\\\',
  );
  const nomTex = [
    '% Requires \\usepackage{longtable,booktabs}',
    '\\begin{longtable}{lll}',
    '\\toprule',
    'Symbol & Description & Unit \\\\',
    '\\midrule',
    '\\endhead',
    ...nomRows,
    '\\bottomrule',
    '\\end{longtable}',
    '',
  ].join('\n');

  const brief = [
    '# MATLAB <-> LaTeX Translation Brief',
    '',
    'VERDICT: ' + result.verdict + ' | EQUATIONS: ' + result.summary.equationsConverted + ' | SYMBOLS: ' + result.summary.symbolsExtracted + ' | MISSING UNITS: ' + result.summary.missingUnits,
    '',
    '## Converted Equations',
    '',
    ...result.equations.flatMap((e) => [
      '### ' + e.index + '. `eq:' + e.label + '` (' + e.direction + ')',
      '- **MATLAB:** `' + e.matlab + '`',
      '- **LaTeX:** `' + e.latex + '`',
      '',
    ]),
    '## Nomenclature (List of Symbols)',
    '',
    '| Symbol | LaTeX | Description | Unit |',
    '| :--- | :--- | :--- | :--- |',
    ...result.nomenclature.map(
      (n) => '| `' + n.symbol + '` | $' + n.latexSymbol + '$ | ' + n.description + ' | ' + n.unit + ' |',
    ),
    '',
    ...(result.notes.length > 0 ? ['## Conversion Notes', '', ...result.notes.map((n) => '- ' + n), ''] : []),
  ].join('\n');

  fs.writeFileSync(path.join(outDir, 'equations.tex'), eqTex, 'utf8');
  fs.writeFileSync(path.join(outDir, 'vectorized_model.m'), matlabFile, 'utf8');
  fs.writeFileSync(path.join(outDir, 'nomenclature-table.tex'), nomTex, 'utf8');
  fs.writeFileSync(path.join(outDir, 'translation-brief.md'), brief, 'utf8');
  fs.writeFileSync(path.join(outDir, 'bridge-report.json'), JSON.stringify(result, null, 2), 'utf8');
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
    console.error('Usage: node scripts/matlab-latex-bridge.js --input <file.json> [--out-dir <dir>]');
    process.exit(1);
  }
  const input = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const result = runBridge(input);
  if (outDir) writeOutputs(result, outDir);
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
