# Go deep dive

Go is the language of cloud infrastructure — deliberately small, compiled,
garbage-collected, with concurrency as a first-class primitive. Docker,
Kubernetes, Terraform, Prometheus, etcd and most of the cloud-native ecosystem
are written in it. Its design philosophy is radical simplicity: what the
language lacks matters as much as what it has.

## The execution model

Go compiles ahead-of-time to static native binaries — no VM, no runtime
dependencies, cross-compilation by setting an environment variable. Deployment
is copying one file. This single property explains half of Go's infrastructure
dominance: containers can be `FROM scratch` single-digit megabytes.

The runtime includes a garbage collector optimized for low latency
(sub-millisecond pauses, small heaps) rather than maximum throughput — a
deliberate trade for service workloads.

## Concurrency: the crown jewel

Go's concurrency is the interview core:

- **Goroutines** — lightweight threads multiplexed by the Go runtime scheduler
  onto OS threads. Thousands or millions coexist; each starts with a tiny
  growable stack. Unlike virtual threads retrofitted elsewhere, this was Go's
  model from day one.
- **Channels** — typed conduits for communication between goroutines, embodying
  the philosophy "do not communicate by sharing memory; share memory by
  communicating." Buffered vs unbuffered, the blocking semantics, and `select`
  multiplexing are essential fluency.
- **The classic patterns** — fan-out/fan-in worker pools, pipelines, `errgroup`
  for structured concurrency, `context.Context` for cancellation and deadlines
  threading through every call.
- **`sync` primitives** — Mutex/WaitGroup exist for when channels are the wrong
  tool; knowing which tool when is the senior signal.

## The type system and what it deliberately lacks

Interfaces are satisfied **implicitly** — structural typing without declaration;
the small-interface idiom ("accept interfaces, return structs") shapes all Go
design. There is no inheritance, no exceptions, no generics until Go 1.18 (2022)
added them conservatively. Errors are values: the `if err != nil` repetition is
intentional explicitness — the most criticized and most defended choice in the
language.

## Idioms and tooling

Go is aggressively uniform: `gofmt` ends all style debates, the standard library
covers production-grade HTTP serving, testing is built in, and the tooling
(build, test, vet, race detector, pprof profiling) ships with the language. The
`defer` statement, slice internals (backing arrays, append growth, aliasing
traps), and map nondeterminism are the classic language-detail interview topics.

## The ecosystem reality

Go is infrastructure's lingua franca and a major backend-service language (Uber,
Bolt, Monzo run hundreds of Go services). It is notably absent from frontend,
mobile, data science and anything requiring expressive type systems — a language
with clear borders.
