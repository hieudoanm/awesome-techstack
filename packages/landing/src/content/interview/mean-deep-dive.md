# MEAN deep dive

MongoDB, Express.js, Angular and Node.js — the original all-JavaScript acronym
stack, coined in 2013. Same end-to-end JavaScript story as MERN, but the
frontend is Angular: a complete, opinionated framework rather than a library.

## The components

**MongoDB** — document database, JSON-shaped storage; see the MERN deep dive for
the full treatment. Everything about embedding vs referencing, replica sets and
sharding applies identically here.

**Express.js** — minimal Node.js HTTP framework serving the JSON API. Identical
role to MERN.

**Angular** is where MEAN differs fundamentally. Angular is a batteries-included
framework: components written in TypeScript with decorators, templates with
structural directives (`*ngIf`, `*ngFor`), and crucially a **dependency
injection** system — services are singletons injected into components rather
than imported. Key pieces:

- **Components + templates** — TypeScript class holds state, HTML template binds
  to it with two-way or one-way binding.
- **Services + DI** — business logic and HTTP calls live in injectable services,
  making the framework naturally testable and layered.
- **RxJS** — Angular leans on observables everywhere: `HttpClient` returns
  observables, route parameters are observables. Understanding streams,
  `subscribe`, and operators like `switchMap` is core Angular competence.
- **Modules/standalone components** — historically organized into NgModules;
  modern Angular defaults to standalone components.
- **Change detection** — zone.js patches async operations and re-renders
  automatically after events, timers and HTTP responses complete (modern Angular
  is moving toward signals for fine-grained reactivity).

**Node.js** — same runtime as MERN.

## How a request flows

1. Browser loads the Angular bundle; the router renders the component tree for
   the URL.
2. A component calls a service method; the service uses `HttpClient` to hit the
   Express API and returns an observable.
3. Express middleware chain authenticates and handles the request against
   MongoDB.
4. The observable emits; the template updates automatically through change
   detection or the async pipe.

## Key concepts interviewers probe

- **Dependency injection** — why Angular uses it (testability, lifetime
  management, layering) and how it differs from React's import-everything model.
- **RxJS** — cold vs hot observables, memory leaks from unsubscribed streams,
  `switchMap` vs `mergeMap` vs `concatMap` for HTTP cascades.
- **Change detection** — how zone.js drives it, `OnPush` strategy for
  performance, and what signals change.
- **The same Node/MongoDB fundamentals as MERN** — event loop, embedding vs
  referencing, JWT vs sessions.

## Common interview questions

**Q: Angular vs React — why would a team pick Angular?** Angular is a complete
framework with enforced structure: routing, DI, HTTP, forms and testing are
first-party and uniform across every Angular codebase. Large teams with rotating
engineers benefit because every project looks the same; React's freedom means
every codebase is bespoke.

**Q: What problem does RxJS solve in Angular?** It unifies asynchronous events —
HTTP responses, user input, websockets — into composable streams with operators
for transformation, cancellation and combination. `switchMap` on a typeahead
search is the canonical example: new keystrokes cancel in-flight requests.

**Q: How is MEAN different architecturally from a traditional server-rendered
stack?** The server is a pure JSON API — all rendering happens client-side. This
gives rich interactivity but costs initial-load performance, SEO complexity, and
two deployables to coordinate.

## Production concerns

Same shape as MERN: stateless Node APIs behind a load balancer, MongoDB replica
sets, CDN-served static bundle. Angular specifics: ahead-of-time compilation,
lazy-loaded routes, and bundle budgets to keep enterprise-sized applications
loading fast.
