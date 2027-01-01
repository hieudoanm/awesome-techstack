# Java — common interview questions

**Q: Explain the JVM, JRE and JDK.** The JDK is the development kit (compiler,
tools). The JRE is the runtime environment. The JVM is the virtual machine
executing bytecode — the piece that makes Java portable and enables JIT
optimization.

**Q: How does garbage collection work?** Objects allocate in eden space;
survivors of young-generation collections promote through survivor spaces into
the old generation. GCs trace reachability from GC roots (stack references,
statics) and reclaim the unreachable. G1 divides the heap into regions and
collects the most garbage-dense first; ZGC does nearly all work concurrently for
sub-millisecond pauses.

**Q: `volatile` vs `synchronized` vs atomic classes?** `volatile` guarantees
reads/writes are visible across threads (no caching in registers/thread-local
memory) but compound actions like `count++` still race. `synchronized` provides
mutual exclusion plus visibility. Atomics like `AtomicInteger` use lock-free CAS
for simple operations — faster under contention than locking.

**Q: What is the difference between `HashMap` and `ConcurrentHashMap`?**
`HashMap` is not thread-safe — concurrent writes can corrupt structure or lose
updates. `ConcurrentHashMap` partitions synchronization (bucket-level
CAS/locking since Java 8) allowing concurrent reads entirely lock-free and
writes contended only per-bucket.

**Q: Checked vs unchecked exceptions?** Checked exceptions must be declared or
caught (compile-time enforced — `IOException`); unchecked are runtime
(`NullPointerException`). Modern consensus leans unchecked for most cases;
checked exceptions are Java's most-copied-and-most-regretted feature.

**Q: What are virtual threads and why do they matter?** Platform threads map 1:1
to OS threads — thousands cost gigabytes of stack. Virtual threads are
JVM-scheduled lightweight continuations: millions can exist, blocking is cheap,
and simple synchronous code scales like reactive code without the complexity.
They change the Java concurrency story fundamentally.

**Q: `==` vs `equals()`?** `==` compares references; `equals()` compares logical
content (when properly overridden with `hashCode`). The string pool makes `==`
sometimes appear to work for strings — the classic trap.

**Q: Explain the stream lifecycle.** Streams are lazy: intermediate operations
(`map`, `filter`) fuse into a pipeline that executes only when a terminal
operation (`collect`, `forEach`) runs. Nothing is computed without a terminal
operation — the most common bug is treating them as eager.
