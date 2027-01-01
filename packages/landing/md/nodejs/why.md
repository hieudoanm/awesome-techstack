# Why Node.js? — decision analysis

## Why teams choose it

Node is chosen for language unity: one language across browser and server means
shared validation logic, shared types, full-stack engineers who own features end
to end, and access to npm — the largest package ecosystem ever assembled. For
I/O-heavy API services built by small teams, it's often the fastest path to
production.

## Pros

- **One language end to end** — the organizational superpower: no
  frontend/backend language split, genuinely full-stack engineers.
- **I/O concurrency model** — thousands of concurrent connections per process
  without thread management; the model matches API/proxy/real-time workloads
  perfectly.
- **npm** — the largest registry in existence; every integration already exists.
- **Fast iteration** — instant startup, hot reload, no compile step (or a fast
  one with TypeScript).
- **Real-time sweet spot** — websockets, SSE, streaming: persistent connections
  are exactly what the event loop is for.

## Cons

- **CPU ceiling** — compute-bound work blocks everything; Node services must
  architect around their own thread.
- **Single-process failure modes** — one uncaught exception can kill the process
  serving thousands; operational discipline (process managers, fast restarts) is
  mandatory.
- **Dependency chaos** — npm's depth means deep fragile trees; supply-chain risk
  and dependency rot are real operational costs.
- **Callback-era legacy** — the ecosystem carries multiple generations of async
  styles; older codebases are archaeological digs.
- **Memory per connection isn't zero** — the event loop is efficient but massive
  long-lived connection counts still need capacity planning.

## Compared to alternatives

|                 | Node.js vs alternative                                                                                                                                                                              |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs Go**       | Go offers true parallelism, smaller memory, simpler deployment — but two languages across the stack. Node wins on team unity and iteration speed; Go wins on efficiency and infrastructure fitness. |
| **vs Java**     | JVM throughput, observability and enterprise depth vs Node's velocity and small-team leverage. Large enterprises often run both: Java for heavy services, Node for edge/BFF layers.                 |
| **vs Python**   | For I/O-bound APIs Node is typically faster and more concurrent; Python wins when the work is data/ML-shaped. FastAPI narrowed the gap for simple services.                                         |
| **vs Deno/Bun** | The runtime successors: Bun for speed, Deno for security-model correctness. Node's incumbency and ecosystem keep it dominant; watch but don't chase.                                                |

## When to pick it

Pick Node for API gateways, BFF layers, real-time services, serverless
functions, and full-stack JavaScript teams. Pick elsewhere for CPU-intensive
services, or when the team doesn't otherwise benefit from JavaScript unity.

## Interview talking points

- The event loop is non-negotiable — phases, microtasks, blocking behavior, all
  of it.
- Frame the threading story precisely: your JavaScript is single-threaded; Node
  itself is not (libuv threadpool, worker threads).
- Know what workloads Node is wrong for — the honest answer distinguishes
  operators from fans.
