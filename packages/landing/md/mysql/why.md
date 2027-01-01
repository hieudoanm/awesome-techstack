# Why MySQL? — decision analysis

## Why teams choose it

MySQL is chosen for operational familiarity at scale: every cloud offers it
managed, every team has operated it, replication is a solved problem, and the
LAMP/web-scale heritage means the playbook for growing with it is thoroughly
written. Booking.com, Shopify (sharded), and much of the legacy web still runs
on it.

## Pros

- **Operational maturity** — replication, backup, failover: the most
  operationally understood open-source database at scale.
- **Read scaling** — replica topologies are trivially deployed and universally
  understood.
- **Ubiquity** — managed everywhere (RDS/Aurora/Cloud SQL), supported by every
  framework, enormous hiring familiarity.
- **Performance for web workloads** — point selects and simple queries are
  extremely fast; InnoDB is deeply optimized.
- **The scaling evidence** — Vitess/sharding prove internet-scale viability when
  architecture does the work.

## Cons

- **Feature depth gaps** — weaker in advanced SQL: CTEs/window functions arrived
  only in MySQL 8, no proper CHECK constraint enforcement historically, limited
  indexing types vs PostgreSQL.
- **Historical correctness leniency** — strict mode fixed much, but the
  data-integrity culture is PostgreSQL's selling point.
- **Write scaling requires sharding** — no native horizontal writes;
  Vitess-style middleware is the path, and it's real engineering.
- **Oracle ownership friction** — MariaDB fork dynamics, licensing anxieties in
  some communities.
- **DDL pain historically** — online schema change historically painful
  (improved, but gh-ost/pt-online-schema-change exist for a reason).

## Compared to alternatives

|                            | MySQL vs alternative                                                                                                                                                                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs PostgreSQL**          | The eternal comparison. PostgreSQL: correctness culture, feature depth, extensibility. MySQL: operational simplicity, replication maturity, web-scale heritage. Greenfield consensus favors PostgreSQL; existing MySQL estates rarely justify migration. |
| **vs Vitess-backed MySQL** | Vitess IS MySQL — the sharding layer, not a replacement. YouTube/cloud-scale proof; adopting it is choosing MySQL plus horizontal architecture.                                                                                                          |
| **vs Aurora MySQL**        | AWS's cloud-native rebuild of the engine — same wire protocol, better replication/storage economics. Common production answer for AWS-committed shops.                                                                                                   |
| **vs distributed SQL**     | CockroachDB/Spanner offer horizontal writes with less middleware complexity at cost. The honest question when outgrowing single-primary.                                                                                                                 |

## When to pick it

Pick MySQL when the team/organization already operates it well, for read-heavy
web workloads with straightforward access patterns, or when the ecosystem
(Vitess, ProxySQL, tooling) matches your scaling path. Pick PostgreSQL for
greenfield correctness-depth; look elsewhere for analytics or document-dominant
domains.

## Interview talking points

- InnoDB clustered-key mechanics — the highest-value technical detail for
  performance conversations.
- The honest MySQL-vs-PostgreSQL position: ecosystem/inheritance vs greenfield
  default.
- Vitess knowledge (YouTube's scaling story) is a strong web-scale architecture
  signal.
