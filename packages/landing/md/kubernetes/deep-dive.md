# Kubernetes deep dive

Kubernetes is the container orchestration standard — a control plane that
continuously reconciles desired state with actual cluster state. It won so
completely that "cloud-native" effectively means "Kubernetes-shaped," whether on
managed cloud services, bare metal, or edge.

## The reconciliation model — the one idea underneath everything

Kubernetes is not a deployment tool; it's a control-loop system. You declare
desired state in API objects (Deployments, Services); controllers watch and
continuously drive actual state toward it — rescheduling failed pods,
maintaining replica counts, rolling out changes. Self-healing isn't a feature
bolted on: it's the architecture. Understanding this loop explains every
behavior you'll ever debug.

## The object model

- **Pods** — the atomic unit: one or more containers sharing network and
  storage. You rarely create pods directly.
- **Deployments** — stateless workload management: replica counts, rolling
  update strategy (maxSurge/maxUnavailable), rollback through revision history.
- **Services and Ingress** — stable virtual IPs and DNS over ephemeral pods;
  ingress controllers route HTTP in. The networking model: every pod gets an IP,
  flat network space enforced by the CNI plugin.
- **ConfigMaps/Secrets** — configuration externalization; secrets are
  base64-not-encryption by default (a security-awareness interview point).
- **StatefulSets** — stable identity and storage for stateful workloads: ordered
  naming, persistent volumes per replica.
- **DaemonSets/Jobs/CronJobs** — node-level agents, batch work, scheduled work.

## Scheduling and resources

The scheduler places pods based on **resource requests** (guaranteed
reservation) and **limits** (ceilings) — the requests/limits distinction is the
essential operational concept: under-requested clusters oversubscribe and evict
pods under pressure; QoS classes (Guaranteed/Burstable/BestEffort) determine
eviction order. Node selection uses taints/tolerations, affinity rules, and
topology spread. Autoscaling layers: HPA (pods by metrics), VPA (right-sizing),
cluster autoscaler/Karpenter (nodes).

## Networking and service communication

ClusterIP services load-balance within the cluster; DNS makes services
discoverable by name. NetworkPolicy is the firewall layer. Service meshes
(Envoy-based: Istio/Linkerd) bolt on mTLS, traffic management and observability
— the evidence across the company collections shows mesh adoption as the
standard maturity path.

## The operational reality

Production Kubernetes is the control plane plus everything around it: ingress,
cert management, secrets management, observability (Prometheus is the de-facto
standard), GitOps delivery (ArgoCD/Flux — the pattern visible across modern
company stacks), policy enforcement, and cost management. The managed services
(EKS/GKE/AKS) dominate — running your own control plane is now the exception.
The failure modes interviews probe: CrashLoopBackOff debugging, pending pods
(unschedulable — usually resources or affinity), OOMKills, probe
misconfiguration, and cascading failure from tight coupling.
