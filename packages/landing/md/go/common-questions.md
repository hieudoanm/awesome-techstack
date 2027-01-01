# Go — common interview questions

**Q: What is a goroutine?** A lightweight concurrent execution unit managed by
the Go runtime, not the OS. Goroutines start with small growable stacks (~2KB)
and are multiplexed onto a pool of OS threads by the scheduler — millions can
exist where thousands of OS threads would exhaust memory.

**Q: Buffered vs unbuffered channels?** Unbuffered channels synchronize: sender
blocks until receiver is ready (a rendezvous). Buffered channels decouple:
sender blocks only when the buffer fills. Unbuffered channels guarantee handoff;
buffered ones trade that guarantee for throughput.

**Q: How does `select` work?** `select` blocks until one of multiple channel
operations can proceed, choosing randomly among ready cases. It's the
multiplexing primitive — combined with `time.After` for timeouts and
`ctx.Done()` for cancellation.

**Q: Explain slices vs arrays.** Arrays are fixed-size values; slices are
headers pointing into a backing array with length and capacity. `append` may
reallocate — the aliasing trap: two slices sharing a backing array see each
other's writes. Knowing when copies happen is essential.

**Q: Why no exceptions?** Errors are ordinary values returned explicitly — the
caller must confront them at the point of failure. The cost is verbosity; the
benefit is that error paths are visible control flow rather than invisible
jumps. Go 1.13 added wrapping (`%w`, `errors.Is/As`) for inspection through
layers.

**Q: What is `context.Context` for?** Request-scoped cancellation, deadlines and
values, threaded as the first parameter through call chains. When a client
disconnects or a timeout fires, the cancellation propagates to every goroutine
working on that request — the standard resource-cleanup mechanism.

**Q: How are interfaces satisfied?** Implicitly — any type implementing the
methods satisfies the interface, no declaration needed. This enables small
interfaces defined at the point of use (`io.Reader` is the canonical example)
and structural composition over hierarchy.

**Q: What does the race detector do?** Instruments memory accesses at runtime
and reports conflicting unsynchronized access to shared data — run tests with
`-race` in CI. It detects actual races that occurred during execution, not all
possible races.
