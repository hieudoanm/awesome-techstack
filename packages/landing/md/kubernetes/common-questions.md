# Kubernetes — common interview questions

**Q: What happens when a pod dies?** The controller notices actual state
diverging from desired state and creates a replacement — possibly on a different
node. Pods are cattle: ephemeral, replaceable, never to be SSH-petted. Anything
important must live outside them.

**Q: Requests vs limits?** Requests reserve capacity — the scheduler uses them
to place pods, and they determine QoS/eviction order. Limits cap usage: CPU
beyond limit throttles, memory beyond limit kills (OOMKill). Misconfigured
requests are the root cause of most cluster inefficiency and eviction mysteries.

**Q: How does a rolling update work?** The Deployment controller scales up the
new ReplicaSet while scaling down the old, bounded by maxSurge (extra pods
allowed) and maxUnavailable (tolerated unavailable). Readiness probes gate
traffic to new pods; a bad deploy surfaces as pods never becoming ready — the
rollout stalls rather than taking down the service.

**Q: Debug a CrashLoopBackOff.** The systematic path: `kubectl describe pod` for
events and exit codes → `kubectl logs --previous` for the dying container's
output → check probes, missing config/secrets, OOM limits, bad image tags.
Interviewers test methodical elimination, not guessing.

**Q: How do pods find each other?** Services provide stable virtual IPs and DNS
names over ephemeral pods; kube-dns resolves
`service.namespace.svc.cluster.local`. Ingress handles external HTTP routing.
Every pod can reach every pod by default unless NetworkPolicy restricts it.

**Q: Secrets — are they secure by default?** No — base64 is encoding, not
encryption. Real security requires encryption at rest (KMS integration), RBAC
restrictions, and ideally external secret managers (Vault, cloud secret stores)
— the graduated answer interviews reward.

**Q: HPA vs cluster autoscaler?** HPA scales pod replicas against metrics (CPU,
custom metrics); the cluster autoscaler or Karpenter scales nodes when pods
can't schedule. They compose: traffic spike → HPA adds pods → pods pending for
capacity → nodes added. The lag in this chain is why over-provisioning or
fast-scaling node pools matter.

**Q: Why is stateful hard on Kubernetes?** Pods are designed ephemeral; state
violates the model. StatefulSets give stable identity/storage, but operationally
you're now running distributed stateful systems (databases!) on a platform
designed for cattle — possible and proven at scale, but requiring real
expertise.
