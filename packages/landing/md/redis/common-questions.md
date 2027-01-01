# Redis — common interview questions

**Q: Why is Redis so fast?** In-memory data, single-threaded execution (no
locking), efficient data structures in C, and simple protocols. The single
thread is a feature: atomic operations without coordination cost — though it
means one slow command blocks all others.

**Q: Design a rate limiter.** The classic sorted-set sliding window: ZADD
timestamped entries per user, ZREMRANGEBYSCORE to drop expired, ZCARD to count —
atomically in a Lua script. Alternatives: fixed-window counters with INCR+EXPIRE
(boundary bursts) or token buckets. Know the sliding-vs-fixed trade-off.

**Q: Cache-aside — walk through it.** Read: check cache → hit returns; miss
reads database, populates cache with TTL. Write: update database, invalidate
cache. Failure modes: stampedes on hot-key expiry (mitigate with request
coalescing or jittered TTLs), penetration from querying nonexistent keys
(null-cache or bloom filters).

**Q: How do distributed locks work in Redis?** SET key token NX PX timeout —
unique token, set-if-absent, with expiry. Release must verify the token via Lua
script (check-and-delete atomically) or you delete someone else's lock. Redlock
extends across independent nodes — contested by distributed-systems experts (the
Kleppmann debate); know the honest caveats.

**Q: RDB vs AOF?** RDB: compact snapshots, fast restarts, loss up to snapshot
interval — good for backups. AOF: operation log, up-to-the-second durability
(fsync policy tunable), larger and slower to replay — good for durability.
Production often runs both.

**Q: What happens when memory fills?** Eviction policies: LRU/LFU variants,
TTL-based, or no-eviction errors. Choosing correctly is an interview favorite:
cache workloads want allkeys-lru; session/queue data mixed with cache demands
care about what may be evicted.

**Q: Cluster mode — what's the catch?** 16,384 hash slots distributed across
nodes; keys slot by hash of their (hashtag-able) name. Multi-key operations,
transactions and Lua scripts only work within one slot — hashtag keys
deliberately when you need atomicity across them. Resharding migrates slots
online.
