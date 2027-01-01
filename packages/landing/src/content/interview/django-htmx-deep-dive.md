# Django + htmx deep dive

Django with htmx — the canonical Python hypermedia stack. Django's
batteries-included backend renders server-side HTML; htmx gives any element the
power to issue requests and swap fragments, delivering dynamic interfaces
without writing a JavaScript frontend at all.

## The components

**Django** — Python's batteries-included framework. Interview essentials: the
MTV architecture (models, templates, views — Django's MVC spelling), the ORM
with its migrations system, the automatic admin panel (a genuine superpower — a
full back-office from your models), middleware, the auth system, and the
"batteries" philosophy: everything from CSRF protection to sitemaps is built in.

**htmx** — the keystone, and a different bet than Livewire or Turbo. htmx
extends HTML itself with attributes: any element can issue any HTTP verb
(`hx-post`, `hx-get`...), target any other element (`hx-target`), and swap the
response HTML in (`hx-swap`). No virtual DOM, no components, no state — the
server returns fragments of HTML and htmx puts them in the page. Key concepts:

- **Hypermedia as the engine of application state (HATEOAS)** — the REST
  original vision: server responses themselves contain the available actions.
  htmx is a return to Roy Fielding's actual architecture.
- **Fragment-oriented views** — Django views increasingly return partial
  templates rather than full pages; the same endpoint often serves both
  (checking `HX-Request` headers).
- **Out-of-band swaps** — updating multiple page regions from one response.
- **Progressive enhancement** — with care, everything degrades to plain HTML
  forms when JavaScript fails.

**PostgreSQL** — the conventional pairing: Django's ORM maps cleanly, and
Postgres-specific features (constraints, JSONField, full-text search) have
first-class Django support.

## How a request flows

1. Django renders the full page for initial load — server-side templates as
   always.
2. A user clicks "load more": the button carries
   `hx-get="/items?page=2" hx-target="#list" hx-swap="beforeend"`.
3. htmx issues the request; the Django view returns a _fragment_ — just the new
   items' HTML.
4. htmx appends it into `#list`. No JSON, no client rendering, no state
   synchronization.
5. Real interactivity patterns emerge from composition: infinite scroll
   (`hx-trigger="revealed"`), live search
   (`hx-trigger="keyup changed delay:300ms"`), polling — all declarative in the
   HTML itself.

## Key concepts interviewers probe

- **The hypermedia philosophy** — why returning HTML fragments instead of JSON
  eliminates the client-state tier; know the intellectual lineage (HATEOAS,
  Fielding) and the modern hypermedia renaissance.
- **Django ORM depth** — `select_related` vs `prefetch_related` (the N+1
  answer), queryset laziness, migrations and their conflict resolution,
  transactions.
- **The admin** — why it matters: entire classes of back-office tooling never
  need building.
- **Full-page vs fragment responses** — how views structure both; the
  `HX-Request` header pattern.
- **Where JavaScript still fits** — htmx is for server-state interactions;
  genuinely client-owned complexity (editors, drag-and-drop) pairs it with
  Alpine or targeted vanilla JS.

## Common interview questions

**Q: htmx vs a React frontend — when does each win?** htmx wins for
server-driven applications: CRUD, content, dashboards, business tools — anywhere
interactions map to server state changes. React wins for client-compute-heavy
applications: rich editors, offline-first, highly interactive canvas-like
interfaces. The mistake is treating either as universal.

**Q: How does Django compare to Flask or FastAPI for this?** Django's batteries
are the point of the stack: admin, auth, ORM, migrations. Flask/FastAPI are
better for API-first services — but with htmx you're explicitly not building an
API-first service, so Django's completeness wins.

**Q: What breaks at scale?** Nothing exotic — it's server-rendered Python:
horizontal web workers, database read replicas, caching (Django's cache
framework, template fragment caching). The honest constraint is Python's own
throughput per process — mitigated by async views, worker counts, and the fact
that most apps are database-bound anyway.

## Production concerns

Classic boring deployment: gunicorn/uvicorn workers behind NGINX, PostgreSQL
with connection pooling, Redis for cache/channels if websockets are needed
(Django Channels complements htmx for real-time push). Python's data ecosystem
is the secret weapon — your ML models, pandas scripts and analytics live in the
same language as your web app.
