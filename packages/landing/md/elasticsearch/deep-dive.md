# Elasticsearch deep dive

Elasticsearch is the distributed search and analytics engine built on Lucene —
the answer when queries go beyond exact-match lookups into relevance-ranked
full-text search, fuzzy matching, and log-scale aggregations. It powers search
at Tinder (recommendations!), the Guardian, GitHub-scale code search, and most
log-observability stacks on earth.

## Lucene underneath: the inverted index

The foundational data structure is the **inverted index**: terms → document
lists, built by analysis pipelines. Text analysis — tokenization, lowercasing,
stemming, stop words — happens at index time AND query time, and understanding
this pipeline is the difference between search that works and search that
mystifies. Relevance scoring (BM25) ranks by term frequency, inverse document
frequency and field-length norms — tunable, not magical.

**Documents and shards**: indices partition into shards (Lucene instances),
distributed across nodes with replicas. Shard count is set at index creation and
expensive to change — the irreversible-decision parallel to Kafka partitions.
Segment merges, refresh intervals (near-real-time, not real-time!), and the
write-then-search visibility lag are operational fundamentals.

## Query DSL — the two contexts

The essential distinction interviews probe:

- **Query context** — relevance-scored: how well does this document match?
  (full-text search)
- **Filter context** — binary yes/no, cacheable, no scoring: status = published,
  date in range. (fast, exact)

Composing them — bool queries with must/filter/should/must_not — is the daily
grammar. Beyond: term vs match queries (exact vs analyzed — the classic beginner
bug), aggregations (the analytics engine: metrics, buckets, nested pipelines
rivaling SQL GROUP BY at scale).

## The operational reality — where Elasticsearch hurts

Elasticsearch is famously powerful and famously demanding:

- **Memory and heap tuning** — Lucene relies on filesystem cache; JVM heap
  sizing rules (half RAM, capped ~30GB) are operational law.
- **Shard discipline** — too many small shards is the classic cluster killer;
  sizing is a real engineering exercise.
- **Cluster state** — yellow/red health, unassigned shards, split-brain
  avoidance through proper master election settings.
- **The ELK shape** — Logstash/Beats ingestion → Elasticsearch → Kibana
  visualization: the observability standard, and what most deployments actually
  look like.

## Not a database — the critical caveat

Elasticsearch is a search engine, not a system of record: near-real-time
visibility, no transactional integrity, occasional document loss scenarios
historically. The canonical architecture: PostgreSQL/MySQL/MongoDB as source of
truth, Elasticsearch denormalized for search — kept in sync via CDC or
application-level dual writes (with all the consistency pain that implies).
