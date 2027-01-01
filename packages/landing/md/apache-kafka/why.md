# Why Kafka? — decision analysis

## Why organizations choose it

Kafka is chosen when data must move reliably between many systems at scale:
event-driven microservices, change data capture, streaming analytics, activity
tracking, log aggregation. The decoupling is the point — producers write once,
any number of consumers read independently, at their own pace, even replaying
history.

## Pros

- **Decoupling at scale** — producers and consumers evolve independently; new
  consumers onboard without producer changes.
- **Replay and durability** — the retained log means recovering from consumer
  bugs by reprocessing, bootstrapping new systems from history, and
  auditability.
- **Massive throughput** — sequential I/O and partitioning scale linearly:
  millions of events per second per cluster.
- **Ecosystem gravity** — Connect, Streams, Flink integration, Schema Registry,
  managed offerings everywhere (MSK, Confluent).
- **Ordering where it matters** — per-partition ordering with key affinity
  satisfies most real ordering needs.

## Cons

- **Operational complexity** — brokers, partition leadership, rebalancing,
  retention tuning: Kafka is a distributed system you must actually operate
  (managed clouds mitigate, not eliminate).
- **Not a queue** — no per-message acknowledgement, no simple retry/DLQ
  semantics, no easy per-message ordering across keys; teams expecting queue
  semantics build pain.
- **Consumer lag and rebalancing** — operational tax: lag monitoring is
  mandatory, rebalances stall processing, stateful stream processing adds
  state-store complexity.
- **Cost at scale** — replication multiplies storage and network; high-volume
  Kafka estates are significant budget items.
- **Exactly-once is narrow** — true end-to-end exactly-once across external
  systems requires careful transactional design; naive deployments are
  at-least-once with duplicate handling on you.

## Compared to alternatives

|                                   | Kafka vs alternative                                                                                                                                                                                                                                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs RabbitMQ**                   | RabbitMQ is a real message broker: routing flexibility, per-message acks, TTLs, DLQs — for task queues and command messaging. Kafka is a log: replay, scale, streaming. They solve different problems; choosing between them is an architecture question, not a brand one. |
| **vs Pulsar**                     | Pulsar offers tiered storage and multi-tenancy advantages with similar semantics; Kafka's ecosystem dominance usually decides it anyway.                                                                                                                                   |
| **vs cloud queues (SQS/Pub/Sub)** | Cloud queues are operation-free for simple decoupling; Kafka wins when replay, ordering-at-scale, stream processing or data-integration depth matter. Many organizations run both.                                                                                         |
| **vs event streaming on Kinesis** | Same-idea AWS service, less ecosystem. Kafka's portability and tooling usually outweigh marginal operational savings.                                                                                                                                                      |

## When to pick it

Pick Kafka for event-driven architectures at meaningful scale, data integration
pipelines, streaming analytics, and any system needing durable replayable event
history. For simple task queues or small-scale messaging, lighter brokers or
cloud queues are cheaper and simpler.

## Interview talking points

- The log-not-queue articulation is the foundational sophistication signal.
- Delivery semantics honesty: most real systems are at-least-once; idempotent
  consumers are the practical answer.
- Partition-key design questions are the common case-study — practice reasoning
  about ordering vs parallelism trade-offs.
