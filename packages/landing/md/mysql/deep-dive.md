# MySQL deep dive

MySQL is the relational database of the web generation — the M in LAMP, the
backing store behind early Facebook, Twitter, YouTube (via Vitess) and much of
the internet's first scaling wave. Its identity: simple, fast, operationally
battle-tested at enormous scale.

## InnoDB — the engine that matters

Modern MySQL means InnoDB (the older MyISAM — no transactions, table-level
locking — is legacy trivia worth recognizing):

- **Clustered primary key** — the table data IS the primary-key B-tree: rows
  physically ordered by PK. Consequences: surrogate auto-increment keys keep
  inserts append-fast; random UUIDs fragment. Secondary indexes reference the PK
  — wide primary keys inflate every index.
- **Transactions and isolation** — repeatable read is MySQL's default (unlike
  PostgreSQL's read committed), implemented with MVCC; next-key locking prevents
  phantoms.
- **Undo/redo logs** — MVCC versioning and crash recovery; long-running
  transactions bloat the undo space and stall purge — the classic operational
  failure.

## Replication — MySQL's superpower historically

MySQL replication is simple, mature and everywhere: binary log (binlog)
streaming from primary to replicas. Statement-based vs row-based formats,
semi-sync options, replication lag monitoring, GTIDs for failover sanity. Read
scaling through replicas is the canonical web-scale pattern — and binlog is also
the CDC foundation feeding modern data pipelines. Group replication/InnoDB
Cluster and Galera address multi-primary HA with their own trade-offs.

## The dialect and strictness story

MySQL historically tolerated bad data (silent truncation, zero dates) — strict
SQL mode fixed defaults in modern versions, but the reputation lives in every
MySQL-vs-PostgreSQL comparison. Know the dialect specifics: `AUTO_INCREMENT` vs
sequences, backtick quoting, `LIMIT` pagination, the utf8-vs-utf8mb4 trap (utf8
was never real UTF-8!).

## Web-scale evidence

The biggest proof points are architectural: Facebook scaled MySQL into one of
the largest deployments on earth through operational discipline; YouTube built
Vitess (open-source sharding middleware in Go) rather than leave it; Twitter
layered Manhattan over it. The lesson interviews reward: MySQL's ceiling is
extremely high when you treat scaling as architecture rather than database
feature — sharding, caching layers, and discipline.
