#!/usr/bin/env node
/**
 * blood-idiom-auditor.js — Comment- & string-aware Blood v0.0.25 syntax/idiom auditor,
 * Rust-to-Blood trap detector, compiler diagnostic decoder, and optional local blood
 * CLI runner. Runs completely offline ($0.00) on Node >= 20.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIAGNOSTIC_CATALOG = {
  untyped_literal: {
    cause: 'Integer or container literal lacks an inferable type.',
    fix: 'Annotate the binding or add a suffix: let x: u64 = 5 or 5u64.',
  },
  unbound_name: {
    cause: 'Identifier not in scope (Blood has no import statements).',
    fix: 'Check spelling, use dot paths (std.num.parse_u64), or use leading-dot .Some(x)/.None.',
  },
  dot_call: {
    cause: 'Method or variant lookup failed on the receiver type.',
    fix: 'Use .Some(x)/.None for enum values and call .len() with parentheses.',
  },
  syntax_error: {
    cause: 'Parser rejected tokens (often /* */, region/recur keywords, or unparenthesized header blocks).',
    fix: 'Use // or /// comments only; escape keywords as r#region; wrap block values in parens inside if/while/for/match headers.',
  },
  loop_arity_mismatch: {
    cause: 'continue(...) did not pass every state variable declared on loop (...).',
    fix: 'Pass all loop state arguments in order to continue(a, b, ...).',
  },
  infinite_loop_without_type: {
    cause: 'loop { ... } never exits via break or return.',
    fix: 'Add a break/return path or write while true { ... }.',
  },
  moved_read_param: {
    cause: 'Code moved out of a default read-borrow parameter.',
    fix: 'Declare the parameter as move x: T (and pass move x at the call site), or .clone() it.',
  },
  live_view: {
    cause: 'Write or move conflicts with an active borrowed view of the same place.',
    fix: 'Finish using the view before mutating, take mut, or bind .clone().',
  },
  view_escapes: {
    cause: 'Borrowed view outlives its owning lender or cannot be returned/stored.',
    fix: 'Return an owned value via .to_owned()/.clone(), or declare -> view T with from { ... }.',
  },
  call_aliases: {
    cause: 'Two arguments in the same call alias conflicting mutable/borrowed places.',
    fix: 'Compute the conflicting argument into a local variable before the call.',
  },
  aliased_call_arguments: {
    cause: 'Call arguments alias one another under Blood ownership rules.',
    fix: 'Bind the read argument to a local first or clone before calling.',
  },
  mut_place_empty: {
    cause: 'A mut place was moved out of and left uninitialized between statements or at exit.',
    fix: 'Refill the place via assignment, std.mem.take, or std.mem.replace before exiting.',
  },
  linear_not_consumed: {
    cause: 'A linear value (Fd, Task, Shared, KvDb) left scope without being consumed once.',
    fix: 'Consume it explicitly (close_quiet, release, join) and handle cleanup errors locally before returning a linear value.',
  },
  region_escape_return: {
    cause: 'Slice or view allocated inside provide { std.mem.Arena } escaped the block.',
    fix: 'Copy data to an owned value (.to_owned() / .to_vec()) before leaving the Arena block.',
  },
  service_wiring: {
    cause: 'Function uses a host service it did not declare in needs, or calls provide outside root.',
    fix: 'Add needs { Service } to the signature and provide layers at main() or test roots.',
  },
  missing_provider: {
    cause: 'A layer requires a service that is missing from the enclosing provide block.',
    fix: 'Add the required layer to the same provide { ... } block or bubble needs one level up.',
  },
  effect_kind_mismatch: {
    cause: 'needs { ... } contains a layer, value, or function instead of a service/bundle.',
    fix: 'Name the service (e.g. std.sys.Fs), never a concrete layer (e.g. std.sys.MemFs).',
  },
  unhandled_failure: {
    cause: 'Body can fail with an error type not declared in fails { ... } or caught locally.',
    fix: 'Catch the variant with try { ... } catch { ... }, default with ??, or add the error to fails { ... }.',
  },
  jump_out_of_defer: {
    cause: 'defer action tried to jump out early (including via ?).',
    fix: 'Handle errors locally inside defer or let the action fall through.',
  },
  invalid_pattern_guard: {
    cause: 'match or catch guard mutated, moved, deferred, failed, or called a needs service.',
    fix: 'Keep guards pure and read-only; move side effects into the arm body.',
  },
  invalid_copy: {
    cause: '@derive(Copy) applied to a type containing a non-Copy field like str, buf<T>, or Vec<T>.',
    fix: 'Drop Copy from @derive(...) or replace the owning field with a Copy type.',
  },
  orphan_impl: {
    cause: 'impl defines neither the trait nor an uncovered local head type in this package.',
    fix: 'Move the impl to the trait or type package, or wrap the foreign type in a local struct.',
  },
  blanket_impl: {
    cause: 'Unconditional blanket impl<T> Trait for T overlaps all other impls.',
    fix: 'Write a helper fn Trait.helper<T: Bound>(x: T) or a default trait method.',
  },
  dbg_in_external: {
    cause: 'dbg() or std.dbg() called inside an external dependency package.',
    fix: 'Remove dbg() and accept needs { std.Log } instead.',
  },
  undeclared_dep: {
    cause: 'Source references a package not listed in package.blood deps (or test_deps).',
    fix: 'Add Dep { name: "...", source: .Blood } to deps or test_deps in package.blood.',
  },
  totality_violation: {
    cause: 'Concrete trait method (e.g. Ord) could not be proved terminating and effect-free.',
    fix: 'Remove side effects and unbounded recursion from the concrete comparison method.',
  },
  utf8_boundary: {
    cause: 'Runtime trap: str slice s[a..b] cut through a multi-byte UTF-8 character.',
    fix: 'Validate with .is_char_boundary(i) or snap using .floor_char_boundary(i) / .chars().',
  },
  integer_overflow: {
    cause: 'Runtime trap: checked +, -, *, or unary - overflowed.',
    fix: 'Widen types, check bounds, or opt in explicitly with @overflow(wrap) only for wrapping math.',
  },
  bounds_check: {
    cause: 'Runtime trap: index [i] or std.buf.get exceeded container length.',
    fix: 'Check i < v.len() or use v.get_view(i) with explicit failure handling.',
  },
  heap_budget_exceeded: {
    cause: 'Runtime trap: function exceeded its @budget(max_heap_allocs: ...) cap.',
    fix: 'Reuse Vec/Bytes buffers with .clear(), reserve capacity, or move @budget to a test wrapper.',
  },
  no_project: {
    cause: 'Command executed outside a package.blood or workspace.blood directory.',
    fix: 'Run blood check/test/build inside the package/workspace root containing package.blood.',
  },
};

const REWRITE_PASS_MAP = {
  'namespace-semicolon': 'namespace-semicolon',
  'attribute-syntax': 'attribute-syntax',
  'explicit-visibility': 'explicit-visibility',
  'bare-match-variant': 'bare-match-variant',
  'leading-dot': 'leading-dot',
  'callable-type': 'callable-type',
};

function findLine(text, index) {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i++) {
    if (text[i] === '\n') line++;
  }
  return line;
}

function blankPreserveNewlines(slice) {
  return slice.replace(/[^\n]/g, ' ');
}

/**
 * Strip Blood line comments (//, ///) and strings (r#"..."#, """...""", b"...", c"...", "...", '.')
 * while preserving exact line numbers and character offsets.
 * Also reports forbidden C block comments (slash-star ... star-slash) and dotted interpolation ("$a.b").
 */
export function lexBloodSource(src) {
  const input = String(src || '');
  let clean = '';
  const blockComments = [];
  const dottedInterpolations = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    const next = input[i + 1];

    // Line comment (// or ///)
    if (ch === '/' && next === '/') {
      const start = i;
      while (i < input.length && input[i] !== '\n') i++;
      clean += blankPreserveNewlines(input.slice(start, i));
      continue;
    }

    // Forbidden C block comment (/* ... */)
    if (ch === '/' && next === '*') {
      const start = i;
      const line = findLine(input, start);
      i += 2;
      while (i < input.length && !(input[i] === '*' && input[i + 1] === '/')) {
        i++;
      }
      if (i < input.length) i += 2;
      blockComments.push({ line, snippet: input.slice(start, Math.min(i, start + 60)) });
      clean += blankPreserveNewlines(input.slice(start, i));
      continue;
    }

    // Raw string: r#"..."#, r##"..."##, or r"..."
    if (ch === 'r' && (next === '"' || next === '#')) {
      let hashes = 0;
      let j = i + 1;
      while (j < input.length && input[j] === '#') {
        hashes++;
        j++;
      }
      if (input[j] === '"') {
        const start = i;
        const closer = '"' + '#'.repeat(hashes);
        const endIdx = input.indexOf(closer, j + 1);
        i = endIdx === -1 ? input.length : endIdx + closer.length;
        clean += blankPreserveNewlines(input.slice(start, i));
        continue;
      }
    }

    // Byte or C string literal: b"..." or c"..."
    if ((ch === 'b' || ch === 'c') && next === '"') {
      const prev = i > 0 ? input[i - 1] : ' ';
      if (!/[A-Za-z0-9_]/.test(prev)) {
        const start = i;
        i += 2;
        while (i < input.length) {
          if (input[i] === '\\' && i + 1 < input.length) {
            i += 2;
            continue;
          }
          if (input[i] === '"') {
            i++;
            break;
          }
          i++;
        }
        clean += blankPreserveNewlines(input.slice(start, i));
        continue;
      }
    }

    // Triple-quoted string """..."""
    if (ch === '"' && input.slice(i, i + 3) === '"""') {
      const start = i;
      i += 3;
      const bodyStart = i;
      while (i < input.length && input.slice(i, i + 3) !== '"""') {
        if (input[i] === '\\' && i + 1 < input.length) {
          i += 2;
          continue;
        }
        i++;
      }
      const body = input.slice(bodyStart, i);
      detectDottedInterpolation(body, bodyStart, input, dottedInterpolations);
      if (i < input.length) i += 3;
      clean += blankPreserveNewlines(input.slice(start, i));
      continue;
    }

    // Normal string "..."
    if (ch === '"') {
      const start = i;
      i++;
      const bodyStart = i;
      while (i < input.length) {
        if (input[i] === '\\' && i + 1 < input.length) {
          i += 2;
          continue;
        }
        if (input[i] === '"') {
          break;
        }
        i++;
      }
      const body = input.slice(bodyStart, i);
      detectDottedInterpolation(body, bodyStart, input, dottedInterpolations);
      if (i < input.length) i++;
      clean += blankPreserveNewlines(input.slice(start, i));
      continue;
    }

    // Char literal '...' (handles '\n', '\x41', 'a')
    if (ch === "'") {
      const start = i;
      i++;
      if (i < input.length && input[i] === '\\') {
        i += 2;
        while (i < input.length && input[i] !== "'" && input[i] !== '\n') i++;
      } else if (i < input.length && input[i] !== '\n') {
        i++;
      }
      if (i < input.length && input[i] === "'") {
        i++;
        clean += blankPreserveNewlines(input.slice(start, i));
        continue;
      }
      i = start + 1;
      clean += ch;
      continue;
    }

    clean += ch;
    i++;
  }

  return { clean, blockComments, dottedInterpolations };
}

function detectDottedInterpolation(body, bodyStartOffset, fullInput, outList) {
  const rx = /(?<!\$)\$([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)/g;
  let m;
  while ((m = rx.exec(body)) !== null) {
    // Check preceding '$' count to ignore escaped $$foo.bar
    let dollars = 0;
    let p = m.index - 1;
    while (p >= 0 && body[p] === '$') {
      dollars++;
      p--;
    }
    if (dollars % 2 === 1) continue;
    const absIdx = bodyStartOffset + m.index;
    outList.push({
      line: findLine(fullInput, absIdx),
      expr: m[0],
      suggestion: '$' + '{' + m[1] + '.' + m[2] + '}',
    });
  }
}

export function stripBloodCommentsAndStrings(src) {
  return lexBloodSource(src).clean;
}

function addFinding(findings, rule, severity, line, file, message, fix, rewritePass = null) {
  findings.push({ rule, severity, line, file, message, fix, rewritePass });
}

function auditSingleFile(fileName, content, findings, rewritePasses) {
  const normName = String(fileName || 'main.blood');
  const base = path.basename(normName).toLowerCase();

  // Rule 15: Legacy TOML manifest
  if (base === 'blood.toml' || base === 'cargo.toml' || (base.endsWith('.toml') && /^\s*\[package\]/m.test(content))) {
    addFinding(
      findings,
      'LEGACY_BLOOD_TOML_MANIFEST',
      'MAJOR',
      1,
      normName,
      'Blood v0.0.25 uses package.blood / workspace.blood data-in-Blood manifests, not blood.toml or Cargo.toml.',
      'Replace with package.blood containing: Package { name: "app" entry: "app.main" caps: [] }',
    );
    return;
  }

  const { clean, blockComments, dottedInterpolations } = lexBloodSource(content);

  // Rule 1: Forbidden C block comment
  for (const bc of blockComments) {
    addFinding(
      findings,
      'C_BLOCK_COMMENT',
      'FATAL',
      bc.line,
      normName,
      'C-style block comment /* ... */ is invalid syntax in Blood.',
      'Replace /* ... */ with // or /// line comments.',
    );
  }

  // Rule 12: Dotted string interpolation trap
  for (const di of dottedInterpolations) {
    addFinding(
      findings,
      'DOTTED_INTERPOLATION_TRAP',
      'MAJOR',
      di.line,
      normName,
      'Dotted interpolation "' + di.expr + '" prints the base variable followed by literal ".' + di.expr.split('.')[1] + '".',
      'Wrap the full expression in braces: "' + di.suggestion + '".',
    );
  }

  let m;

  // Rule 2: let mut x
  const letMutRx = /\blet\s+mut\s+[A-Za-z_]/g;
  while ((m = letMutRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'RUST_LET_MUT',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Blood does not use "let mut"; all let bindings are mutable by default.',
      'Drop "mut": write let x: T = ... (keep mut only on parameters and call-site borrows).',
    );
  }

  // Rule 3: Double-colon path ::
  const doubleColonRx = /[A-Za-z0-9_>)\]]::[A-Za-z_]/g;
  while ((m = doubleColonRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'DOUBLE_COLON_PATH',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Rust-style "::" path separator is invalid in Blood.',
      'Replace "::" with dot paths (e.g. std.u64.MAX, Map.new(), Option.Some(x)).',
    );
  }

  // Rule 4: Rust "as" primitive cast
  const asCastRx = /\bas\s+(?:u8|u16|u32|u64|u128|usize|i8|i16|i32|i64|i128|isize|f16|f32|f64|bool|str)\b/g;
  while ((m = asCastRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'RUST_AS_CAST',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Blood has no "as" cast operator.',
      'Use explicit conversion methods like .to_u64(), .to_u8(), .to_i64(), or std.num.clamp(n, 0, 255).to_u8().',
    );
  }

  // Rule 5: Pipe closure syntax |x| or |A| -> B
  const pipeClosureRx = /(?:^|[\s(=,{])\|(?:\s*[A-Za-z_][A-Za-z0-9_]*(?:\s*:\s*[^|,)]+)?(?:\s*,\s*[A-Za-z_][A-Za-z0-9_]*(?:\s*:\s*[^|,)]+)?)*\s*|\s*)\|\s*(?:->|\S)/gm;
  while ((m = pipeClosureRx.exec(clean)) !== null) {
    const matched = m[0].trim();
    // Skip logical OR expressions like a || b
    if (matched.startsWith('||')) continue;
    // Skip bitwise OR when flanked by identifier/number and newline
    const lineStart = clean.lastIndexOf('\n', m.index) + 1;
    const prefix = clean.slice(lineStart, m.index + (m[0].indexOf('|')));
    // Avoid false positive on "let mask = a | b | c" (single expr with spaces around both pipes)
    const inner = matched.slice(1, matched.lastIndexOf('|'));
    if (/\s/.test(inner.trim()) && !inner.includes(',') && !inner.includes(':')) continue;
    if (/^\s*$/.test(prefix) && !matched.includes('->')) continue;
    addFinding(
      findings,
      'PIPE_CLOSURE_SYNTAX',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Pipe closure syntax "' + matched.slice(0, 32) + '" is invalid in Blood v0.0.25.',
      'Use brace closures xs.filter { x => x.ok }, 0-arg { => f() }, and callable types A -> B.',
      REWRITE_PASS_MAP['callable-type'],
    );
    rewritePasses.add(REWRITE_PASS_MAP['callable-type']);
  }

  // Rule 6: import / use statements
  const importUseRx = /^\s*(?:import|use)\s+[A-Za-z_][A-Za-z0-9_.:{}*\s,]*$/gm;
  while ((m = importUseRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'IMPORT_OR_USE_STMT',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Blood has no import or use statements.',
      'Declare namespace a.b and reference items by full dot path (e.g. std.sys.Fs) or bare @prelude names (Vec, Option, Map).',
    );
  }

  // Rule 7: copy struct
  const copyStructRx = /\bcopy\s+struct\b/g;
  while ((m = copyStructRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'LEGACY_COPY_STRUCT',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Legacy "copy struct" syntax was replaced in Blood v0.0.25.',
      'Write @derive(Copy) struct Name { ... } (or linear struct for consume-once handles).',
    );
  }

  // Rule 8: region { or recur(
  const regionRx = /\bregion\s*\{/g;
  while ((m = regionRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'LEGACY_REGION_OR_RECUR',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Legacy "region { ... }" block was replaced by provide { std.mem.Arena } { ... }.',
      'Replace region { ... } with provide { std.mem.Arena } { ... }.',
    );
  }
  const recurRx = /\brecur\s*\(/g;
  while ((m = recurRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'LEGACY_REGION_OR_RECUR',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Legacy "recur(...)" was replaced by loop (...) { continue(...) }.',
      'Use loop (i: u64 = 0) { ... continue(i + 1) }.',
    );
  }

  // Rule 9: Bare Some(, Ok(, Err(
  const bareVariantRx = /(^|[^.A-Za-z0-9_])(Some|Ok|Err)\s*\(/gm;
  while ((m = bareVariantRx.exec(clean)) !== null) {
    // Ignore enum/variant declarations inside enum Foo { Ok(u64) }
    const beforeLine = clean.slice(Math.max(0, clean.lastIndexOf('\n', m.index) + 1), m.index);
    if (/\bfn\b/.test(beforeLine) || /\benum\b/.test(beforeLine)) continue;
    addFinding(
      findings,
      'BARE_PRELUDE_VARIANT',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Bare variant "' + m[2] + '(...)" does not resolve in Blood v0.0.25.',
      'Prefix with a leading dot (.' + m[2] + '(x)) or qualify explicitly (Option.Some(x), Result.Ok(x), Result.Err(e)).',
    );
  }

  // Rule 10: needs { ... } or fails { ... } before -> ReturnType
  const effectBeforeRetRx = /\bfn\s+[A-Za-z0-9_.]+\s*(?:<[^>]*>)?\s*\([^)]*\)\s*(?:needs|fails)\s*\{[^}]*\}\s*(?:(?:needs|fails)\s*\{[^}]*\}\s*)?->/g;
  while ((m = effectBeforeRetRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'EFFECTS_BEFORE_RETURN_TYPE',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Effect clause (needs/fails) appears before "-> ReturnType".',
      'Always place the return type first: fn f(x: T) -> U needs { S } fails { E }.',
    );
  }

  // Rule 11: dyn Trait or String type
  const dynRx = /\bdyn\s+[A-Z][A-Za-z0-9_]*/g;
  while ((m = dynRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'RUST_DYN_OR_STRING_TYPE',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Blood has no "dyn" trait objects.',
      'Use an enum, generic <T: Trait>, or a service with a layer per implementation.',
    );
  }
  const stringTypeRx = /(?::\s*|->\s*|<\s*|,\s*)String\b/g;
  while ((m = stringTypeRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'RUST_DYN_OR_STRING_TYPE',
      'FATAL',
      findLine(clean, m.index),
      normName,
      'Blood has no "String" type (use str or std.bytes.Bytes).',
      'Replace String with str (owned) or view str (borrowed), and std.bytes.Bytes for building byte buffers.',
    );
  }

  // Rule 13: .len without () and silent clone traps
  const lenPropRx = /\b([A-Za-z_][A-Za-z0-9_]*)\.len\b(?!\s*\()/g;
  while ((m = lenPropRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'SILENT_CLONE_OR_PROPERTY_LEN',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'Property access "' + m[1] + '.len" must be a method call.',
      'Write ' + m[1] + '.len() with parentheses.',
    );
  }
  const appendClonedRx = /\bappend_cloned\s*\(/g;
  while ((m = appendClonedRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'SILENT_CLONE_OR_PROPERTY_LEN',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'Vec.append_cloned clones every element unnecessarily.',
      'Prefer append_move(mut v, move more) or append_copy when T: Copy.',
    );
  }
  const vecSliceRx = /\bVec\.slice\s*\(/g;
  while ((m = vecSliceRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'SILENT_CLONE_OR_PROPERTY_LEN',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'Vec.slice allocates and clones a copy.',
      'Use zero-copy v.view_of()[a..b] or v.slice_mut(a, b).',
    );
  }
  const mapGetRx = /\bMap\.get\s*\(/g;
  while ((m = mapGetRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'SILENT_CLONE_OR_PROPERTY_LEN',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'Map.get clones values on hit.',
      'Prefer get_view(k) or get_view_str(key) to avoid hidden clones.',
    );
  }

  // Rule 14: std.os.print / std.os.exit / std.os.args()[1]
  const osPrintExitRx = /\bstd\.os\.(print|println|exit)\s*\(/g;
  while ((m = osPrintExitRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'FFI_OS_STDIO_EXIT_TRAP',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'std.os.' + m[1] + ' requires FFI authority.',
      m[1] === 'exit'
        ? 'Return a u8 exit status directly from pub fn main() -> u8.'
        : 'Use std.sys.Stdio.write_out(s)? or std.sys.Stdio.println(s) under Host/Stdio.',
    );
  }
  const argsOneRx = /\bstd\.os\.args\s*\(\s*\)\s*\[\s*1\s*\]/g;
  while ((m = argsOneRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'FFI_OS_STDIO_EXIT_TRAP',
      'MAJOR',
      findLine(clean, m.index),
      normName,
      'In Blood, std.os.args()[0] is the FIRST user argument (not the executable path).',
      'Read the first CLI argument at std.os.args()[0] after checking args.len() > 0.',
    );
  }

  // Rule 16: Rewritable legacy syntax mapped to blood rewrite --pass
  const nsSemiRx = /^\s*namespace\s+[A-Za-z0-9_.]+[ \t]*;/gm;
  while ((m = nsSemiRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'REWRITABLE_LEGACY_SYNTAX',
      'MINOR',
      findLine(clean, m.index),
      normName,
      'Trailing semicolon on namespace declaration.',
      'Remove the trailing ";" or run: blood rewrite --pass namespace-semicolon --apply',
      REWRITE_PASS_MAP['namespace-semicolon'],
    );
    rewritePasses.add(REWRITE_PASS_MAP['namespace-semicolon']);
  }

  const attrEqRx = /@[A-Za-z_][A-Za-z0-9_]*\s*\([^)]*[A-Za-z_][A-Za-z0-9_]*\s*=\s*[^=][^)]*\)/g;
  while ((m = attrEqRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'REWRITABLE_LEGACY_SYNTAX',
      'MINOR',
      findLine(clean, m.index),
      normName,
      'Attribute uses "=" instead of ":" for named argument.',
      'Replace "=" with ":" (e.g. @target(os: "linux")) or run: blood rewrite --pass attribute-syntax --apply',
      REWRITE_PASS_MAP['attribute-syntax'],
    );
    rewritePasses.add(REWRITE_PASS_MAP['attribute-syntax']);
  }

  const vecNewGenericRx = /\bVec\.new\s*<[^>]+>\s*\(\s*\)/g;
  while ((m = vecNewGenericRx.exec(clean)) !== null) {
    addFinding(
      findings,
      'REWRITABLE_LEGACY_SYNTAX',
      'MINOR',
      findLine(clean, m.index),
      normName,
      'Redundant explicit type argument on Vec.new<T>().',
      'Prefer [] when the element type is inferred from the binding or return type.',
    );
  }
}

export function decodeDiagnostics(diagnosticsInput, compilerOutputText) {
  const decoded = [];
  const seen = new Set();

  const list = Array.isArray(diagnosticsInput) ? diagnosticsInput : [];
  for (const d of list) {
    const code = String(d?.code || d?.kind || '').trim();
    const info = DIAGNOSTIC_CATALOG[code];
    if (info && !seen.has(code)) {
      seen.add(code);
      decoded.push({
        code,
        severity: d?.severity || 'error',
        location: d?.file ? d.file + (d.line ? ':' + d.line : '') : null,
        cause: info.cause,
        fix: info.fix,
      });
    } else if (code && !seen.has(code)) {
      seen.add(code);
      decoded.push({
        code,
        severity: d?.severity || 'error',
        location: d?.file ? d.file + (d.line ? ':' + d.line : '') : null,
        cause: String(d?.message || 'Unknown Blood diagnostic code.'),
        fix: 'Run blood explain ' + code + ' or check references/blood-v025-idioms-and-diagnostics.md.',
      });
    }
  }

  const text = String(compilerOutputText || '');
  if (text.trim().length > 0) {
    for (const [code, info] of Object.entries(DIAGNOSTIC_CATALOG)) {
      const rx = new RegExp('\\b' + code + '\\b');
      if (rx.test(text) && !seen.has(code)) {
        seen.add(code);
        decoded.push({ code, severity: 'error', location: null, cause: info.cause, fix: info.fix });
      }
    }
  }

  return decoded;
}

function tryRunLocalBloodCheck(projectDir) {
  const checkPath = projectDir ? path.resolve(projectDir) : process.cwd();
  const proc = spawnSync('blood', ['--json', 'check'], {
    cwd: checkPath,
    shell: false,
    encoding: 'utf8',
    timeout: 15000,
  });
  if (proc.error) {
    return {
      status: 'BLOOD_CLI_UNAVAILABLE',
      exitCode: null,
      diagnostics: [],
      note: 'Local blood binary not found on PATH; returning static audit only.',
    };
  }
  let parsed = null;
  try {
    parsed = JSON.parse(proc.stdout || '{}');
  } catch {
    parsed = null;
  }
  const diags = Array.isArray(parsed?.diagnostics) ? parsed.diagnostics : [];
  if (proc.status === 0 && parsed?.ok !== false && diags.length === 0) {
    return {
      status: 'COMPILER_VERIFIED',
      exitCode: 0,
      diagnostics: [],
      note: 'Local blood --json check exited 0 with 0 diagnostics.',
    };
  }
  return {
    status: 'COMPILER_FAILED',
    exitCode: proc.status,
    diagnostics: diags,
    note: (proc.stderr || proc.stdout || 'blood --json check reported errors.').slice(0, 400),
  };
}

export function runBloodIdiomAudit(input, options = {}) {
  const files = [];
  if (Array.isArray(input?.files) && input.files.length > 0) {
    for (const f of input.files) {
      files.push({ name: f.path || f.name || 'main.blood', content: String(f.content || '') });
    }
  } else if (typeof input?.code === 'string' && input.code.trim().length > 0) {
    files.push({ name: input.fileName || 'main.blood', content: input.code });
  }

  const findings = [];
  const rewritePasses = new Set();
  for (const f of files) {
    auditSingleFile(f.name, f.content, findings, rewritePasses);
  }

  let compilerResult = {
    status: 'STATIC_AUDIT_ONLY',
    exitCode: null,
    diagnostics: [],
    note: 'Offline $0.00 static audit only (blood CLI not invoked).',
  };
  if (options.runBlood) {
    compilerResult = tryRunLocalBloodCheck(options.projectDir || input?.projectDir);
  }

  const decodedDiagnostics = decodeDiagnostics(
    [...(Array.isArray(input?.diagnostics) ? input.diagnostics : []), ...compilerResult.diagnostics],
    input?.compilerOutput,
  );

  const fatalCount = findings.filter((f) => f.severity === 'FATAL').length;
  const majorCount = findings.filter((f) => f.severity === 'MAJOR').length;
  const minorCount = findings.filter((f) => f.severity === 'MINOR').length;

  const score = Math.max(0, 100 - fatalCount * 20 - majorCount * 10 - minorCount * 3);
  let verdict = 'STATIC_CLEAN_NEEDS_BLOOD_CHECK';
  if (compilerResult.status === 'COMPILER_VERIFIED' && fatalCount === 0 && majorCount === 0) {
    verdict = 'COMPILER_VERIFIED';
  } else if (compilerResult.status === 'COMPILER_FAILED' || fatalCount > 0) {
    verdict = 'NEEDS_SYNTAX_FIXES';
  } else if (majorCount > 0) {
    verdict = 'IDIOM_DRIFT_DETECTED';
  } else if (minorCount > 0) {
    verdict = 'REWRITE_RECOMMENDED';
  }

  const rewriteCommands = [...rewritePasses].map((p) => 'blood rewrite --pass ' + p + ' --apply');
  if (files.some((f) => f.content.includes('needless_clone'))) {
    rewriteCommands.push('blood lint --fix --dry-run');
  }

  return {
    skill: 'blood-idiom-rust-migrator',
    bloodVersionTarget: 'v0.0.25',
    verdict,
    score,
    compilerStatus: compilerResult.status,
    compilerNote: compilerResult.note,
    filesScanned: files.length,
    summary: { fatal: fatalCount, major: majorCount, minor: minorCount, decodedDiagnostics: decodedDiagnostics.length },
    findings,
    decodedDiagnostics,
    rewritePlan: {
      passes: [...rewritePasses],
      commands: rewriteCommands,
      warning: 'On Windows, blood rewrite exits 2 (Linux/macOS live fs only). Verify with blood check && blood lint after applying.',
    },
  };
}

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function writeOutputs(result, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const top3 = result.findings.slice(0, 3);
  const reportLines = [
    '# Blood v0.0.25 Idiom & Migration Verdict',
    '',
    'VERDICT: ' + result.verdict + ' (' + result.score + '/100) | COMPILER: ' + result.compilerStatus + ' | FATAL: ' + result.summary.fatal + ' | MAJOR: ' + result.summary.major + ' | MINOR: ' + result.summary.minor,
    '',
    '## Top Findings',
    ...(top3.length === 0
      ? ['- Zero static idiom or Rust-trap findings across ' + result.filesScanned + ' file(s). Run ' + '\x60blood check && blood lint\x60' + ' locally to verify compilation.']
      : top3.map((f, i) => (i + 1) + '. **[' + f.severity + '] ' + f.rule + '** (' + f.file + ':' + f.line + ') — ' + f.message + ' Fix: ' + f.fix)),
    '',
    ...(result.decodedDiagnostics.length > 0
      ? [
          '## Decoded Compiler Diagnostics',
          ...result.decodedDiagnostics.map((d) => '- \x60' + d.code + '\x60: ' + d.cause + ' Fix: ' + d.fix),
          '',
        ]
      : []),
    ...(result.rewritePlan.commands.length > 0
      ? ['## Recommended Commands', ...result.rewritePlan.commands.map((c) => '- \x60' + c + '\x60'), '']
      : []),
    '## Honesty Note',
    result.compilerNote,
    '',
  ];
  fs.writeFileSync(path.join(outDir, 'verdict-report.md'), reportLines.join('\n'), 'utf8');

  const csvRows = [
    'rule,severity,file,line,message,fix,rewrite_pass',
    ...result.findings.map((f) =>
      [f.rule, f.severity, f.file, f.line, f.message, f.fix, f.rewritePass || ''].map(csvEscape).join(','),
    ),
  ];
  fs.writeFileSync(path.join(outDir, 'findings.csv'), csvRows.join('\n') + '\n', 'utf8');
  fs.writeFileSync(path.join(outDir, 'rewrite-plan.json'), JSON.stringify(result.rewritePlan, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(outDir, 'idiom-scorecard.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
}

function parseArgs(argv) {
  const args = { input: '', outDir: '', runBlood: false, projectDir: '' };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--input') args.input = argv[++i] || '';
    else if (t === '--out-dir') args.outDir = argv[++i] || '';
    else if (t === '--project-dir') args.projectDir = argv[++i] || '';
    else if (t === '--run-blood') args.runBlood = true;
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) {
    console.error('Usage: node scripts/blood-idiom-auditor.js --input <file.json> [--out-dir <dir>] [--run-blood] [--project-dir <dir>]');
    process.exit(1);
  }
  const input = JSON.parse(fs.readFileSync(path.resolve(args.input), 'utf8'));
  const result = runBloodIdiomAudit(input, { runBlood: args.runBlood, projectDir: args.projectDir });
  if (args.outDir) writeOutputs(result, path.resolve(args.outDir));
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
