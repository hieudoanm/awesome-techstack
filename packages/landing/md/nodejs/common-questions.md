# Node.js — common interview questions

**Q: Explain the event loop.**
A single-threaded loop that processes callbacks in phases — timers, pending callbacks, poll (I/O), check (setImmediate), close — draining microtasks (promises, nextTick) between each phase. Async I/O is delegated to the OS/libuv; completed operations queue callbacks for the loop. The golden rule: never block it with CPU work.

**Q: `setTimeout(fn, 0)` vs `setImmediate` vs `process.nextTick`?**
`nextTick` runs before any I/O — immediately after the current operation, starving the loop if recursed. `setImmediate` runs in the check phase after I/O. `setTimeout(0)` runs in the timer phase. Their relative order depends on context — deterministic inside I/O callbacks, not from the main module.

**Q: What happens when a CPU-intensive task runs in a request handler?**
The entire process stalls — every in-flight request waits because there's only one JavaScript thread. Responses time out; health checks fail. Solutions: worker threads, a job queue to another service, or chunking with setImmediate yields.

**Q: How do you scale Node across CPU cores?**
One process per core: Node's cluster module, a process manager like PM2, or simply N containers behind a load balancer. State must be externalized (Redis, databases) since processes share nothing.

**Q: Explain streams and backpressure.**
Streams process data in chunks rather than whole payloads. When a consumer is slower than a producer, backpressure signals upstream to pause — `pipe()` manages this automatically. Without it, memory balloons; with it, a 10GB file processes in constant memory.

**Q: CommonJS vs ESM differences?**
`require` is synchronous, dynamic, and loaded at runtime; `import` is static, hoisted, analyzed at load time, and supports top-level await. ESM is the standard now; interop wrinkles (especially dual-package libraries) are a practical pain point.

**Q: How does error handling work in async Node?**
Rejected promises must be caught — unhandled rejections crash modern Node. try/catch only works across `await`, not fire-and-forget calls. Domains are dead; the modern answer is careful awaiting, centralized error middleware in frameworks, and process-level handlers as last resort logging before restart.
