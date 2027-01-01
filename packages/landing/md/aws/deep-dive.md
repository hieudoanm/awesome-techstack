# AWS deep dive

Amazon Web Services is the cloud platform that defined the industry — the
default substrate for most of the companies in this dataset. Understanding AWS
is less about memorizing 200 services and more about grasping the layered
primitives and the architectural patterns they enable.

## The foundational layer — the services that matter most

- **EC2** — virtual machines: instance families (compute/memory/storage
  optimized), pricing models (on-demand, reserved, spot — spot instances are the
  cost-optimization interview favorite), and the migration pattern visible
  everywhere: containers on EKS rather than raw EC2.
- **S3** — object storage: the internet's hard drive. Durability (eleven nines)
  vs availability distinction, storage classes for cost tiering,
  eventual-then-strong consistency history, versioning, lifecycle policies. S3
  is the substrate of the data lake pattern.
- **VPC** — the networking foundation: subnets (public/private), routing,
  security groups (stateful instance-level firewalls) vs NACLs, NAT gateways,
  VPC peering and PrivateLink. Network isolation design is the core cloud
  security skill.

## The compute spectrum

The essential framework: a continuum of control vs operational burden.

- **EC2** — full control, full burden.
- **ECS/EKS** — container orchestration; EKS dominates the evidence in these
  collections (Epic Games, Coinbase, Duolingo migrations).
- **Lambda** — functions as a service: event-driven, scale-to-zero, 15-minute
  ceiling, cold starts. BBC serving its website via Lambda SSR and Vercel
  building on Lambda are the canonical evidence.
- **Fargate** — serverless container compute beneath ECS/EKS.

Knowing what runs where and why — steady-state services on Kubernetes, spiky
event work on Lambda — is the architect-level answer.

## Data services — the portfolio question

AWS's data portfolio maps to workload shapes: **RDS/Aurora** (managed relational
— Aurora is AWS's cloud-native rewrite), **DynamoDB** (serverless key-value at
any scale, single-digit-ms, but access-pattern-driven design discipline),
**ElastiCache** (managed Redis), **Redshift** (columnar warehouse),
**Kinesis/MSK** (streaming — Kinesis is AWS-native, MSK is managed Kafka),
**SQS/SNS/EventBridge** (the messaging triangle — queues, pub/sub, event
routing). The interview skill is matching workload to service, not reciting the
catalog.

## The architectural pillars

- **IAM** — the security perimeter of everything: roles over users, least
  privilege, policies as JSON. Most AWS security failures are IAM failures.
- **Regions and AZs** — the availability model: AZs are isolated datacenters
  within regions; multi-AZ is the HA baseline, multi-region is the
  disaster-recovery conversation. Epic's 24-AZ footprint exemplifies the real
  thing.
- **CloudWatch/X-Ray/CloudTrail** — observability and audit primitives.
- **Well-Architected Framework** — the six pillars (operational excellence,
  security, reliability, performance efficiency, cost optimization,
  sustainability) as the system-design vocabulary.
