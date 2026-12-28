# Verdict-First Output Template

`VERDICT: NEEDS_SYNTAX_FIXES (0/100) | COMPILER: STATIC_AUDIT_ONLY | FATAL: 8 | MAJOR: 3 | MINOR: 2`

## Top 3 Fixes
1. **[FATAL] C_BLOCK_COMMENT** (`main.blood:3`): Replace `/* ... */` with `//`.
2. **[FATAL] EFFECTS_BEFORE_RETURN_TYPE** (`main.blood:4`): Move `-> u64` before `needs { std.sys.Fs }`.
3. **[FATAL] RUST_LET_MUT** (`main.blood:5`): Drop `mut` on `let` bindings.

## Saved Files
- `./blood-idiom-output/verdict-report.md`
- `./blood-idiom-output/findings.csv`
- `./blood-idiom-output/rewrite-plan.json`
- `./blood-idiom-output/idiom-scorecard.json`
