# Apache Kafka deep dive

Kafka is the distributed event-streaming backbone of modern data infrastructure
— a durable, replicated, ordered log that decouples producers from consumers.
Originally LinkedIn's pipe for activity data, it became the industry's central
nervous system: trillions of messages a day at Walmart, hundreds of clusters at
Datadog.

## The core abstraction: the log

Kafka's genius is reframing messaging as a **distributed commit log**: an
append-only, immutable sequence of records, partitioned across brokers.
Everything follows from this:

- **Topics and partitions** — topics are logical streams split into partitions;
  each partition is an ordered log on a broker. Partition count is the unit of
  parallelism and ordering scope: ordering is guaranteed within a partition,
  never across them.
- **Offsets** — positions in the log. Consumers track their own position —
  brokers don't track what you've read. This inversion (vs traditional queues)
  is why replay, multiple independent consumers, and huge scale are possible.
- **Retention** — records persist by time/size or compaction, regardless of
  consumption. Kafka is storage, not just transport: you can re-read history,
  rebuild state, onboard new consumers to full history.
- **Replication** — partitions replicate across brokers with a leader handling
  reads/writes; ISR (in-sync replicas) semantics define durability guarantees.

## Producers, consumers and semantics

- **Producer choices** — acks levels (0/1/all), batching and linger trade
  latency for throughput, idempotent producers and transactions for exactly-once
  chains.
- **Consumer groups** — the scaling primitive: partitions distribute across
  group members, each partition consumed by exactly one member per group.
  Rebalancing on membership change is the operational pain every Kafka operator
  knows.
- **Delivery semantics** — at-most-once, at-least-once (the default reality:
  duplicates happen, consumers must be idempotent), exactly-once (achievable
  within Kafka's transactional scope, not universally). This is THE interview
  framework.

## Keys and ordering

The partition key decision shapes everything: same-key events land in the same
partition in order. User events keyed by user ID, orders by order ID — data
locality and ordering are your design choice. Hot keys create skewed partitions;
more partitions than needed is permanent (you can't reduce them).

## The ecosystem

- **Kafka Connect** — declarative source/sink integration with databases and
  systems.
- **Kafka Streams / Flink** — stream processing: stateful transformations,
  joins, windows, aggregations over the log.
- **Schema Registry** — Avro/Protobuf/JSON-Schema contracts with compatibility
  enforcement — how organizations keep thousands of producers/consumers
  coherent.
- **KRaft** — post-ZooKeeper metadata management, a major operational
  simplification.

## Mental model summary

Kafka is not a message queue — it's a distributed log with queue-like
consumption patterns. The log-centric view explains everything: retention,
replay, consumer groups, exactly-once scope, and why it became the foundation
for event-driven architectures, CDC pipelines, and stream processing.
