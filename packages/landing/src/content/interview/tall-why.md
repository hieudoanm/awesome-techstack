# Why TALL? — decision analysis

## Why teams choose it

TALL is the bet that most products don't need a JavaScript application at all —
they need a fast, interactive _website_, and the SPA industry's complexity was
self-inflicted. Solo developers, agencies and small SaaS teams choose it because
one PHP developer can ship what would otherwise take a frontend/backend pair.

## Pros

- **Radical simplicity** — no API layer, no client state duplication, no
  frontend build complexity beyond Tailwind; one language, one deployable.
- **Small-team leverage** — a single developer covers the whole surface; this is
  the stack of successful indie SaaS.
- **Laravel's depth** — arguably the most complete batteries-included framework
  in any language: auth, queues, billing (Cashier), admin panels (Filament),
  first-party everything.
- **Server-rendered benefits** — SEO, first-load speed, no hydration cost.
- **Cheap, boring operations** — PHP hosting is a solved problem at every price
  point.

## Cons

- **Round-trip latency per interaction** — every server-state interaction costs
  a network call; fine for business apps, wrong for latency-sensitive
  interfaces.
- **PHP hiring perception** — the talent pool is large but the language carries
  stale reputation in some markets.
- **Not for offline or heavily client-computed apps** — the model presumes
  connectivity and server authority.
- **Scaling interaction-heavy pages** — chattiness multiplies server load versus
  batched SPA APIs.
- **Two mental models still** — knowing what belongs in Alpine vs Livewire is a
  real skill; mixed boundaries confuse newcomers.

## Compared to alternatives

|                        | TALL vs alternative                                                                                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs VILT**            | The sibling fork: same Laravel core, but Inertia couples server routes to real Vue components — more JavaScript power, more JavaScript complexity. TALL when interactions are moderate; VILT when you need genuine SPA richness but not a separate API. |
| **vs MERN/PERN**       | The philosophical opposite: they duplicate state client/server and design an API; TALL refuses both. Choose TALL for velocity in business CRUD; the JS stacks for highly interactive products or multi-client APIs.                                     |
| **vs Rails + Hotwire** | Nearly the same bet in Ruby — the comparison is really Laravel vs Rails. Both are excellent; the choice is usually team language preference and ecosystem.                                                                                              |
| **vs LAMP/LEMP**       | TALL is what LAMP becomes when interactivity matters — same infrastructure shape, modern developer experience.                                                                                                                                          |

## When to pick it

Pick TALL for CRUD-heavy business applications, SaaS products, admin-heavy
systems, and anywhere a small team must move fast — it's possibly the highest
leverage-per-developer stack in the industry for that class. Choose elsewhere
when interactions are latency-critical, offline-first, or when the product is
fundamentally an API platform.

## Interview talking points

- Articulate the state-duplication critique of SPAs — it's the intellectual core
  of the choice.
- Be honest about where the model breaks (latency, offline, heavy client
  compute) — that's the sophistication signal.
- Know that Livewire/Hotwire/htmx form one movement; speaking across all three
  shows architectural understanding rather than brand loyalty.
