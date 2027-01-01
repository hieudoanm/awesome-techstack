# Why T3? — decision analysis

## Why teams choose it

T3 is the answer to the pain everyone accumulated with MERN-era stacks: two
deployables drifting apart, undocumented JSON contracts, runtime errors the
compiler could have caught. Its pitch — if it compiles, the integration is
correct — resonates with exactly the TypeScript-native generation that now
dominates new startups.

## Pros

- **End-to-end type safety** — schema to database to procedure to props;
  refactoring becomes a compile-error-driven process instead of a runtime
  treasure hunt.
- **One deployable** — server and client ship together; no CORS, no cross-origin
  auth complexity, no coordinating two releases.
- **Server rendering built in** — performance and SEO by default, with
  interactive islands where needed.
- **Small-team leverage** — one engineer can genuinely own the whole vertical
  slice of a feature.
- **Best-in-class developer experience** — create-t3-app scaffolding, instant
  feedback loops, modern tooling throughout.

## Cons

- **TypeScript-only ecosystem lock-in** — tRPC serves your own client and
  nothing else; a public API or mobile app needs REST/GraphQL built separately.
- **Next.js complexity** — the App Router, server components and caching
  semantics are genuinely hard mental models; the framework's abstraction leaks
  at scale.
- **Vercel gravity** — the stack is shaped around Vercel's platform economics;
  self-hosting is possible but swimming upstream.
- **Young ecosystem risk** — pieces churn fast; what's idiomatic changes year to
  year.
- **Monolith scaling ceiling** — one deployable is a superpower early and a
  constraint when teams and traffic grow.

## Compared to alternatives

|                        | T3 vs alternative                                                                                                                                                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs MERN/PERN**       | The direct successor comparison: types across the boundary, one deployable, server rendering — versus a standalone API usable by any client and more architectural freedom. T3 for product velocity; PERN when the API itself is the product. |
| **vs Rails + Hotwire** | Opposite philosophies reaching for the same small-team leverage: Rails uses server-rendered HTML and convention; T3 uses TypeScript inference and React interactivity. Rails is operationally simpler; T3 is richer client-side.              |
| **vs GraphQL stacks**  | GraphQL types the boundary for _any_ client with a schema and tooling; tRPC types it for TypeScript only with zero schema maintenance. Pick GraphQL when clients multiply.                                                                    |
| **vs Django + htmx**   | The hypermedia alternative: radically less JavaScript, radically less tooling. T3 wins on interactive richness; Django wins on simplicity and the Python ecosystem.                                                                           |

## When to pick it

Pick T3 for new TypeScript-native products with small teams where the web client
is the product and iteration speed is everything. Reconsider when you know a
public API or native mobile clients are imminent, or when operational simplicity
outweighs client-side richness.

## Interview talking points

- Articulate the compile-time/runtime boundary honestly — zod validation at
  trust boundaries is the sophisticated answer.
- Know what you lose: standalone API, MongoDB-style flexibility, deployment
  simplicity.
- Server Components are the expected deep-dive — be able to explain the
  rendering model precisely.
