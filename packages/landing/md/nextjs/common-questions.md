# Next.js — common interview questions

**Q: SSR vs SSG vs ISR — when each?** SSG for content stable between deploys
(docs, marketing) — fastest, cheapest, CDN-friendly. SSR for per-request
personalization. ISR for mostly-static content needing freshness without full
rebuilds — revalidate by time or on-demand. The decision framework: data
volatility × personalization × scale economics.

**Q: What are React Server Components really?** Components that render
exclusively on the server — their code never ships to the client, they can
directly access databases/filesystem, and they stream rendered output. Client
components ('use client') handle interactivity. The architecture shifts the
default: server-first, hydrate only interactive islands.

**Q: Explain the caching layers.** Request memoization (dedupes fetches within
one render), data cache (fetch results across requests,
revalidation-controlled), full route cache (rendered output), router cache
(client-side navigation). Stale-content bugs almost always trace to
misunderstanding which layer served what.

**Q: Server Actions — what and why?** Server functions callable directly from
components — mutations without hand-written API endpoints, with progressive
enhancement (forms work without JS). Security awareness matters: they're public
endpoints requiring authz validation like any API.

**Q: How does file-system routing work in the App Router?** Folders define
segments; page.tsx makes a route public, layout.tsx shares UI persistently
across navigation, loading.tsx wires automatic Suspense boundaries, error.tsx
catches segment errors. Parallel and intercepting routes handle complex UI
composition like modals.

**Q: Next.js outside Vercel?** The Node server self-hosts anywhere; static
export (`output: 'export'`) ships pure HTML/CSS/JS to any static host — this
dataset's site runs exactly that on GitHub Pages. ISR/prerendering
sophistication is where the Vercel-managed path genuinely diverges.

**Q: When is Next.js the wrong choice?** Pure behind-login SPAs (Vite simplicity
wins), content-only sites (Astro ships less JS), and teams unwilling to track
its evolution pace — framework churn is a real cost.
