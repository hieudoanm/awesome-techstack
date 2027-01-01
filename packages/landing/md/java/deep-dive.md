# Java deep dive

Java is the backbone of enterprise software — a statically-typed,
garbage-collected, JVM-based language that has powered large-scale backend
systems for three decades. Understanding Java deeply means understanding the JVM
as much as the language.

## The platform model

Java compiles to **bytecode**, not machine code. The JVM interprets and
JIT-compiles that bytecode at runtime — the HotSpot compiler watches which
methods actually run hot and compiles those to optimized native code, sometimes
outperforming ahead-of-time compilation because optimization is informed by real
execution profiles. This is the answer to the classic interview question "how
can Java be fast if it's interpreted?"

**Write once, run anywhere** was the original pitch; the durable pitch is the
ecosystem: a mature standard library, the deepest enterprise tooling in the
industry, and a specification culture where behavior is precisely defined.

## Memory management

Garbage collection is the heart of Java operations:

- **Generational hypothesis** — most objects die young. The heap splits into
  young generation (eden + survivor spaces) and old generation; young
  collections are frequent and cheap, old collections are rare and expensive.
- **Collector evolution** — Serial → Parallel → CMS (deprecated) → **G1** (the
  default, region-based, predictable pause targets) → **ZGC/Shenandoah**
  (sub-millisecond pauses regardless of heap size, concurrent compaction).
- **Interview classics** — stop-the-world pauses, the difference between
  throughput and latency collectors, what causes promotion pressure, how to read
  GC logs, and why `System.gc()` is a code smell.

## The memory model and concurrency

The Java Memory Model (JSR-133) is one of the language's deepest interview
areas:

- **`volatile`** — guarantees visibility (happens-before ordering) but not
  atomicity. Knowing exactly what it does and doesn't do separates seniors from
  juniors.
- **`synchronized` vs `Lock` vs atomics** — intrinsic locks vs `ReentrantLock`'s
  flexibility vs `java.util.concurrent.atomic` CAS operations.
- **The `java.util.concurrent` toolbox** — `ConcurrentHashMap` (know roughly how
  it achieves concurrency), `ExecutorService` thread pools, `CompletableFuture`
  async composition, `CountDownLatch`/`Semaphore`/`BlockingQueue` coordination
  primitives.
- **Virtual threads (Project Loom, Java 21)** — the biggest change in a decade:
  millions of lightweight threads scheduled by the JVM onto carrier threads,
  making the simple synchronous programming style scale to massive concurrency
  without reactive complexity.

## Language evolution

Modern Java is not the verbose Java of reputation: `var` local type inference,
records, sealed classes, pattern matching for `instanceof` and `switch`, text
blocks, and a six-month release cadence. Streams and lambdas (Java 8) remain the
most-tested interview topic: intermediate vs terminal operations, laziness,
`map`/`filter`/`reduce`/`collect`, and why parallel streams are usually a
mistake.

## The ecosystem reality

Java-the-language is inseparable from its platform neighbors: the JVM also runs
Kotlin, Scala, Clojure. Build tooling is Maven/Gradle. The dominant framework is
Spring (see the Spring Boot deep dive). Enterprise Java interviews probe the
trinity: JVM internals, concurrency, and Spring.
