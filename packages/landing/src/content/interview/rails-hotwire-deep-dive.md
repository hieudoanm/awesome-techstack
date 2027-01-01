# Rails + Hotwire deep dive

Ruby on Rails with Hotwire — the "majestic monolith." The architecture 37signals
uses for Basecamp and HEY: server-rendered HTML made interactive by sending HTML
over the wire instead of JSON, with modern Rails increasingly running on SQLite
even in production. It is the most opinionated rejection of SPA complexity in
the industry.

## The components

**Ruby on Rails** — the framework that defined convention-over-configuration.
Interview essentials: MVC structure, Active Record (the original active-record
ORM — associations, migrations, validations, callbacks), the routing layer,
concerns, background jobs (Active Job/Solid Queue), Action Mailer, and the
convention philosophy itself: thousands of decisions pre-made so applications
look identical.

**Hotwire** is the frontend answer, two parts:

- **Turbo** — the engine. _Turbo Drive_ intercepts link clicks and form
  submissions, fetching pages via AJAX and replacing the body — SPA-speed
  navigation with zero client code. _Turbo Frames_ decompose pages into
  independent regions that lazy-load and update independently. _Turbo Streams_
  deliver targeted HTML fragments — appended, replaced, removed — over websocket
  or in response to form submissions: real-time updates, server-rendered.
- **Stimulus** — the modest JavaScript layer: small controllers attached to HTML
  via data attributes for client-side behavior that needs no server state.
  Deliberately minimal — the complement to Turbo's server-driven model.

**SQLite** — the surprising modern piece. Rails 8 doubled down on
SQLite-in-production: with NVMe storage and a single-writer model, one-file
databases serve real workloads with zero operational overhead — and Solid
Queue/Cache/Cable (Rails' job queue, cache and websocket layers) themselves run
on SQLite. 37signals runs this in production.

## How a request flows

1. Rails renders the full page server-side (ERB templates).
2. Turbo Drive makes every navigation a fetch-and-replace — instant feel, no
   JavaScript written.
3. A comment submission returns a Turbo Stream: HTML fragments that append the
   comment, update the counter, clear the form — one response, multiple targeted
   mutations.
4. Real-time? Turbo Streams broadcast over websockets from server-side model
   callbacks: HTML pushed to subscribed clients.
5. Client-side-only behaviors (clipboard copy, dropdowns) live in small Stimulus
   controllers.

## Key concepts interviewers probe

- **HTML-over-the-wire** — the architectural thesis: JSON APIs exist mostly to
  feed client-side rendering; skip both by sending the rendered artifact
  directly.
- **Turbo Frames vs Streams** — frames are regions you navigate; streams are
  surgical mutations you broadcast. Knowing which tool solves which problem is
  the core skill.
- **Active Record** — the pattern itself (objects carry their persistence), the
  N+1 problem and `includes`, the migration system.
- **Convention over configuration** — why uniformity is a scaling feature for
  teams, not just a preference.
- **SQLite in production** — single-writer concurrency, WAL mode, when it
  genuinely suffices (most CRUD apps) vs when you need PostgreSQL (high write
  concurrency, multiple app servers writing).

## Common interview questions

**Q: Isn't this just going backwards to server rendering?** Server rendering
never left — the SPA era added client duplication of state, not capability.
Hotwire restores modern interaction fidelity (real-time, partial updates,
instant navigation) without the JSON API tier. The honest limits: heavy
client-side computation, offline-first apps, and extreme interaction density
still favor client frameworks.

**Q: How do Turbo Streams achieve real-time?** Model callbacks broadcast
rendered HTML fragments over Action Cable websockets to subscribed clients —
e.g. a new message in a chat renders once server-side and is pushed to everyone.
No client rendering logic exists.

**Q: Defend or attack the monolith.** Defense: one deployable, one mental model,
transactionality across features, no distributed-systems tax — at 37signals
scale it serves millions of users. Attack: scaling is vertical-first, coupling
accumulates, and large teams can collide. The mature answer: monolith-first,
extract services only at proven pain.

## Production concerns

Deployed as classic monoliths (Kamal/Docker in the modern era — 37signals
open-sourced their whole deployment story). Scaling: horizontal web workers
behind a balancer, Redis or Solid Queue for jobs, SQLite or PostgreSQL depending
on write concurrency. Famously cheap to operate compared to microservice
estates.
