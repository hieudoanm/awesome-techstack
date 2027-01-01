# Why GraphQL? — decision analysis

## Why teams choose it

GraphQL is chosen when frontend iteration speed and multi-client flexibility
dominate: one API serving web, iOS and Android with divergent data needs,
eliminating over-fetching/under-fetching and the endpoint-per-screen backlog.

## Pros

- **Client-driven data fetching** — frontends ship without backend changes for
  most data-shape evolution.
- **One round trip** — deeply nested relational data in a single request: the
  mobile-origin use case.
- **Typed self-documenting contract** — introspection, codegen end-to-end types,
  schema as shared language.
- **Additive evolution** — deprecate rather than version; no v2 endpoints.
- **Ecosystem maturity** — Apollo, Relay, urql, GraphQL Yoga, federation
  tooling.

## Cons

- **N+1 and resolver complexity** — performance correctness is opt-in
  engineering (DataLoader discipline), not default behavior.
- **Caching penalty** — HTTP caching infrastructure becomes useless; client
  normalized caches are complex machinery.
- **Security surface** — query cost attacks require depth/cost limiting and
  persisted queries; REST gets more for free.
- **Schema governance at scale** — many teams contributing to one graph requires
  federation machinery and process.
- **Sometimes a poor fit** — simple CRUD APIs gain little; file upload/download
  is awkward; server-to-server rarely benefits.

## Compared to alternatives

|             | GraphQL vs alternative                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs REST** | REST wins simplicity, HTTP caching, operational familiarity. GraphQL wins client flexibility and relational fetching. Most large estates run both — the honest answer.          |
| **vs tRPC** | tRPC (T3 stack) gives end-to-end typesafety with zero schema for TypeScript-only monorepos — strictly simpler, but no multi-language, no public API story, no client diversity. |
| **vs gRPC** | gRPC is contract-first server-to-server RPC with protobuf efficiency — internal microservices, not client-facing product APIs. Different problem.                               |

## When to pick it

Diverse clients over shared relational domains, product teams iterating fast on
data shapes, federating many backend services behind one graph. Skip for simple
CRUD, CDN-cacheable public content, or small teams who'd pay the complexity tax
without harvesting the benefits.

## Interview talking points

- N+1/DataLoader fluency is the expected depth signal.
- The honest REST coexistence position beats religious advocacy.
- Know when tRPC beats it (TypeScript-internal) — shows current ecosystem
  awareness.
