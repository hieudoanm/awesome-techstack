# Apache Kafka — common interview questions

**Q: Kafka vs a traditional message queue?**
Queues track consumption per message and delete after acknowledgement; Kafka is a durable ordered log where consumers track their own offsets. Consequences: replay is natural, multiple consumer groups read independently, retention is time-based not consumption-based — storage and transport unified.

**Q: Explain partitions and consumer groups.**
Topics split into partitions — the parallelism unit. Within a consumer group, each partition assigns to exactly one consumer; consumers count beyond partition count idle. Two independent groups each read everything. Ordering guarantees hold per-partition only.

**Q: What are the delivery semantics really?**
At-most-once (commit before processing — loss possible), at-least-once (process before commit — duplicates possible), exactly-once (transactional produce-consume-produce chains within Kafka). In practice: assume duplicates, build idempotent consumers — dedupe by key, upsert semantics, or transactional outbox patterns.

**Q: What happens during a rebalance?**
Group membership changes (deploy, crash, scaling) trigger partition reassignment — processing pauses during the rebalance. Excessive rebalancing (session timeouts, slow processing exceeding `max.poll.interval.ms`) is the classic operational fire. Static group membership and cooperative rebalancing mitigate it.

**Q: How do you guarantee ordering for a user's events?**
Key every event by user ID — same key hashes to the same partition, and partition order is guaranteed. The trade: hot keys create imbalanced partitions, and parallelism caps at partition count.

**Q: Why can't you decrease partition count?**
Data distribution is baked into written partitions — removing them would orphan or reshuffle existing data. Partitions are effectively permanent: over-provisioning early is a lasting mistake.

**Q: What is consumer lag and why does it matter?**
The gap between the latest produced offset and the consumer's position — the fundamental health metric. Growing lag means consumers are dying or too slow; it's the primary alerting signal for every Kafka deployment.

**Q: When would you use compacted topics?**
Keyed state where only latest-value-per-key matters — changelog streams, configuration, user profiles. Compaction retains the newest record per key indefinitely while discarding superseded ones — the foundation of Kafka-as-state-store patterns.
