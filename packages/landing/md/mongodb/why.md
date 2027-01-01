# Why MongoDB? — decision analysis

## Why teams choose it

MongoDB is chosen for development velocity on document-shaped domains: the
object-document impedance is zero, schemas evolve without migrations, and
JavaScript teams think natively in its format. It is the default database of the
JavaScript bootcamp world and genuinely fits content/catalog/product domains.

## Pros

- **Zero impedance mismatch** — objects serialize directly; no ORM layer, no
  schema synchronization ceremony.
- **Schema evolution velocity** — add fields without migrations; mixed-shape
  documents where domains genuinely vary.
- **Native horizontal scaling** — sharding designed-in from the start, not
  bolted on.
- **Developer ergonomics** — fast to learn, fast to prototype, friendly drivers
  everywhere.
- **Operational maturity now** — Atlas managed cloud, transactions, mature
  replication: the early-days criticisms are largely historical.

## Cons

- **Relational domains fight it** — most business data IS relational;
  document-modeling it produces client-side joins and consistency pain.
- **Schema-by-convention risk** — without discipline, document shapes drift into
  unmaintainable variety; the flexibility bill comes due at scale.
- **Aggregation/analytics weakness** — pipelines are capable but not the
  relational optimizer's equal for analytical joins.
- **Memory/storage appetite** — document overhead and index costs are real;
  denormalization duplicates data by design.
- **The wrong-default problem** — chosen for hype or schema-avoidance by many
  teams, then painfully re-platformed; "it depends" discipline applies here more
  than anywhere.

## Compared to alternatives

|                           | MongoDB vs alternative                                                                                                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs PostgreSQL**         | The defining comparison. JSONB narrowed the document-feature gap dramatically, while relational correctness, joins and constraints remain PostgreSQL's. Modern consensus: PostgreSQL default, MongoDB for clear document domains. |
| **vs DynamoDB**           | Both non-relational, different shapes: DynamoDB is key-value/serverless-scale with rigid access-pattern design; MongoDB is flexible-query document. Operational simplicity vs query flexibility.                                  |
| **vs Cassandra/ScyllaDB** | Wide-column stores win pure write-scale and multi-region availability; MongoDB wins query richness and developer experience. Different axes entirely.                                                                             |
| **vs Elasticsearch**      | Sometimes confused: Elasticsearch is a search engine, not a system of record — they compose (Mongo for storage, ES for search) more than compete.                                                                                 |

## When to pick it

Pick MongoDB for genuinely document-shaped data, content/catalog systems, rapid
prototyping where schema instability is real, and JavaScript-native teams on
fitting domains. Pick relational databases for relational domains — which is
most domains.

## Interview talking points

- Have a principled document-vs-relational framework — the embedding/referencing
  analysis is the concrete demonstration.
- Acknowledge the hype-cycle history honestly: early MongoDB overpromised;
  modern MongoDB is a solid tool for its proper domain.
- Shard key design is the scaling interview answer — know
  cardinality/distribution/quer pattern reasoning.
