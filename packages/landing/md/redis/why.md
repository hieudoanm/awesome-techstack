# Why Redis? — decision analysis

## Why everyone uses it

Redis is chosen because it's the fastest correct answer to a dozen recurring
problems — caching, sessions, rate limiting, queues, leaderboards — with
operational simplicity rare in infrastructure. It's the most deployed "extra"
data store in the industry: nearly every collection in this dataset that
mentions a data layer includes it.

## Pros

- **Speed** — microsecond operations in memory; often 10-100x faster than
  disk-backed alternatives for its use cases.
- **Data structure richness** — sorted sets, streams, hashes: algorithms that
  would take hundreds of lines elsewhere collapse into a few commands.
- **Atomicity by design** — single-threaded execution means increments, locks
  and list operations are naturally race-free.
- **Operational simplicity** — small, predictable, well-understood; managed
  everywhere.
- **Ecosystem standard** — every framework has first-class Redis integration;
  session/cache abstractions assume it.

## Cons

- **Memory economics** — everything in RAM: dataset size is capped by expensive
  memory, and cost per GB dwarfs disk storage.
- **Not a system of record** — durability is configurable but architecturally
  secondary; treating it as primary storage ends in tears.
- **Single-threaded ceiling** — one core per instance for commands; vertical
  limits per node, horizontal scaling means cluster mode's constraints.
- **The blocking trap** — one O(N) command on big N stalls everything;
  operational discipline required.
- **Cluster complexity** — hash slots, resharding, multi-key restrictions: real
  complexity appears exactly when you scale.

## Compared to alternatives

|                                   | Redis vs alternative                                                                                                                                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs Memcached**                  | Memcached is simpler — pure multithreaded key-value cache. Redis wins on data structures, persistence options, atomic operations; Memcached survives where raw simplicity and multithreading of pure caching matter. |
| **vs Valkey/Dragonfly**           | The forks/successors: Valkey (Linux Foundation, post-license-change community fork) and Dragonfly (multithreaded modern rewrite). The migration watchpoint — Redis Ltd's license change is reshaping this space.     |
| **vs Kafka/queues for messaging** | Redis Streams/queues handle modest messaging beautifully; they don't offer Kafka's retention, replay and scale. Right-sized simplicity vs streaming platform.                                                        |
| **vs database caching layers**    | Managed database caches are narrower; Redis's flexibility is the win — it's a toolkit, not a cache appliance.                                                                                                        |

## When to pick it

Default answer for caching layers, session stores, rate limiting, ephemeral
coordination and moderate-scale queuing in nearly any architecture. Look
elsewhere for durable primary storage or massive-scale streaming.

## Interview talking points

- Data-structure-to-problem mapping is the fluency demonstration — sorted sets
  especially.
- Cache invalidation honesty: stampedes, penetration, hot keys — the operational
  depth questions.
- Know the license-change landscape (Valkey) — shows you're current on where
  this ecosystem is actually heading.
