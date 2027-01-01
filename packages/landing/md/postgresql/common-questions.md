# PostgreSQL — common interview questions

**Q: What is MVCC and what does it cost?**
Multiversion concurrency control: transactions see snapshots, writers create new row versions rather than overwriting, so reads never block writes. The cost: dead versions accumulate — vacuum must reclaim them, and table bloat plus transaction ID wraparound are the operational consequences.

**Q: Explain transaction isolation levels.**
Read committed (default): each statement sees committed data as of its start — non-repeatable reads possible. Repeatable read: snapshot fixed per transaction — phantom-free in PostgreSQL's implementation. Serializable: full serializability via predicate locking — anomalies impossible but serialization failures require retry logic. Know which anomalies each level prevents.

**Q: Why is my query doing a sequential scan?**
Investigate with EXPLAIN ANALYZE: missing index, stale statistics misleading the planner, small table where seq scan is genuinely optimal, or index-unsuitable predicates (functions on columns, leading-wildcard LIKE). The answer is rarely "force the index" — it's understanding why the planner chose as it did.

**Q: JSONB or separate columns?**
Columns with constraints and types for anything you query or enforce integrity on; JSONB for genuinely variable-shape attributes. JSONB is indexed (GIN) and queryable, but constraints on relational columns are the correctness backbone. The false dichotomy is the point of the question.

**Q: How does replication work?**
The WAL streams from primary to replicas, which replay it — physical replication gives byte-identical read replicas for scaling reads and failover. Replication lag is the operational watchpoint; synchronous replication trades latency for zero-loss failover.

**Q: Why do connections need pooling?**
Each connection is a forked process with real memory cost — thousands of connections exhaust the server. PgBouncer multiplexes many client connections onto few server ones (transaction pooling mode caveats: prepared statements and session state don't survive). Serverless architectures amplify this problem — the justification for proxies like RDS Proxy.

**Q: When do you partition tables?**
When tables grow to sizes where index maintenance, vacuuming and queries degrade — typically hundreds of millions of rows. Time-series partitioning also enables cheap data lifecycle: drop old partitions instead of mass deletes.

**Q: How does PostgreSQL compare for analytics?**
Row storage is wrong for scanning-aggregation workloads — columnar warehouses (BigQuery, Snowflake, Redshift) are orders of magnitude faster. The standard architecture: PostgreSQL for transactions, CDC/ETL into warehouse for analytics.
