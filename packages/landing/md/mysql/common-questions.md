# MySQL — common interview questions

**Q: InnoDB vs MyISAM?**
InnoDB: transactions, row-level locking, MVCC, foreign keys, crash recovery — the modern default since forever. MyISAM: table locks, no transactions, fast for narrow legacy uses — recognize it as legacy, not a choice.

**Q: What does clustered primary key mean?**
In InnoDB the table data is physically organized as the primary key's B-tree — rows live in PK order. Consequences: PK lookups are the fastest possible path, monotonic keys (auto-increment) keep inserts sequential and compact, random keys (UUIDs) fragment pages and inflate every secondary index (which references the PK).

**Q: How does replication work?**
The primary writes changes to the binary log; replicas pull and replay binlog events — asynchronous by default, so lag exists. Row-based replication is the correct modern format. GTIDs make failover tractable. Replicas scale reads; writes always hit the primary.

**Q: Default isolation level and its implications?**
Repeatable read — transactions see a consistent snapshot throughout, with next-key locking preventing phantoms. Contrast PostgreSQL's read-committed default. The practical interview point: long transactions pin undo history and degrade the whole system.

**Q: utf8 vs utf8mb4?**
MySQL's `utf8` is a three-byte impostor that can't store emoji or 4-byte characters — the silent data corruption trap. `utf8mb4` is real UTF-8 and the correct default. A classic trivia question that exposes real production scars.

**Q: How do you scale MySQL writes?**
Single-primary is the ceiling — beyond it: vertical scaling first, then sharding. Application-level sharding or Vitess middleware splits data across clusters by key. The discipline-heavy alternatives (multi-primary/Galera) trade write conflicts complexity. This is THE MySQL scaling question.

**Q: EXPLAIN — what do you look for?**
Access type (const/ref/range/index/ALL — ALL full scans are the red flag), key chosen, rows estimated vs actual, filesort/temporary table warnings. Composite index leftmost-prefix behavior is the follow-up: index (a,b,c) serves queries on a, a+b, a+b+c — not b or c alone.
