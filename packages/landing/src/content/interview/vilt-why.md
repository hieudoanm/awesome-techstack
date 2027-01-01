# Why VILT? — decision analysis

## Why teams choose it

VILT is the escape hatch for teams who want real SPA richness but refuse the SPA
tax. You keep genuine Vue components — full client framework power — while
deleting the API layer, client routing, token auth and state synchronization
that SPA+API architectures impose. It's the answer for products that are too
interactive for Livewire but don't need an API.

## Pros

- **Full Vue power, zero API tax** — real client components with server-driven
  routing; the best of both architectures for single-client products.
- **One deployable, session auth** — operationally a monolith: no CORS, no
  tokens, no coordinated releases.
- **Validation flows natively** — Laravel's server validation feeds straight
  back into forms; a whole category of SPA plumbing never exists.
- **Laravel ecosystem** — queues, billing, admin panels, starter kits —
  batteries included everywhere.
- **Honest upgrade paths** — SSR for SEO, React/Svelte if preferred, and a real
  API can be added later when mobile arrives without throwing the monolith away.

## Cons

- **Your own client only** — Inertia is useless for third parties or mobile
  apps; needing them means building an API anyway.
- **Still a JavaScript build** — unlike Livewire, you operate a real frontend
  toolchain with its churn and complexity.
- **Smaller mindshare than React** — the VILT shape is beloved but niche
  compared to the React/Next.js gravity well.
- **SSR is optional complexity** — SEO-critical pages need the Node SSR sidecar,
  partially undercutting the simplicity story.
- **PHP perception** — same hiring-pool caveats as TALL in some markets.

## Compared to alternatives

|                        | VILT vs alternative                                                                                                                                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs TALL**            | The sibling decision. Livewire = write almost no JavaScript, accept round-trip-per-interaction. Inertia = write real Vue, get instant client-side interaction. Same Laravel core, different interactivity ceiling — many apps mix both. |
| **vs MEVN**            | Same Vue! But MEVN splits into SPA + Node/Mongo API; VILT is a Laravel monolith with no API. If you don't need the API, VILT is strictly less machinery. If the API is the product, MEVN-shape is necessary.                            |
| **vs T3**              | Both are modern unified stacks; T3 is TypeScript/server-components/tRPC, VILT is PHP/session/hypermedia-ish. T3 has the bigger ecosystem gravity; VILT is operationally simpler and more conventional.                                  |
| **vs Rails + Hotwire** | Same philosophical family — server-driven monoliths with modern interactivity — differing in whether the client is real components (VILT) or server-rendered HTML (Hotwire).                                                            |

## When to pick it

Pick VILT for interactive single-client products built by small teams who like
PHP or simply value operational simplicity — SaaS apps, dashboards, internal
tools with real interactivity. Pick TALL instead when interactivity is moderate;
pick a true SPA+API architecture when multiple clients are certain.

## Interview talking points

- The crisp formulation: "Inertia deletes the API layer for single-client apps"
  — then defend when that's wrong.
- Know that React/Svelte variants exist (the RILT/SILT shapes) — it shows you
  understand the protocol, not just the brand.
- Compare fluently with Livewire: the difference is _where rendering happens_,
  not philosophy.
