# Redis deep dive

Redis is the in-memory data structure store that became the universal sidecar —
cache, session store, rate limiter, queue, leaderboard, pub/sub bus.
Single-digit microsecond operations in memory, with enough durability options to
stretch beyond pure caching. Its data-structure richness is what separates it
from a plain key-value cache.

## The data structures — the actual product

Redis mastery is knowing which structure solves which problem:

- **Strings** — the plain cache, counters (INCR is atomic — the rate-limiter
  primitive), distributed locks.
- **Hashes** — object-shaped data: field-level access without deserializing
  blobs.
- **Lists** — simple queues (LPUSH/BRPOP — blocking pops make worker queues
  trivial).
- **Sets/Sorted sets** — membership, uniqueness, intersections; sorted sets are
  the leaderboard/rate-limiter-window/time-series primitive — ZADD/ZRANGEBYSCORE
  power sliding-window algorithms everywhere.
- **Streams** — append-only consumer-group-capable event log: Kafka-lite inside
  Redis.
- **Pub/Sub** — fire-and-forget messaging (no persistence — the honest
  limitation).

## The single-threaded model

Redis executes commands on one thread (mostly) — which is why it's so fast and
predictable: no lock contention, every operation is atomic, complexity is
O-what-the-docs-say. The operational consequence: one slow command (KEYS on big
instances, giant SMEMBERS) blocks everything. SCAN-not-KEYS and big-key
discipline are operational law.

## Persistence and durability

- **RDB snapshots** — point-in-time forks, compact, fast restarts, some loss
  window.
- **AOF** — append-only log of operations: better durability, larger, rewrite
  management.
- **The honest position** — Redis is not your system of record; durability is
  configurable but the design center is fast-and-rebuildable. Interviews probe
  whether you'd store critical state in it (answer: only with eyes open).

## The architecture patterns that matter

- **Cache-aside** — read-through-check-cache, populate-on-miss,
  invalidate-on-write: the dominant pattern, with TTLs as the correctness escape
  valve.
- **Cache invalidation honesty** — the hard problems: stampede protection
  (request coalescing), hot keys, cache penetration (null-caching, bloom
  filters).
- **Distributed locking** — SET NX PX with unique tokens and careful release —
  plus knowing Redlock's contested status.
- **Cluster mode** — hash slots across nodes for horizontal scaling; multi-key
  operations must share a slot (hashtags) — real constraint awareness.
