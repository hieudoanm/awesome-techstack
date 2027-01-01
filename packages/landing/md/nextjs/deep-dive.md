# Next.js deep dive

Next.js is the dominant React meta-framework — routing, rendering strategies,
data fetching and bundling as one opinionated system. It effectively _is_ the
React production mainstream: the T3 stack's foundation, the answer to "how do
real teams ship React."

## The rendering spectrum — the core mental model

Next.js's defining competency is per-route rendering choice:

- **SSG** — static generation at build time: fastest, CDN-cacheable, for content
  stable between deploys.
- **SSR** — server rendering per request: personalized/dynamic, at compute cost.
- **ISR** — incremental static regeneration: static responses revalidated on a
  timer or on-demand — the pragmatic middle.
- **Streaming/RSC** — React Server Components: components render on the server
  by default, zero client JS for them, streaming HTML progressively. This is the
  modern architecture's center of gravity.

## App Router architecture

File-system routing with conventions: layout.tsx (shared persistent UI),
page.tsx, loading.tsx (automatic Suspense), error.tsx (error boundaries), route
handlers for APIs. **Server Components by default; 'use client' marks the
hydration boundary** — the discipline of pushing client-ness down the tree is
the essential skill. Server Actions mutate data without API endpoints —
progressive-enhancement-friendly forms.

## Data fetching and caching

Fetch is extended with caching/revalidation semantics; the caching layers
(request memoization, data cache, full route cache, router cache) are powerful
but notoriously confusing — being able to explain them separates experienced
practitioners. Parallel/intercepted routes, partial prerendering: the framework
keeps absorbing deployment-edge innovation.

## The platform entanglement honestly

Next.js is Vercel's product: it runs anywhere as a Node server or static export
(this very site is a static export on GitHub Pages), but features like
ISR/prerendering are smoothest on Vercel. Knowing the self-hosting trade-offs —
vs the Vercel-managed path — is real architectural literacy.
