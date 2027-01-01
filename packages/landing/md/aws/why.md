# Why AWS? — decision analysis

## Why organizations choose it

AWS is the default cloud because it was first, is broadest, and has the deepest
talent pool and documentation. The evidence across this dataset: Supercell
all-in since day one, Epic Games' entire Fortnite fleet, Netflix's famous
architecture — AWS is the most evidenced cloud in the collections, though rarely
exclusively (multi-cloud hedging is the norm at scale).

## Pros

- **Breadth and depth** — the most complete service portfolio; nearly every
  workload has a managed answer.
- **Talent and documentation gravity** — hiring, training materials, community
  answers: the ecosystem advantage compounds.
- **Maturity of primitives** — S3/EC2/VPC have fifteen-plus years of hardening
  at planetary scale.
- **Managed-service leverage** — RDS/MSK/ElastiCache/EKS let small teams run
  infrastructure that once required departments.
- **Scale proof** — Netflix, Epic, Supercell: the largest workloads in this
  dataset run on it.

## Cons

- **Cost complexity** — pricing is labyrinthine; bills surprise; data egress
  fees create genuine lock-in economics.
- **Service sprawl** — 200+ services with overlapping capabilities; choosing
  wrongly is easy, and AWS won't tell you.
- **Lock-in gravity** — every managed service adopted deepens exit cost;
  DynamoDB/Kinesis/Lambda-shaped architectures don't port.
- **Console/API inconsistency** — services built by independent teams vary
  wildly in quality and interface design.
- **The managed-service ceiling** — abstraction hides control; teams hit limits
  (Coinbase reversing to self-managed Kubernetes is instructive evidence).

## Compared to alternatives

|                           | AWS vs alternative                                                                                                                                                                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs GCP**                | GCP wins on data/analytics (BigQuery is genuinely superior to Redshift for many), Kubernetes-native culture (GKE is the best managed k8s), and often cleaner design. AWS wins breadth, maturity, and market gravity. The dataset shows hybrid AWS+GCP as the common real-world answer. |
| **vs Azure**              | Azure dominates Microsoft-aligned enterprises and hybrid-cloud shops; OpenAI's training infrastructure runs there. AWS leads in startup/digital-native adoption.                                                                                                                       |
| **vs bare metal/own DCs** | Roblox, 37signals, Dropbox's repatriation: at sufficient scale, owning hardware wins economics — but trades away elasticity and managed-service velocity. The honest both-ways evidence is in this dataset.                                                                            |
| **vs serverless-only**    | Lambda-first architectures minimize operations but reshape everything around event constraints; containers-on-EKS is the more common equilibrium for service estates.                                                                                                                  |

## When to pick it

AWS is a defensible default for almost any greenfield cloud commitment — the
question is service selection discipline and cost management, not platform
validity. Multi-cloud is a hedge most companies end up practicing partially,
whether planned or not.

## Interview talking points

- The compute-spectrum framework (EC2→containers→Lambda) is the architect-level
  answer shape.
- Honest lock-in and cost analysis distinguishes operators from fanboys.
- Cite the dataset's real evidence: Epic's Graviton/EKS migration, BBC's Lambda
  SSR, Coinbase's managed-k8s reversal — concrete cases beat generic claims.
