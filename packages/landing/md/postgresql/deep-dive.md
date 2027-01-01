# PostgreSQL deep dive

PostgreSQL is the world's most respected open-source relational database —
standards-compliant, extensible, and the modern default choice for new
applications. Its reputation: correct first, fast second, and surprisingly
capable of eating specialized databases' use cases.

## The relational core and MVCC

PostgreSQL implements concurrency through **multiversion concurrency control**:
readers never block writers and writers never block readers, because
transactions see consistent snapshots while row versions accumulate. The
implications that matter operationally:

- **Vacuum** — dead row versions must be reclaimed; autovacuum tuning is core
  operational knowledge, and table bloat is the classic PostgreSQL operations
  problem.
- **Transaction isolation** — read committed (default), repeatable read,
  serializable: know which anomalies each prevents (non-repeatable reads,
  phantoms, serialization anomalies) — this is the heart of database interview
  depth.
- **Write-ahead logging** — durability through the WAL: changes flush to the log
  before data pages. WAL is also the foundation of replication and point-in-time
  recovery.

## Indexing and the query planner

PostgreSQL is only as fast as its indexes and statistics:

- **B-tree** default; **GIN/GiST** for composite types (arrays, JSONB,
  full-text); **BRIN** for huge naturally-ordered tables; **partial** and
  **covering** indexes for surgical optimization.
- **The planner** — cost-based optimization over table statistics.
  `EXPLAIN ANALYZE` literacy is the practical superpower: seq scan vs index
  scan, row estimate misjudgments (stale statistics!), join strategies (nested
  loop/hash/merge).
- **N+1 in application code** — no database can save you from application-level
  query multiplication; the interaction with ORMs is where most real-world
  performance is lost.

## Beyond relational: the extensibility story

PostgreSQL's second superpower is absorption of specialized use cases: **JSONB**
(indexed document storage — the MongoDB counter-argument), full-text search,
**PostGIS** (the geospatial standard), **pgvector** (the AI-era embedding store
— Linear's collection shows exactly this), time-series (TimescaleDB),
partitioning for huge tables. The interview-worthy insight: PostgreSQL plus
extensions often replaces three specialized databases with one operationally
simpler system.

## Replication and scaling

Streaming replication (physical, WAL-based) for read replicas and HA; logical
replication for selective/upgrade scenarios. Scaling reads is a solved problem;
scaling writes means connection discipline (PgBouncer — mandatory at scale since
each connection is a process), partitioning, and eventually application-level
sharding or Citus. Managed offerings (RDS/Aurora/Cloud SQL) dominate production
reality.
