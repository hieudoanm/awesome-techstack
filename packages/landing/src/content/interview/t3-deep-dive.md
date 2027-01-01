# T3 deep dive

The T3 Stack — Next.js, TypeScript, Tailwind CSS, tRPC and Prisma — popularized
by `create-t3-app` (Theo Browne). Its unifying idea is end-to-end type safety:
the TypeScript compiler knows everything from database schema to API procedure
to React props, so entire classes of integration bugs become compile errors.

## The components

**Next.js** is the React meta-framework that collapses the traditional
two-deployable shape into one: server and client in a single application. Key
concepts: the App Router with React Server Components (components render on the
server by default, shipping no JavaScript for them), `"use client"` boundaries
for interactivity, server actions for mutations, streaming SSR, and file-system
routing.

**TypeScript** is the load-bearing piece — not merely a preference but the
mechanism: every layer's types flow into the next. Interviewers probe generics,
type inference, `zod`-style runtime validation vs compile-time types, and the
limits of type safety at trust boundaries.

**Tailwind CSS** — utility-first styling: composition of single-purpose classes
(`flex items-center gap-2`) directly in markup instead of semantic CSS files.
The interview-worthy insight: colocation beats indirection for component-based
UI, and the design-token constraint system keeps consistency. Critics cite
markup verbosity; the answer is component extraction.

**tRPC** — the signature piece. Instead of documenting a REST API, you write
TypeScript procedures on the server; the client imports the router _type_ (never
the implementation) and calls procedures with full inference: inputs, outputs
and errors are typed end to end without code generation. Underneath it's still
HTTP/JSON — but the contract is the type system itself.

**Prisma** — the ORM: a schema file generates a fully typed client, so database
rows arrive as typed objects. Migrations are generated from schema diffs.
(Drizzle is the popular lighter-weight alternative in modern T3 deployments.)

## How a request flows

1. Next.js renders the route — server components fetch data directly (no API
   round trip) and stream HTML.
2. Interactive client components hydrate at `"use client"` boundaries.
3. A client component calls `trpc.posts.create.useMutation()` — fully typed —
   hitting the tRPC HTTP handler in the same app.
4. The procedure validates input (zod), runs Prisma queries against PostgreSQL,
   returns typed data.
5. Change the database schema → Prisma types change → tRPC procedure types
   change → client calls fail to compile until fixed. That propagation is the
   whole point.

## Key concepts interviewers probe

- **Server Components** — what renders where, why server components can't use
  hooks/state, the serialization boundary, and how this differs from classic SPA
  React.
- **End-to-end type safety mechanics** — how tRPC inference works without
  codegen; why validation (zod) is still needed at runtime since types evaporate
  at the boundary.
- **When NOT to use tRPC** — the moment you need a public API for third parties
  or mobile clients, you need REST/GraphQL anyway.
- **Prisma trade-offs** — type generation convenience vs raw-SQL control,
  migration workflow, connection management in serverless.

## Common interview questions

**Q: What does T3 actually buy you over MERN?** One deployable instead of two,
type safety across the entire boundary instead of undocumented JSON, and server
rendering for performance/SEO. You give up: a standalone API usable by mobile
clients, the unopinionated flexibility of choosing pieces, and MongoDB-style
document storage (T3 is PostgreSQL-shaped by convention).

**Q: Types are compile-time; the network is runtime. How is tRPC "safe"?** Types
constrain what developers write, but input validation (zod schemas) enforces
what actually arrives over the wire. The honest answer: end-to-end types
eliminate contract drift between your own client and server — they don't
validate the outside world.

**Q: Explain Server Components vs the old SPA model.** In SPA React, everything
ships to the browser and renders client-side. With RSC, components render on the
server by default — they can directly access databases, ship zero JS, and stream
— while interactive islands opt in with `"use client"`. The result: less
JavaScript shipped, data fetching colocated with rendering.

## Production concerns

Vercel is the natural host but not required — Node hosting or containers work.
Watch: cold starts in serverless (database connections need pooling care —
Prisma Accelerate or PgBouncer), bundle sizes as client boundaries grow, and the
fact that tRPC locks the API to TypeScript consumers.
