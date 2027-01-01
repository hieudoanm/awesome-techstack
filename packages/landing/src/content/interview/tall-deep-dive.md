# TALL deep dive

Tailwind CSS, Alpine.js, Laravel and Livewire — the canonical modern PHP stack.
Its radical idea: build rich, interactive applications with almost no JavaScript
of your own — Livewire round-trips interactions to the server and re-renders
HTML, while Alpine handles the sprinkling of client-side behavior.

## The components

**Tailwind CSS** — utility-first CSS; see the T3 deep dive. In TALL it's the
styling layer for everything.

**Alpine.js** — a featherweight JavaScript library for client-side sprinkles:
dropdowns, modals, tabs. Declarative directives directly in HTML (`x-data`,
`x-show`, `@click`) — think of it as modern jQuery-era ergonomics for
interactions that don't need server state.

**Laravel** — the framework that led PHP's renaissance. Batteries-included:
Eloquent ORM (active-record style), Blade templates, queues, events, caching,
authentication (Breeze/Jetstream/Fortify), migrations, artisan CLI, and a vast
ecosystem (Horizon, Octane, Forge). Interview topics: the service container and
dependency injection, Eloquent's N+1 traps and `with()` eager loading, the query
builder vs raw SQL, and middleware.

**Livewire** — the signature piece. A Livewire component is a PHP class with
public properties and a Blade view. Interactions (clicks, form input) are sent
to the server via AJAX automatically; the server re-renders and diffs the HTML,
morphing only what changed. You write interactive interfaces — modals, wizards,
live search — entirely in PHP.

## How a request flows

1. Laravel routes the request; Blade renders the page including Livewire
   components.
2. User clicks "load more": Livewire's small JS runtime sends the component's
   state + action to the server.
3. The PHP component method runs (querying through Eloquent), the view
   re-renders, HTML diff returns.
4. Livewire morphs the DOM in place. No API design, no client state
   synchronization — the server remains the single source of truth.
5. Purely client-side behaviors (open/close) never make the round trip — that's
   Alpine's job. Knowing which tool handles which interaction is the core TALL
   skill.

## Key concepts interviewers probe

- **The Livewire model** — server as source of truth; state
  hydration/dehydration per request; why this eliminates the entire
  client-state-synchronization problem at the cost of a network round trip per
  interaction.
- **Alpine vs Livewire division of labor** — client-owned ephemeral UI state vs
  server-owned domain state.
- **Eloquent** — active record vs data mapper, eager loading, N+1 detection,
  when to drop to the query builder.
- **Laravel's service container** — dependency injection and binding, the
  framework's architectural center.
- **Queues** — Laravel's first-class job system; what belongs off the request
  path (mail, exports, webhooks).

## Common interview questions

**Q: Why would anyone write less JavaScript on purpose?** Because the SPA model
duplicates your domain: every piece of state exists twice (server and client)
plus synchronization machinery. Livewire collapses that — for the large class of
business applications where interactions tolerate a 100ms round trip, you delete
an entire tier of complexity. The honesty test: latency-sensitive or
offline-capable interactions are where the model breaks.

**Q: How does Livewire differ architecturally from htmx or Hotwire?** Same
server-driven philosophy, different granularity: htmx swaps fragments of HTML
you orchestrate explicitly; Livewire manages stateful components with automatic
property hydration. Hotwire is the Rails-flavored cousin — all three are the
"hypermedia renaissance."

**Q: What are Livewire's scaling characteristics?** Each interaction is a server
round trip rendering PHP — cheap per request, but chattier than an SPA's batched
API calls. Laravel Octane (persistent application workers via Swoole/RoadRunner)
removes per-request bootstrapping. Horizontal scaling is trivial since PHP
remains share-nothing.

## Production concerns

Deployed on LEMP-shaped infrastructure typically; Octane for performance.
Livewire is chatty — interaction-heavy pages need server proximity. Queues via
Redis, Horizon for monitoring. The operational shape is beautifully boring: one
deployable, server-rendered, horizontally scaled PHP.
