# Docker deep dive

Docker made containers mainstream — packaging applications with their
dependencies into portable images that run identically everywhere. "It works on
my machine" died as an excuse because the machine ships with the application.

## What a container actually is

Not a VM — the key architectural fact. Containers are isolated **processes**
sharing the host kernel, separated by Linux primitives:

- **Namespaces** — isolation: process trees, network stacks, filesystem mounts,
  users — each container sees its own.
- **cgroups** — resource control: CPU, memory, I/O limits and accounting per
  container.
- **Union filesystems** — the image layering model: read-only layers stacked,
  with a thin writable layer on top per container.

No hypervisor, no guest OS: containers start in milliseconds and cost almost
nothing beyond the process itself. This is why they won over VMs for application
packaging — density and speed. (The multi-tenant isolation caveat: sharing a
kernel is weaker isolation than VMs, which is exactly why Firecracker microVMs
exist for hostile multi-tenant workloads — visible in the Vercel/Netlify/Mistral
collections.)

## Images and the Dockerfile model

Images build as **layered diffs** — each Dockerfile instruction produces a
cached layer. The practical consequences that interviews probe:

- **Layer ordering for cache** — dependencies before source code:
  `COPY package.json` + install before `COPY .` so dependency layers cache
  across code changes.
- **Multi-stage builds** — compile in a fat builder stage, copy artifacts into a
  slim runtime image: small, secure, deployable images.
- **Image size discipline** — alpine/distroless/scratch bases; small images
  deploy faster, attack surface shrinks.
- **Immutability and tags** — never trust mutable `latest` in production; pin
  digests for reproducibility.

## The runtime model

Containers are ephemeral — writable state evaporates. Therefore: stateless
processes, volumes for persistence, environment-injected configuration
(twelve-factor alignment), logs to stdout for the platform to collect. Docker
Compose orchestrates local multi-container development; production orchestration
belongs to Kubernetes — Docker-the-tool won the packaging war even where
Docker-the-runtime got replaced by containerd.

## The registry and supply chain

Images distribute through registries (Docker Hub, ECR, Artifact Registry) — pull
by tag or immutable digest. The modern security consciousness: scanning images
for CVEs, signing and provenance (cosign/SLSA), minimal bases, non-root users.
Docker didn't just standardize packaging — it standardized the software supply
chain that security now audits.
