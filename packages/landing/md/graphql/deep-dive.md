# GraphQL deep dive

GraphQL is a query language and runtime for APIs — clients describe exactly the
data they need in one request, and the server returns exactly that shape. Born
at Facebook for mobile news-feed efficiency, it became the alternative axis to
REST for client-driven APIs.

## The core mechanics

- **Schema-first** — a typed schema (types, queries, mutations, subscriptions)
  is the contract; introspection makes APIs self-documenting and powers tooling.
- **Resolvers** — functions resolving each field; the execution engine walks the
  query tree calling resolvers, which is where both the power and the danger
  live.
- **The N+1 problem** — naive resolvers fire a database query per object per
  field. The canonical fix is **DataLoader**: batching and caching per-request.
  This is THE GraphQL interview topic.
- **Mutations and subscriptions** — writes and real-time streams over the same
  type system.

## Schema design and evolution

GraphQL evolves by addition — deprecate fields, never break. That inversion of
REST's versioning is a genuine advantage but demands discipline. Key design
decisions: nullable-by-default trade-offs, pagination (cursor-based connections
— Relay spec), error handling (partial data with errors array vs HTTP status
codes), and the tension between graph purity and exposing domain-shaped
convenience fields.

## The operational layer

- **Persisted queries and allowlists** — security against abusive query cost;
  unbounded query depth/complexity is a denial-of-service vector, so cost
  analysis and depth limiting are production requirements.
- **Federation** — composing multiple subgraphs into one supergraph (Apollo
  Federation) — the microservices answer, with entity resolution across service
  boundaries.
- **Caching** — harder than REST's HTTP caching because everything is POST to
  one endpoint; client-side normalized caches (Apollo/Relay/urql) do the heavy
  lifting.

## When it fits

Product APIs with diverse clients, deeply relational data, rapid frontend
iteration. Less fit: simple CRUD, file transfers, server-to-server, public APIs
where HTTP caching matters.
