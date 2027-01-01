# TypeScript — common interview questions

**Q: What happens to types at runtime?** Nothing — they erase entirely.
TypeScript compiles to plain JavaScript with zero type information.
Consequences: type assertions (`as`) can silently lie, runtime validation of
external data requires actual code (zod/io-ts), and you cannot branch on types
at runtime — use discriminated unions with literal tags instead.

**Q: `any` vs `unknown` vs `never`?** `any` opts out of checking entirely —
assignable to and from anything, spreading unsoundness. `unknown` accepts
anything but requires narrowing before use — the type-safe top type. `never` is
the bottom type: no values, used for impossible states and exhaustive checking.

**Q: Explain structural typing.** A value matches a type if it has the required
shape — names and declarations don't matter. `{x: 1}` satisfies
`interface Point { x: number }` regardless of origin. Contrast with nominal
typing (Java/C#) where the declared name is required. Structural typing enables
lightweight interfaces but allows accidental matches.

**Q: What is a discriminated union?** A union of object types sharing a
literal-typed tag field: `{kind: 'circle', radius} | {kind: 'square', side}`.
Switching on the tag narrows the union member precisely — the idiomatic
TypeScript replacement for class polymorphism, with compiler-checked
exhaustiveness.

**Q: How does type narrowing work?** Control-flow analysis: the compiler tracks
refinements through `typeof`, `instanceof`, truthiness, equality and
discriminant checks within branches. After `if (typeof x === 'string')`, `x` is
`string` inside the block. Custom type guards (`x is T`) extend this to user
logic.

**Q: Implement `Pick<T, K>` yourself.**

```ts
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
```

A mapped type iterating keys `K` constrained to keys of `T` — the classic test
of type-level fluency.

**Q: `interface` vs `type`?** Largely overlapping. Interfaces support
declaration merging and extends-style inheritance; type aliases handle unions,
tuples and computed types. Modern practice: either is fine for objects; unions
and complex types require `type`.

**Q: What is `satisfies`?** Validates that a value matches a type without
widening the inferred type — you get the check and keep the precise inference.
Used heavily for configuration objects.
