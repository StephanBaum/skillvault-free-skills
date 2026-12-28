# MATLAB <-> LaTeX Conversion & Nomenclature Rules

## 1. Core Operator Mappings

| MATLAB / Octave | LaTeX | Note |
| :--- | :--- | :--- |
| `.*` / `*` | `\cdot` | Convert scalar and element-wise products consistently |
| `./` / `/` | `\frac{a}{b}` | Always wrap grouped expressions to preserve precedence |
| `.^` / `^` | `^{...}` | Preserve grouped exponents such as `x^((n+1)/2)` |
| `sqrt(x)` | `\sqrt{x}` | Use principal root domain notation in text |
| `log(x)` | `\ln(x)` | MATLAB `log` is **natural** log, never base-10 |
| `log10(x)` | `\log_{10}(x)` | Explicit base prevents engineering unit drift |
| `sind(x)` | `\sin(x)` | Document degree unit explicitly in the Nomenclature table |
| `v_max` | `v_{\mathrm{max}}` | Multi-character subscripts render upright per ISO 80000-2 |

## 2. Nomenclature Completeness Rules

- Every extracted symbol must carry an explicit **SI unit** (or `-` / `1` for dimensionless ratios) and a concise physical description.
- Never fabricate units for ambiguous variable names like `k`, `c`, or `alpha`. Emit `[NEEDS_UNIT]` and `[NEEDS_DESC]` so the author confirms before submission.
- Sort the thesis List of Symbols alphabetically for fast reviewer lookup (Latin, then Greek in journal style).

## 3. Vectorization Rules (LaTeX -> MATLAB)

- Always emit `.*`, `./`, and `.^` so generated formulas run over both scalar values and simulation vectors in MATLAB and free GNU Octave.
- Insert explicit multiplication for implicit LaTeX expressions such as `2\pi f t` -> `2 .* pi .* f .* t`.
