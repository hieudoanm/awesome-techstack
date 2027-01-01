# Why Python? — decision analysis

## Why teams choose it

Python is chosen when developer velocity and ecosystem access matter more than
machine efficiency — and overwhelmingly when the problem touches data, machine
learning or scientific computing. The calculus: developer time costs more than
compute time for most problems, and Python optimizes the expensive one.

## Pros

- **The data/ML moat** — NumPy, pandas, PyTorch, scikit-learn, Jupyter: no
  ecosystem in any language comes close. If the roadmap includes ML, the
  decision is essentially made.
- **Development velocity** — concise expressive syntax, massive standard
  library, instant feedback loops.
- **Glue supremacy** — the universal scripting language for automation, ops, ETL
  and integration.
- **Hiring ubiquity** — the most-taught language in the world; entry-level
  talent is abundant.
- **Readability culture** — code review and maintenance costs are low when teams
  write idiomatic Python.

## Cons

- **Runtime performance** — 10-100x slower than compiled languages for pure
  computation; irrelevant for I/O-bound work, disqualifying for CPU-bound hot
  paths.
- **The GIL** — threading can't parallelize CPU work; real concurrency requires
  architectural workarounds.
- **Packaging pain** — dependency management historically chaotic (improving
  with uv); production deployments carry more friction than single-binary
  languages.
- **Dynamic typing at scale** — large codebases become hard to refactor without
  type discipline; mypy adoption is necessary but optional.
- **Mobile/frontend absence** — Python doesn't run where users are; it's a
  server and data language.

## Compared to alternatives

|                              | Python vs alternative                                                                                                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs Java**                  | Java wins on throughput, concurrency, large-team strictness; Python wins on velocity and the data ecosystem. They coexist more than compete — Java services plus Python data pipelines is the standard enterprise pattern. |
| **vs JavaScript/TypeScript** | TypeScript owns the browser and shares it with the server; Python owns data. For pure web products TypeScript increasingly wins; the moment ML enters, Python is unavoidable.                                              |
| **vs Go**                    | Go for infrastructure services — fast, concurrent, deployable as one binary. Python for everything data-shaped and script-shaped. Their strengths barely overlap.                                                          |
| **vs R**                     | R is statistically deeper in niches; Python is the general-purpose winner that absorbed most of R's use cases through pandas/scikit-learn.                                                                                 |

## When to pick it

Pick Python for anything data/ML-adjacent, APIs and backends where velocity
matters, automation, and prototyping. Reconsider for CPU-intensive services at
scale, latency-critical systems, or massive monolithic codebases where static
typing pays rent.

## Interview talking points

- GIL fluency is mandatory — including the honest nuance that it rarely matters
  for I/O-bound web services.
- Frame the performance question correctly: Python orchestrates C/Fortran/CUDA —
  the "slow language" runs the fastest computations on earth.
- Mention uv/pydantic/type hints as signals you know the modern ecosystem, not
  the 2015 one.
