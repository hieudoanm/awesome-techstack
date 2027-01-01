# Why TypeScript? — decision analysis

## Why teams choose it

TypeScript is chosen because JavaScript's flexibility becomes a liability past a
few thousand lines or a few developers. The industry verdict is in: types catch
integration bugs at compile time, make refactoring fearless, and serve as
machine-checked documentation — and the cost is modest because inference writes
most of the types for you.

## Pros

- **Compile-time bug catching** — undefined property access, wrong argument
  shapes, impossible states: entire bug classes die before running.
- **Refactoring confidence** — rename a field and every usage breaks loudly at
  compile time rather than silently at runtime; this transforms maintenance
  economics on large codebases.
- **IDE superpowers** — autocomplete, inline documentation, jump-to-definition:
  types are the API documentation that can't drift.
- **End-to-end architectures** — shared types across client/server boundaries
  (tRPC-style) eliminate contract drift entirely.
- **Gradual adoption** — strictness is configurable; existing JavaScript
  migrates file by file.

## Cons

- **Build complexity** — a compilation step, sourcemaps, tsconfig maintenance;
  the toolchain tax is real.
- **Type gymnastics** — advanced library types become unreadable type-level
  programs; debugging "type instantiation is excessively deep" is a rite of
  passage.
- **No runtime guarantees** — types lie at boundaries; teams that skip runtime
  validation learn this in production.
- **Annotation noise** — verbose in places inference can't reach, especially
  around legacy JavaScript interop.
- **Version churn** — the type system evolves fast; upgrading TypeScript can
  surface hundreds of new errors in old code.

## Compared to alternatives

|                                             | TypeScript vs alternative                                                                                                                                                                                                                                                                    |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs JavaScript**                           | The direct question. For anything beyond scripts or prototypes, TypeScript won — the remaining JavaScript argument is simplicity for tiny projects and zero-build deployment.                                                                                                                |
| **vs Flow/other JS type systems**           | Dead competition — TypeScript's victory is total in the JS ecosystem.                                                                                                                                                                                                                        |
| **vs strictly-typed backends (Go/Java/C#)** | TypeScript's structural typing is more flexible but less sound than nominal systems; its compile-to-JS nature means no runtime enforcement. Backend-for-heavy-domain logic still favors the traditional statically-typed languages for some teams — but TypeScript keeps winning even there. |

## When to pick it

Pick TypeScript for essentially any JavaScript project expected to live longer
than a month or involve more than one developer. The exception cases — quick
scripts, embeddable snippets, maximal-simplicity teaching contexts — are narrow
and shrinking.

## Interview talking points

- The erasure model is the key insight — leads directly to the zod-at-boundaries
  sophistication point.
- Structural typing and discriminated unions are the design-language fluency
  interviewers probe.
- Be able to write a small generic utility type live — `Pick`/`Partial`
  implementations are classic live-coding asks.
