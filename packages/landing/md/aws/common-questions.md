# AWS — common interview questions

**Q: How do you choose between EC2, ECS/EKS, and Lambda?** By workload shape and
operational appetite: Lambda for event-driven spiky work under execution limits
(cost scales to zero); containers on ECS/EKS for long-running services needing
control and portability; raw EC2 when you need instance-level control or
software that resists containerization. Steady-state load favors containers
economically; bursty workloads favor Lambda.

**Q: S3 durability vs availability?** Durability (eleven nines) is about not
losing objects — achieved through redundant storage across AZs. Availability
(99.9x%) is about being able to read/write — a lower bar because systems can be
reachable while degraded. Versioning, replication (CRR) and storage classes
(Intelligent-Tiering, Glacier) are the cost/durability tuning knobs.

**Q: Design a highly available architecture in one region.** Multi-AZ
everything: ALB across AZs, stateless compute in auto-scaling groups or EKS node
groups spanning AZs, RDS Multi-AZ with synchronous standby, ElastiCache with
replicas. Statelessness is the enabler — instances are cattle. Multi-region is a
separate, much harder conversation (data replication, DNS failover,
consistency).

**Q: SQS vs SNS vs EventBridge?** SQS: pull-based queues, one consumer group per
queue, buffering and decoupling. SNS: push-based pub/sub fan-out to multiple
subscribers. EventBridge: event routing with schema registry and filtering — the
modern event-bus answer. Combining SNS→SQS fan-out is the classic pattern.

**Q: How does Lambda scale and what are its limits?** One execution environment
per concurrent request; concurrency scales automatically to thousands (account
limits apply). Limits: 15-minute max execution, cold starts (mitigated by
provisioned concurrency — SnapStart for Java), payload size, ephemeral /tmp.
VPC-attached Lambda historically had ENI cold-start pain, now much improved.

**Q: What's wrong with this security group / IAM design?** The probe for
least-privilege thinking: 0.0.0.0/0 ingress, wildcard IAM actions/resources,
long-lived credentials instead of roles, missing MFA/root hardening. IAM roles
with narrow policies, security groups referencing other security groups, and
secrets in Secrets Manager — that's the answer shape.

**Q: How do you control AWS costs?** Right-sizing, spot instances for
fault-tolerant work, savings plans/reserved capacity for baseload, S3 lifecycle
tiering, and the big one: data transfer discipline (egress is the silent
killer). Tagging and cost allocation visibility first — you can't optimize what
you can't attribute.
