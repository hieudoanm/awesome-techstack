# Why Django + htmx? — decision analysis

## Why teams choose it

Django + htmx is the Python-native expression of the hypermedia renaissance: all
of Django's legendary productivity — admin, ORM, auth — plus modern
interactivity, without adopting the JavaScript toolchain at all. It's chosen by
teams who live in Python (especially data-heavy ones) and by anyone who wants
the simplest possible architecture that still feels modern.

## Pros

- **Batteries included, seriously** — the admin panel alone eliminates weeks of
  back-office work; auth, ORM, migrations, security middleware all ship in the
  box.
- **Zero JavaScript toolchain** — no node_modules, no bundler, no hydration:
  just HTML attributes and server templates.
- **Python ecosystem access** — pandas, scikit-learn, PyTorch, scientific
  Python: if your product touches data or ML, the models live in-process in the
  same language.
- **Progressive enhancement** — properly written, the app works without
  JavaScript at all; accessibility and resilience come nearly free.
- **Operationally boring** — server-rendered monolith, horizontally scaled, two
  decades of production wisdom.

## Cons

- **Interaction ceiling** — client-compute-heavy interfaces (editors, complex
  drag-and-drop, offline-first) exceed the hypermedia model.
- **Python throughput** — per-process performance is low versus Node/Go/Java;
  horizontal scaling compensates but costs.
- **htmx is niche** — small hiring pool with direct experience (though it's
  learnable in a day).
- **Fragment architecture discipline** — without care, templates devolve into
  fragment spaghetti; patterns must be established by the team.
- **Django's age shows in places** — async support arrived late and partial;
  some patterns feel their twenty years.

## Compared to alternatives

|                        | Django + htmx vs alternative                                                                                                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **vs Rails + Hotwire** | Nearly identical architecture and philosophy — the decision is really Python vs Ruby. Django wins when data/ML proximity matters; Rails arguably wins on elegance and cohesion.                  |
| **vs TALL/VILT**       | Same server-driven bet in PHP. Django's admin and the Python ecosystem are the differentiators; Laravel's first-party breadth is arguably wider.                                                 |
| **vs MERN/PERN/T3**    | The fundamental fork: SPA/API complexity vs hypermedia simplicity. Choose Django+htmx for velocity on server-driven products; the JS stacks for client-heavy interactivity or multi-client APIs. |
| **vs FastAPI + React** | The Python-internal split: FastAPI+React is the SPA path in Python — chosen when you truly need a standalone API, at the cost of two apps and the sync problem.                                  |

## When to pick it

Pick Django + htmx for data-adjacent products, internal tools, dashboards, CRUD
applications and content platforms — especially where the team's center of
gravity is Python or the roadmap includes ML features. Pick something else for
client-heavy interactive products or when the API itself is the product.

## Interview talking points

- Know the hypermedia philosophy as a conscious architecture, not a fallback —
  reference HATEOAS accurately.
- The admin-panel argument is stronger than it sounds: quantify the back-office
  work it deletes.
- The Python-ecosystem argument is the unique selling point no other hypermedia
  stack matches — lead with it when data/ML is anywhere in the picture.
