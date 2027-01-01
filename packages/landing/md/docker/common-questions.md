# Docker — common interview questions

**Q: Container vs virtual machine?**
VMs virtualize hardware — hypervisor, full guest OS, gigabytes, minutes to boot. Containers virtualize the operating system — isolated user-space processes sharing the host kernel via namespaces and cgroups: megabytes of overhead, millisecond starts. The trade: weaker isolation (shared kernel) for orders-of-magnitude density.

**Q: Explain image layers and caching.**
Each Dockerfile instruction produces a read-only layer, cached and reused when inputs don't change. Practical consequence: order instructions from least to most frequently changing — dependencies before source code — so rebuilds reuse the expensive layers. Layers are shared across images, so ten images based on the same parent store the parent once.

**Q: What is a multi-stage build and why use it?**
Multiple FROM stages in one Dockerfile: compile/build in a fat toolchain stage, copy only artifacts into a minimal runtime stage. The compiler, dev dependencies and build junk never ship — smaller, more secure, faster-deploying images.

**Q: Where does data go in a container?**
Nowhere durable — container filesystems are ephemeral. Stateful data belongs in volumes, bind mounts, or external services. This forced statelessness is a feature: it enforces the scalable twelve-factor shape.

**Q: How does container networking work?**
Containers get isolated network namespaces connected through virtual interfaces to bridges; Docker provides DNS-based discovery within networks. Port publishing maps host to container ports. In Kubernetes, the model flatter: every pod directly addressable.

**Q: What security practices matter for images?**
Run as non-root, minimal base images (distroless/alpine), pin digests not mutable tags, scan for CVEs in CI, no secrets in layers (they persist in history even if deleted later!), sign images. The secret-in-layer mistake is the classic interview trap.

**Q: Why did Kubernetes replace Docker-as-runtime with containerd?**
Docker-the-daemon was a monolith doing more than orchestration needed; the industry standardized on OCI and lightweight runtimes (containerd/runc). Dockerfiles and images still build the same artifacts — Docker won the format war while losing the runtime seat.
