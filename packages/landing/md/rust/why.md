# Why Rust? — decision analysis

## Why teams choose it

Rust is chosen for performance-critical components where correctness matters:
proxies, storage engines, parsers, WASM modules, serving infrastructure. The
dataset pattern is consistent — Rust rarely replaces whole stacks; it replaces
the hot path. Rewrite-the-core-in-Rust is the modern infrastructure move.

## Pros

- **Memory safety without GC** — entire vulnerability classes (use-after-free,
  data races) eliminated at compile time, at C++ performance.
- **Performance predictability** — no GC pauses, deterministic destruction:
  latency-sensitive infrastructure's dream.
- **Correctness leverage** — the type system encodes invariants; refactors
  compile or they don't, in million-line codebases.
- **Toolchain quality** — cargo, rustfmt, clippy, docs.rs: the gold standard
  developer experience.
- **Incremental adoption** — FFI embedding into Python/Node/C++ lets teams adopt
  it surgically.

## Cons

- **The learning curve** — ownership/borrowing fights newcomers for months; team
  onboarding cost is real.
- **Compile times** — large projects compile slowly; iteration pace suffers vs
  Go or interpreted languages.
- **Async complexity** — async Rust is significantly harder than sync Rust or
  other languages' async.
- **Ecosystem youth in niches** — core domains are mature, but many libraries
  lack the battle-testing of older ecosystems.
- **Hiring pool** — smaller than mainstream languages, though growing fast and
  self-selecting for quality.

## Compared to alternatives

|            | Rust vs alternative                                                                                                                                                                                   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs C++** | Same performance class; Rust buys memory safety and modern tooling, pays in ecosystem maturity for legacy domains (game engines are still C++ — see Unreal/Unity evidence).                           |
| **vs Go**  | Go trades some performance ceiling for radically simpler ergonomics and fast compiles — services write faster in Go, hot paths run faster in Rust. Many estates run both (Riot, Cloudflare evidence). |
| **vs Zig** | Zig is simpler and comptime-elegant but younger and memory-unsafe; Rust's safety guarantees remain the differentiator.                                                                                |

## When to pick it

Performance-critical infrastructure components, WASM targets, CLI tools,
embedded, and anywhere memory-safety vulnerabilities are existential risks. Skip
for typical business CRUD where Go/Python/TypeScript productivity dominates.

## Interview talking points

- Ownership/borrowing fluency is the non-negotiable.
- The surgical-adoption pattern (hot-path replacement) — backed by this
  dataset's Cloudflare/Hugging Face/Figma evidence — is the senior-level answer.
- Honest async critique shows you've actually written production Rust.
