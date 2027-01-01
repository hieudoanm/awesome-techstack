# Node.js deep dive

Node.js is JavaScript on the server — the V8 engine plus an event-driven,
non-blocking I/O model that made single-threaded concurrency mainstream. Its
founding insight: most server work is waiting on I/O, so one thread coordinating
thousands of concurrent operations beats a thread per connection.

## The event loop — the one thing you must know cold

Node executes your JavaScript on a single thread. Async operations (network,
file system, timers) are delegated to the OS/libuv threadpool; when they
complete, callbacks are queued and executed by the event loop in phases:

1. **timers** — `setTimeout`/`setInterval` callbacks
2. **pending callbacks** — deferred system operations
3. **poll** — fetch new I/O events, execute their callbacks (the main phase)
4. **check** — `setImmediate` callbacks
5. **close** — close-event callbacks

Between every phase: microtasks — promise continuations and `process.nextTick`.
The critical operational fact: **any CPU-bound JavaScript blocks the entire
loop**, stalling every concurrent request. Node is for I/O-bound services; CPU
work belongs in worker threads or other services.

## The module and async evolution

- **Callbacks → Promises → async/await** — the historical progression;
  async/await is sugar over promises, and promises are sugar over callbacks.
  Understanding all three layers matters for debugging real code.
- **Error handling** — rejected promises without catch, `unhandledRejection`
  crashes, and why async errors can't be caught by outer try/catch unless
  awaited.
- **Streams** — Node's secret weapon: composable chunked data processing with
  backpressure (`pipe` handles flow control automatically). Reading a 10GB file
  in constant memory is the canonical demonstration.
- **CommonJS vs ESM** — the two module systems and their interop friction:
  `require` is synchronous and dynamic; `import` is static and async-capable.
  Modern Node is ESM-first.

## Production shape

Node runs one thread per process — production deployments use one process per
core behind a load balancer (containers, PM2, or cluster mode). The rest of the
production picture: memory limits and heap tuning, graceful shutdown (drain
connections before exit), and the ecosystem reality that most Node backends are
actually TypeScript through a framework — Express historically, Fastify for
performance, NestJS for structure.
