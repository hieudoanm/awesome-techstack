# Why PostgreSQL? — decision analysis

## Why teams choose it

PostgreSQL became the default because it's correct, capable and free — the
database you don't regret. The modern consensus visible across these collections
(Linear, Supabase built entirely on it, Mollie, the neobanks): start with
PostgreSQL, and only leave it for components where the fit is genuinely wrong.

## Pros

- **Correctness culture** — strict standards compliance, strong data integrity,
  rich constraint system: the database as guardian of correctness.
- **Extensibility absorption** — JSONB, full-text, PostGIS, pgvector: one
  database serving many specialized needs reduces operational surface.
- **MVCC concurrency** — readers and writers don't block each other; predictable
  behavior under load.
- **Ecosystem and operations maturity** — every cloud hosts it managed, every
  ORM supports it best, endless expertise available.
- **Free and open** — no licensing math, no vendor leverage; cost scales with
  infrastructure only.

## Cons

- **Vertical-first scaling** — write scaling beyond one primary is real
  engineering (sharding, Citus); not invisible like some distributed systems
  claim.
- **Connection model** — process-per-connection is heavyweight; connection
  pooling (PgBouncer) is mandatory at scale, and serverless architectures fight
  it.
- **Vacuum operational tax** — autovacuum misconfiguration causes bloat and the
  dreaded transaction-wraparound scenarios; it requires understanding.
- **Upgrade and migration gravity** — major-version upgrades are projects;
  logical replication improves but doesn't eliminate this.
- **Not analytical** — row-oriented storage loses badly to columnar warehouses
  for analytics; the warehouse pair (BigQuery/Snowflake/Redshift) remains
  necessary at scale.

## Compared to alternatives

|                                              | PostgreSQL vs alternative                                                                                                                                                                                                                             |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs MySQL**                                 | The classic fork. PostgreSQL wins on correctness strictness, feature depth, extensibility; MySQL wins on operational simplicity at huge scale, read-heavy replication maturity, and inertia in web-scale companies. Greenfield consensus: PostgreSQL. |
| **vs MongoDB**                               | Document flexibility vs relational correctness — with JSONB collapsing most of the gap. Modern answer: PostgreSQL unless the document case is genuinely dominant.                                                                                     |
| **vs distributed SQL (CockroachDB/Spanner)** | Distributed SQL offers horizontal write scaling with PostgreSQL-ish semantics at operational/license cost — the answer when write scale genuinely exceeds one primary, which is rarer than people think.                                              |
| **vs DynamoDB**                              | Serverless key-value scale vs relational depth. DynamoDB for internet-scale simple access patterns; PostgreSQL for everything relational — most companies actually run both.                                                                          |

## When to pick it

Default pick for almost any new application's primary datastore. Deviations need
justification: extreme write scale, pure-document domains, or analytics — and
even then, often PostgreSQL plus one companion rather than instead of.

## Interview talking points

- "The database you don't regret" — be able to defend defaulting to it and
  articulate the exceptions precisely.
- MVCC and vacuum knowledge separates operators from users.
- The pgvector/JSONB absorption story demonstrates currency with where the
  industry actually is.
