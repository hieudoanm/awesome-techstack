# Why Docker? — decision analysis

## Why everyone adopted it

Docker solved environment reproducibility — the single most expensive friction
in software delivery. Dev/prod parity, dependency isolation, immutable
deployable artifacts: the container became the universal deployment unit because
it made "the application plus everything it needs" a shippable object.

## Pros

- **Reproducibility** — identical bits from laptop to production; entire classes
  of environment bugs eliminated.
- **Isolation without VM cost** — dependency conflicts between co-hosted
  applications gone, at process-level overhead.
- **The universal artifact** — one packaging format understood by every CI
  system, cloud and orchestrator; the industry's interoperability win.
- **Fast everything** — millisecond starts, layered caching, rapid rollbacks
  (previous image is still there).
- **Ecosystem lock-in of the good kind** — Dockerfiles and OCI images are the
  non-proprietary standard everyone converged on.

## Cons

- **Kernel sharing isolation limits** — containers aren't security boundaries
  for hostile multi-tenancy; the microVM trend exists precisely because of this.
- **Operational complexity shift** — packaging got easy but orchestrating
  containers at scale required Kubernetes-sized answers.
- **Image sprawl and bloat** — undisciplined Dockerfiles produce gigabyte images
  full of CVEs; hygiene is a skill.
- **Statelessness friction** — databases and stateful workloads fight the
  ephemeral model (mostly solved by not containerizing state carelessly).
- **Docker-the-company vs the standard** — licensing changes, Docker Desktop
  costs, runtime fragmentation (containerd/podman): the ecosystem around it is
  messier than the technology.

## Compared to alternatives

|                                                   | Docker vs alternative                                                                                                                                                                                                                                             |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs VMs**                                        | VMs virtualize hardware with a guest OS — strong isolation, heavy cost. Containers virtualize the OS — lightweight, weaker isolation. Containers won for applications; microVMs (Firecracker) emerged as the hybrid answer for isolation-sensitive multi-tenancy. |
| **vs serverless packaging**                       | Lambda-style zip deployment hides packaging entirely — simpler until you hit runtime/dependency limits. Containers are the escape hatch: even Lambda supports container images now.                                                                               |
| **vs language-native artifacts (jars, binaries)** | Go binaries and fat jars already bundle dependencies — a legitimate counterpoint. Docker still wins for polyglot uniformity and system-level dependencies.                                                                                                        |

## When to pick it

Containers are the default — the question is rarely whether but how disciplined.
The real decisions are orchestration (Kubernetes vs simpler), base images, and
supply-chain security posture.

## Interview talking points

- The kernel-sharing architecture explanation separates users from
  understanders.
- Multi-stage builds and layer caching are the practical craft questions.
- Know the isolation critique honestly — it's the gateway to modern
  infrastructure conversations.
