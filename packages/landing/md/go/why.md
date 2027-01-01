# Why Go? — decision analysis

## Why teams choose it

Go is chosen for services and infrastructure that must deploy simply, run
efficiently, and be maintainable by large rotating teams of average-plus
engineers. Google's design goals — fast compilation, one obvious way,
operational simplicity — map directly onto the microservices era's needs.

## Pros

- **Deployment simplicity** — one static binary, tiny containers, no runtime to
  install, fast startup. Operationally it's the simplest mainstream language
  after C.
- **Concurrency done right** — goroutines plus channels make massive concurrent
  servers writable in plain synchronous-looking code.
- **Performance efficiency** — near-C compute with garbage collection; small
  memory footprint versus JVM/interpreted alternatives.
- **Low cognitive load** — small language, one idiomatic way; large teams
  produce uniform code almost automatically.
- **Tooling** — compiler speed, built-in testing/race detector/profiling, gofmt
  uniformity.
- **The cloud-native monopoly** — the entire Kubernetes ecosystem is Go;
  infrastructure work practically requires it.

## Cons

- **Expressiveness ceiling** — no sum types, minimal generics, repetitive error
  handling; domain modeling feels impoverished next to Rust/Kotlin/TypeScript.
- **Error handling verbosity** — `if err != nil` thousands of times per
  codebase; explicitness or noise depending on taste.
- **Garbage collection tail latency** — low but nonzero; hard real-time is out.
- **Dependency/versioning history** — modules arrived late; the ecosystem
  carries awkwardness.
- **Boring by design** — teams with strong type-system culture (Rust/Haskell)
  often bounce off; cleverness is actively discouraged.

## Compared to alternatives

|                | Go vs alternative                                                                                                                                                                                                                              |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs Rust**    | Rust buys memory safety without GC and maximal performance at the cost of the industry's steepest learning curve. Go buys team velocity and simplicity. Infrastructure splits: performance-critical components drift Rust, everything else Go. |
| **vs Java**    | Java/JVM for deep enterprise domains and mature optimization; Go for lean services and tooling. Go's startup/memory profile wins in containers; Java's ecosystem and virtual threads keep it competitive.                                      |
| **vs Python**  | Barely overlapping: Python for data/glue, Go for services/infra. Migration from Python to Go for hot services is a well-worn path.                                                                                                             |
| **vs Node.js** | Both target I/O-heavy servers. Go gives true parallelism, static typing and deployment simplicity; Node gives language unity with the frontend and npm's gravity.                                                                              |

## When to pick it

Pick Go for network services, CLIs, infrastructure tooling, and microservice
estates where operational simplicity compounds. Pick elsewhere for CPU-critical
maximum performance (Rust), complex domain modeling (Kotlin/C#), or data-heavy
applications (Python).

## Interview talking points

- Goroutine/channel fluency is mandatory — implement a worker pool from memory.
- Defend or critique error-as-values intelligently; either position works if
  it's reasoned.
- Know why infrastructure chose Go: binary deployment plus concurrency plus
  compile speed — the trifecta.
