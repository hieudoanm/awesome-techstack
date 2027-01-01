# MongoDB deep dive

MongoDB is the leading document database — JSON-shaped storage that traded
relational rigor for developer ergonomics and horizontal scaling design. Its
document model matches how application code actually thinks about objects, which
is why it became the M in every JavaScript acronym stack.

## The document model — the whole game

Data stores as BSON documents in collections — no enforced schema at the
database level. The central design skill is **embedding vs referencing**:

- **Embed** what you read together and what has bounded growth — a post with its
  few hundred comments, a user with their addresses. One read returns
  everything; atomicity within a document is free.
- **Reference** relationships that are many-to-many, unbounded, or independently
  accessed — comments referencing authors, not embedding them.

"Schemaless" is a misnomer interviews test: the schema lives in application
code, and validation rules (JSON Schema validators) exist in-database. The
honest frame: schema flexibility is a development-velocity feature with a
data-governance cost.

## Querying and indexing

Rich query language over document structure; indexes are B-trees much like
relational, plus compound, multikey (arrays), text, geospatial and TTL indexes.
**The aggregation pipeline** is the analytics layer: staged transformations
($match → $group → $project) — powerful but conventionally slower than
equivalent relational joins at scale. The ESR rule (equality, sort, range)
governs compound index ordering — classic interview material.

## The scaling architecture — where MongoDB was genuinely ahead

MongoDB was designed for horizontal scale from the start:

- **Replica sets** — automatic failover with elections; read preference tuning
  trades consistency for read scale.
- **Sharding** — native horizontal partitioning: a shard key routes documents
  across shards. Shard key choice is THE irreversible decision — cardinality,
  distribution, query patterns. The parallel to Kafka partition keys is worth
  knowing.
- **Transactions** — multi-document ACID arrived in 4.0, eroding the traditional
  relational advantage, though cross-shard transactions carry cost.

## When the model shines and breaks

Document-shape-fit domains: catalogs, content management, user profiles, event
payloads, product data with variable attributes. Where it breaks: highly
relational data modeled as documents forcing client-side joins, heavy
aggregation workloads, and teams that chose it for the wrong reasons (hype,
avoiding schema design) and rediscovered why constraints exist.
