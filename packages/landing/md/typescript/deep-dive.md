# TypeScript deep dive

TypeScript is JavaScript with a static type system layered on top — types exist
only at compile time and erase completely at runtime. It won the frontend world
decisively and much of the backend with it: the majority of professional
JavaScript is now TypeScript.

## The mental model

The single most important fact: **types erase**. TypeScript compiles to plain
JavaScript; no type information exists at runtime. This explains everything —
why runtime validation libraries (zod) still matter at boundaries, why `as`
casts can lie silently, and why TypeScript is a development-time correctness
tool rather than a runtime one.

TypeScript's type system is **structural**, not nominal: an object matches a
type if it has the required shape, regardless of its declared class or name.
`{name: string}` matches `interface User { name: string }` even if never
declared as such.

## The type system core

- **Generics** — parameterized types: `function identity<T>(x: T): T`.
  Constraints (`T extends object`), inference, and variance intuition are the
  bread of library-level TypeScript.
- **Union and intersection types** — `A | B` and `A & B` model real domains far
  better than class hierarchies. Discriminated unions (tagged by a shared
  literal field) with exhaustive `switch` are the idiomatic replacement for
  inheritance polymorphism.
- **Narrowing** — control-flow analysis refines types: `typeof`, `instanceof`,
  truthiness, discriminant checks. The compiler tracks what you've proven.
- **Utility types** — `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`,
  `Parameters` — type-level transformations used daily.
- **Conditional types and `infer`** — type-level programming: types computing
  types. Template literal types, mapped types — the machinery behind library
  magic like tRPC's inference.
- **`unknown` vs `any`** — `any` disables checking (contagious unsoundness);
  `unknown` forces proof before use. The honest hierarchy of escape hatches.

## Configuration and strictness

`strict` mode is the real TypeScript — particularly `strictNullChecks`
(null/undefined as distinct types, eliminating the billion-dollar mistake at
compile time) and `noImplicitAny`. Teams running loose configs get a fraction of
the value; interviews increasingly probe whether you understand what strictness
buys.

## The ecosystem reality

TypeScript is now the default for serious JavaScript anywhere: React/Next.js
applications, Node backends, tooling itself. Modern stacks (T3) build entire
architectures on inference — types flowing from database schema through API to
component props. `tsconfig` project references, declaration files (`.d.ts`), and
DefinitelyTyped complete the picture for library interop.
