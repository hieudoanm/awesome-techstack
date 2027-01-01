# Why Next.js? — decision analysis

## Why teams choose it

Next.js is chosen because it is the React mainstream: one framework answering
routing, rendering, data fetching and build tooling, with the largest hiring
pool and ecosystem. For content-plus-interactivity products it is the default
2020s answer — visible across this dataset (Perplexity's product, the T3
canonical stack).

## Pros

- **Rendering flexibility per route** — static where possible, dynamic where
  needed, streaming for perceived speed: performance as architecture default.
- **SEO and first-load quality** — server rendering gives crawlers real HTML;
  the SPA-era SEO problem disappears.
- **Full-stack in one framework** — server components, actions, route handlers
  collapse the frontend/backend boundary for product teams.
- **Ecosystem and hiring gravity** — the largest React meta-framework community,
  documentation and employment market.

## Cons

- **Complexity and churn** — Pages→App Router migration pain, caching semantics
  confusion, version-upgrade fatigue: the framework moves fast and breakingly.
- **Vercel gravity** — optimal on Vercel; self-hosting advanced features
  requires care. A real lock-in consideration.
- **Server/client boundary discipline** — RSC confusion ("use client" placement,
  serialization rules) is a persistent learning-curve tax.
- **Overkill for simple cases** — pure SPAs or simple static sites don't need
  it; complexity should follow need.

## Compared to alternatives

|                               | Next.js vs alternative                                                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **vs plain React SPA (Vite)** | Vite SPA: simpler, fully client-rendered — fine for app-behind-login products. Next.js wins whenever SEO, first-load or rendering flexibility matter.        |
| **vs Remix/React Router**     | Remix bets on web fundamentals and nested data loading; cleaner mental model to many, smaller ecosystem. Both are credible; Next.js won the market.          |
| **vs Astro**                  | Astro is content-first islands architecture — ships less JS for content sites. Next.js is app-first. Content-heavy marketing sites genuinely consider Astro. |
| **vs SvelteKit/Nuxt**         | Different framework ecosystems entirely — the real question is React vs Svelte/Vue.                                                                          |

## When to pick it

React products needing SEO/performance/full-stack integration — most modern web
products. Skip or simplify for pure internal tools (Vite SPA) or content-only
sites (Astro/static export).

## Interview talking points

- The rendering-spectrum fluency (SSG/SSR/ISR/RSC) is the core knowledge test.
- Self-aware platform framing: acknowledging Vercel gravity while knowing
  self-host/static-export paths — like this dataset's own site — signals real
  operational depth.
