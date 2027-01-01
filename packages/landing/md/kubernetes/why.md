# Why Kubernetes? — decision analysis

## Why organizations adopt it

Kubernetes is adopted for operational standardization: one deployment model, one
scaling model, one self-healing model across every workload and every cloud. The
evidence across these collections is overwhelming — from banks to game
companies, containerized services on Kubernetes became the industry's convergent
answer.

## Pros

- **Self-healing infrastructure** — failed containers restart, dead nodes get
  rescheduled around, health probes remove unhealthy instances automatically.
- **Declarative desired state** — infrastructure as versioned YAML; GitOps gives
  auditable, reviewable, revertable operations.
- **Cloud portability** — the same deployment model runs anywhere, weakening
  vendor lock-in arguments.
- **Scaling primitives** — horizontal pod autoscaling, rolling deployments with
  zero downtime, resource efficiency through bin-packing.
- **Ecosystem completeness** — every operational concern has a graduated-CNCF
  answer; hiring pool is deep.

## Cons

- **Complexity mass** — the learning curve is real and the abstraction is leaky;
  teams pay months of productivity before fluency. Small teams often don't need
  it.
- **Operational overhead** — even managed Kubernetes requires meaningful
  platform expertise; the companies succeeding with it invest in platform teams.
- **YAML hell** — configuration volume explodes; Helm/Kustomize abstraction
  layers add their own complexity.
- **Cost of inefficiency** — over-requested resources and idle capacity make
  Kubernetes expensive without active management.
- **Stateful workloads remain hard** — databases on Kubernetes are possible and
  done (Zalando, Cloudflare evidence), but the operational bar is high.

## Compared to alternatives

|                                      | Kubernetes vs alternative                                                                                                                                                                                                                                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs serverless (Lambda/Cloud Run)** | Serverless removes the cluster entirely for event-shaped workloads — but with cold starts, execution limits, and less control. Long-running services with steady load favor Kubernetes economics; spiky event-driven work favors serverless. Many estates run both. |
| **vs Nomad**                         | HashiCorp's simpler orchestrator (Roblox runs on it) — dramatically less complexity, non-container workloads, but a tiny ecosystem by comparison.                                                                                                                   |
| **vs ECS/simple container services** | AWS-native simplicity vs portable power. Duolingo's documented ECS→EKS migration captures the trade: ECS served them well until they needed the Kubernetes ecosystem's richness.                                                                                    |
| **vs PaaS (Heroku-style)**           | Render/Railway-style platforms hide the cluster for small teams — the right answer until scale or control requirements force the migration.                                                                                                                         |

## When to pick it

Pick Kubernetes at meaningful scale — dozens of services, multiple teams,
compliance or portability requirements. For small products, start on simpler
platforms and migrate when the pain justifies it — the honest path most
successful companies actually took.

## Interview talking points

- Frame it as a reconciliation system, not a deployment tool — the conceptual
  unlock.
- The honest critique: complexity-for-scale trade-off; knowing when NOT to use
  it signals judgment.
- GitOps + managed services is the current-state-of-art answer — evidence across
  collections confirms it.
