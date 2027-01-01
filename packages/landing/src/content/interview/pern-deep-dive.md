# PERN deep dive

PostgreSQL, Express.js, React and Node.js — MERN with a relational database.
Everything from the MERN deep dive about Express, React and Node applies
unchanged; the difference is the data layer, and it is a big one.

## The components

**PostgreSQL** is a relational database — and for most teams the correct
default. Core concepts interviewers probe:

- **Relational modeling** — normalized tables, foreign keys, joins; schema is
  enforced by the database itself, not by convention.
- **Transactions and ACID** — multi-statement units of work with atomic commit;
  isolation levels (read committed default, repeatable read, serializable) and
  the anomalies each prevents.
- **Indexing** — B-tree default, plus GIN/GiST for full-text and JSONB; partial
  and composite indexes; how `EXPLAIN` reads a query plan.
- **JSONB** — PostgreSQL's answer to MongoDB: indexed, queryable document
  columns inside a relational schema — often the correct answer to "we need some
  flexibility."
- **Constraints as correctness** — `NOT NULL`, `UNIQUE`, foreign keys, check
  constraints: the database as the last line of data integrity.

**Express.js / React / Node.js** — see the MERN deep dive. The only delta: the
API layer now talks SQL — via raw `pg` driver queries, a query builder like
Knex/Kysely, or an ORM like Prisma/Drizzle.

## How a request flows

Browser React bundle → fetch to Express API → middleware auth/validation →
handler runs parameterized SQL through a data layer (`SELECT ... WHERE id = $1`
— never string interpolation) → rows map to JSON explicitly in application code
→ React renders.

Note the extra step versus MERN: rows are not documents. There is always a
mapping decision — return rows flat, nest them into aggregates in SQL with
`json_agg`, or shape them in JavaScript.

## Key concepts interviewers probe

- **N+1 queries** — the classic relational API bug: fetching a list then
  querying details per item. Solutions: joins, `IN` batching, or DataLoader.
- **Transactions across multiple writes** — e.g. transferring money: both
  updates in one transaction or neither happens.
- **Migration discipline** — schema changes are explicit, versioned migrations
  (unlike MongoDB's implicit drift). Zero-downtime migration patterns:
  expand-migrate-contract.
- **SQL injection** — parameterized queries always; this is why interpolation of
  user input into SQL strings is a career-ending bug.
- **Connection pooling** — `pg` pools, PgBouncer at scale, why serverless +
  Postgres needs special care.

## Common interview questions

**Q: PostgreSQL vs MongoDB — defend a choice.** Default to PostgreSQL: most
domains are relational, constraints enforce correctness, joins are efficient,
JSONB covers genuinely document-shaped corners. Choose MongoDB for genuinely
document-shaped data with high write volume and few cross-entity relationships —
content catalogs, event payloads, user-generated objects.

**Q: Design the schema for X.** The canonical PERN interview exercise — expect
normalization questions, foreign keys, index choices, and how you'd query it.
Practice: users/posts/comments, orders/payments, multi-tenant designs.

**Q: What is the N+1 problem and how do you find it?** One query for the parent
list plus N queries for children — visible in query logs and APM traces as
repeated identical statements. Fix with joins, batch loading, or eager loading
in the ORM.

## Production concerns

PostgreSQL scales reads with read replicas and connections with PgBouncer;
vertical scaling carries further than people expect. Writes scale by careful
indexing, partitioning, and only eventually sharding (Citus, or
application-level). The rest of the production shape matches MERN: stateless
Node APIs, CDN-served React bundle.
