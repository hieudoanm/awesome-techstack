# Why Rails + Hotwire? — decision analysis

## Why teams choose it

Rails + Hotwire is the deliberate bet that a small team with a monolith outships
any distributed architecture — the philosophy 37signals built two decades of
profitable products on. Teams choose it for developer happiness, operational
simplicity, and the radical reduction of machinery: no API tier, no client
framework, increasingly not even a separate database server.

## Pros

- **Unmatched small-team velocity** — convention-over-configuration means zero
  setup ceremony; scaffolding a feature is minutes, and every Rails dev knows
  where everything lives in any codebase.
- **One of everything** — one language, one deployable, one rendering layer, one
  mental model.
- **HTML-over-the-wire** — real-time and interactivity without writing a client
  application.
- **Operationally boring** — monolith deployment, and with modern Rails even the
  queue/cache/websocket infrastructure runs in-process on SQLite.
- **Mature ecosystem** — twenty years of gems, documentation, and solved
  problems.

## Cons

- **Ruby's market position** — hiring pool is real but shrinking relative to
  JavaScript; fewer young developers learn Rails first.
- **Interaction ceiling** — truly client-heavy applications (editors, games,
  offline-first) fight the model.
- **Runtime performance** — Ruby is slow among mainstream languages, though
  rarely the actual bottleneck in CRUD apps.
- **Monolith coupling** — discipline required as the codebase ages; the majesty
  is earned, not free.
- **Against the industry's center of gravity** — TypeScript/React dominates
  mindshare; choosing Rails is swimming against recruiting currents in many
  markets.

## Compared to alternatives

|                      | Rails + Hotwire vs alternative                                                                                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **vs TALL/VILT**     | Philosophical siblings — same server-driven bet, different language. Laravel's ecosystem is larger in PHP's markets; Rails is the original and arguably more elegant. Usually decided by team language affinity.                                                   |
| **vs MERN/T3**       | The fundamental architecture decision of modern web development: monolith-with-hypermedia vs SPA/API or unified TypeScript. Rails wins on simplicity and velocity for CRUD-class products; the JS stacks win on ecosystem, hiring, and client-heavy interactivity. |
| **vs Django + htmx** | Nearly the same architecture — the choice is Ruby vs Python, and Python's data/ML gravity is the usual tiebreaker.                                                                                                                                                 |
| **vs microservices** | Rails is the canonical monolith-first argument: even large companies (Shopify!) run modular monoliths in Rails rather than distributed microservices.                                                                                                              |

## When to pick it

Pick Rails + Hotwire when a small team must build a CRUD-class product fast and
operate it cheaply for years — SaaS, marketplaces, internal tools, content
products. The 37signals proof point is real: this scales to millions of users.
Choose elsewhere for client-compute-heavy products or when the hiring market you
recruit in is TypeScript-only.

## Interview talking points

- "Monolith-first" is the position to articulate — with the honest extraction
  criteria for when services are justified.
- Know the Hotwire/Livewire/htmx family as one movement and what Rails' specific
  flavor is.
- The SQLite-in-production story is a great sophistication signal: knowing why
  it's often sufficient (and exactly when it isn't) shows systems thinking
  beyond dogma.
