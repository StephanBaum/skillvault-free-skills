# Blood v0.0.25 Idioms & Diagnostics Reference

## 1. Write This, Not That (Rust / Legacy Blood Traps)

| Write in Blood v0.0.25 | Not |
|---|---|
| `//` or `///` | `/* ... */` block comments |
| `let i: u64 = 0; i += 1` | `let mut i = 0` |
| `std.u64.MAX`, `Map.new()` | `u64::MAX`, `Map::new()` |
| `x.to_u64()`, `std.num.clamp(n, 0, 255).to_u8()` | `x as u64` |
| `xs.filter { x => x.ok }`, `A -> B` | `xs.filter(\|x\| x.ok)`, `\|A\| -> B` |
| `namespace a.b` + full dot paths | `use std::...` / `import ...` |
| `@derive(Copy)` / `linear struct` | `copy struct` |
| `provide { std.mem.Arena } { ... }` | `region { ... }` |
| `loop (i: u64 = 0) { continue(i + 1) }` | `recur(...)` |
| `.Some(x)`, `.None`, `.Ok(x)`, `.Err(e)` | bare `Some(x)`, `Ok(x)`, `Err(e)` |
| `fn f(x: T) -> U needs { S } fails { E }` | `needs`/`fails` before `-> U` |
| `enum` or `service` + `layer` | `dyn Trait` |
| `str` / `std.bytes.Bytes` | `String` |
| `"${user.name}"` | `"$user.name"` |
| `s.len()`, `v.get_view(i)`, `append_move` | `s.len`, `Map.get`, `append_cloned`, `Vec.slice` |
| `std.sys.Stdio.write_out(s)?`, `pub fn main() -> u8` | `std.os.print`, `std.os.exit` |
| `std.os.args()[0]` (first arg) | `std.os.args()[1]` |
| `package.blood` (`Package { name: "..." }`) | `blood.toml` / `Cargo.toml` |

## 2. Built-in `blood rewrite --pass` Passes (Linux/macOS only)
- `namespace-semicolon` — removes trailing `;` on `namespace` lines
- `explicit-visibility` — adds `pub` to bare top-level items & non-`priv` struct fields
- `bare-match-variant` — drops empty `{}` / `{ .. }` on leading-dot variants
- `leading-dot` — shortens `E.V` to `.V` when unambiguous
- `callable-type` — rewrites pipe closure types to `A -> R`
- `attribute-syntax` — rewrites `@target(os = "linux")` to `@target(os: "linux")`

Note: `flip-visibility` is disabled in pre-alpha. On Windows, `blood rewrite` exits 2.

## 3. Honesty Contract
- Without a live `blood --json check` exiting `0`, clean static results are labeled `STATIC_CLEAN_NEEDS_BLOOD_CHECK`.
- Pre-alpha notice: no backward compatibility before 1.0; crypto & TLS are unaudited.
