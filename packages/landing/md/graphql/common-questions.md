# GraphQL — common interview questions

**Q: GraphQL vs REST?** REST exposes fixed resources over HTTP verbs with
per-endpoint shapes; GraphQL exposes a typed graph where clients compose exactly
the fields they need in one request. REST wins caching and simplicity; GraphQL
wins client flexibility and relational fetching. Most production estates use
both.

**Q: Explain the N+1 problem and its fix.** A query requesting 100 users and
their posts fires 1 + 100 queries with naive resolvers — one per user's posts
field. DataLoader batches same-tick resolver calls into single queries keyed by
ID and caches per request. Without it, GraphQL performance collapses under
relational nesting.

**Q: How do you prevent abusive queries?** Depth limiting, query cost/complexity
analysis, timeouts, and persisted queries (allowlisted hashes in production).
Unlike REST, any client can craft arbitrarily expensive queries — unprotected
GraphQL endpoints are denial-of-service vectors.

**Q: How does schema evolution work?** Additive only: new fields and types
freely, deprecate old ones with @deprecated — never remove while clients use
them. No versioned endpoints. Breaking changes require coordinated migration
windows tracked through usage analytics.

**Q: How is caching handled?** Not through HTTP — single-endpoint POST defeats
it. Client normalized caches (Apollo/Relay) key entities by type+id and update
them across queries. Server side: response caching behind persisted queries, or
resolver-level caching.

**Q: What is federation?** Composing independently owned subgraphs into one
supergraph: each service owns its types, the gateway composes and plans
cross-service execution, entities resolve across boundaries by key. The answer
to scaling GraphQL across microservice teams — at the cost of distributed-system
complexity.

**Q: When would you choose tRPC instead?** TypeScript end-to-end monorepos with
no external clients: tRPC infers types straight from server procedures — no
schema, no codegen, no graph complexity. The moment you need multiple languages,
public APIs, or heterogeneous clients, GraphQL's explicit contract earns its
cost.
