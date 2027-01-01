# Why Elasticsearch? — decision analysis

## Why teams choose it

Elasticsearch is chosen when search becomes a product feature — relevance-ranked
full-text, faceted filtering, fuzzy matching — or when log/telemetry volumes
demand purpose-built analytics. Relational databases can do LIKE queries; they
cannot do search. The ELK stack made it the observability default on top.

## Pros

- **Best-in-class full-text search** — relevance scoring, analyzers per
  language, fuzzy/typo tolerance, suggestions: decades of Lucene refinement.
- **Distributed by design** — horizontal scaling of data and queries across
  shards; billions of documents are routine.
- **Aggregations at scale** — analytics over massive datasets in real time: the
  observability use case that built ELK.
- **Ecosystem completeness** — Beats/Logstash/Kibana, language clients
  everywhere, managed offerings (Elastic Cloud, OpenSearch on AWS).
- **Proven at scale** — the evidence across collections: Tinder's
  recommendations, chess platforms, SoundCloud, Zalando-scale deployments.

## Cons

- **Operational appetite** — JVM tuning, shard management, cluster care:
  Elasticsearch is among the most operationally demanding mainstream
  infrastructure.
- **Resource hunger** — memory, disk and I/O intensive; clusters are expensive
  to run well.
- **Not a system of record** — dual-write consistency with your real database is
  application-level pain: ordering, failures, reindexing.
- **Version/upgrade friction** — major version migrations are projects; the
  Elastic-vs-OpenSearch fork divided the ecosystem.
- **Overkill risk** — simple filtering needs don't justify it; teams adopt it
  prematurely and pay the operational tax for features they don't use.

## Compared to alternatives

|                                      | Elasticsearch vs alternative                                                                                                                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs PostgreSQL full-text**          | Postgres full-text is genuinely good for modest scale and simple needs — zero extra infrastructure. Elasticsearch wins when relevance tuning, scale or analytics outgrow it.            |
| **vs OpenSearch**                    | The AWS fork after Elastic's license change — mostly compatible, diverging ecosystems. Choice often follows cloud allegiance rather than technology.                                    |
| **vs Algolia/Typesense/Meilisearch** | Managed or lightweight search for product-search use cases: far less operational burden, less power. Algolia for zero-ops product search; Elasticsearch when scale/control justify ops. |
| **vs OLAP stores (ClickHouse etc.)** | For pure analytics, columnar engines often beat it; Elasticsearch's niche is search-plus-logs, not warehouse replacement.                                                               |

## When to pick it

Pick Elasticsearch for product-grade search features, log/observability
analytics at scale, and aggregation-heavy telemetry. Avoid for simple filtering,
as primary storage, or when the team can't staff its operational demands —
lighter alternatives exist.

## Interview talking points

- Query-vs-filter context fluency is the fast differentiator.
- The source-of-truth architecture (database primary, ES derived) with honest
  consistency trade-offs is the mature answer.
- Shard sizing and the small-shard problem — the operational war stories that
  signal experience.
