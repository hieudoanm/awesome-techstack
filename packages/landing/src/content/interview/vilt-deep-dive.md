# VILT deep dive

Vue, Inertia, Laravel and Tailwind CSS — the monolith with an SPA feel. Inertia
is the keystone: it lets you write real Vue single-file components as your pages
while the application remains a server-driven Laravel monolith — no API layer,
no client-side routing, no state synchronization.

## The components

**Laravel / Tailwind CSS** — see the TALL deep dive for the framework and
utility-CSS treatment.

**Vue** — the progressive framework; see the MEVN deep dive for reactivity,
single-file components and the composition API.

**Inertia.js** is the piece unique to this stack, and the interview centerpiece:

- **Server-side routing, client-side rendering** — Laravel routes return Inertia
  responses: a component name plus props. The first load returns HTML with the
  app shell; subsequent navigations are XHR requests returning JSON, which
  Inertia swaps into the Vue component — SPA-smooth navigation without a client
  router.
- **Props instead of an API** — controllers pass data directly as component
  props. There is no REST/GraphQL layer to design, document or keep
  synchronized.
- **The protocol** — an `X-Inertia` header dance: assets are versioned, and when
  the deployed asset version changes, Inertia forces a full page reload so
  client and server never drift.
- **Forms and state** — `useForm` helpers handle submission, validation errors
  (server-side Laravel validation flows straight back into the form), and
  progress. Shared data (auth user, flash messages) is injected globally.

## How a request flows

1. Browser hits a Laravel route; controller loads models through Eloquent and
   returns `Inertia::render('Posts/Index', ['posts' => $posts])`.
2. Inertia renders the Vue component server-hydrated or client-mounted with
   those props.
3. User clicks a link — Inertia intercepts, XHRs the server, receives
   `{component, props, url}` JSON, and swaps the page component with proper
   history management. It feels exactly like an SPA.
4. Form submits go through `useForm` — Laravel validates server-side, errors
   return as props, no API glue anywhere.

## Key concepts interviewers probe

- **What Inertia is NOT** — it's not server-side rendering (though SSR exists as
  an option), not an API, not a framework. It's a protocol gluing server-driven
  routing to client-rendered components.
- **The eliminated layer** — compare explicitly: in MEVN the same product needs
  REST endpoints, API auth tokens, client-side fetching, loading states and
  synchronization. In VILT all of that is deleted.
- **When the model breaks** — you need a real API the moment mobile apps or
  third parties consume your backend; Inertia serves only your own client.
- **Asset versioning** — the cache-busting protocol detail that keeps
  deployments coherent.

## Common interview questions

**Q: Inertia vs Livewire — both kill the API, what's the difference?** Livewire
keeps rendering server-side and morphs HTML — interactions round-trip and
re-render in PHP. Inertia renders real Vue components client-side: richer
client-side interactivity (instant client-side interactions need no round trip),
at the cost of writing actual JavaScript. Livewire = less JS to write; Inertia =
full client framework power with no API tax.

**Q: Why Vue specifically?** Inertia supports React and Svelte too — but the
Laravel community converged on Vue historically (Vue was once bundled with
Laravel), and the documentation, starter kits (Breeze/Jetstream) and community
examples are Vue-first.

**Q: How is this different from classic SPA + API?** One deployable, server-side
routing, zero API design, validation flowing server-to-form natively, auth via
plain sessions. You trade away API reusability and client portability — the
deliberate bet is that you won't need them.

## Production concerns

Standard Laravel operations (LEMP shape or Octane). Optional SSR adds a Node
sidecar service. Bundle discipline matters since it's still a JavaScript app.
The deployment story is beautifully simple: one monolith, session auth, no CORS,
no token lifecycle.
