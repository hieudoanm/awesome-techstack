# Why React? — decision analysis

## Why teams choose it

React is chosen because it's the industry default with the deepest ecosystem and
largest hiring pool — network effects that became self-reinforcing. The
component model genuinely fits how teams think about UI, and the meta-framework
ecosystem (especially Next.js) provides production architecture the library
deliberately omits.

## Pros

- **Ecosystem gravity** — every UI problem has multiple mature libraries; every
  question has been answered publicly; hiring is the easiest in frontend.
- **The component model** — composable, testable, mental-model-simple: UI as a
  function of state scales from buttons to applications.
- **Meta-framework maturity** — Next.js server components, streaming, caching:
  React sits atop the most invested-in production infrastructure in frontend.
- **React Native** — the component model transfers to mobile; team skills
  compound across platforms.
- **Massive corporate investment** — Meta plus the entire ecosystem; the library
  isn't going anywhere.

## Cons

- **Not a framework** — routing, data fetching, state: decisions and integration
  work rest on every team; React codebases are bespoke.
- **The rendering complexity budget** — hooks rules, referential stability,
  memoization when necessary: the simple model has a sophisticated underbelly
  that seniors must master.
- **Churn and fragmentation** — the ecosystem reinvents best practices every few
  years (class components → hooks → server components); keeping current is a
  tax.
- **Bundle size and runtime cost** — the reconciliation runtime isn't free;
  fine-grained alternatives (Solid) or compile-time approaches (Svelte) are
  leaner.
- **Documentation drift** — official docs lag the ecosystem's actual practice in
  places.

## Compared to alternatives

|                                              | React vs alternative                                                                                                                                                                                                   |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs Vue**                                   | Vue offers more first-party structure, gentler learning and fine-grained reactivity without memoization ceremony. React offers the bigger ecosystem and job market. The single biggest framework decision in practice. |
| **vs Angular**                               | Angular is the batteries-included opposite: full framework, enforced uniformity, RxJS/DI complexity. Enterprise teams standardizing at scale sometimes prefer it; the market has largely chosen React.                 |
| **vs Svelte/Solid**                          | Compile-time and fine-grained successors that eliminate the virtual DOM and hooks complexity — technically attractive, ecosystem-tiny. React's incumbency is the barrier, not its technology.                          |
| **vs server-driven (htmx/Hotwire/Livewire)** | For server-state-dominated applications, hypermedia stacks delete React's entire complexity class. React wins for client-heavy interactivity; loses on simplicity for CRUD.                                            |

## When to pick it

Pick React for interactive products where ecosystem depth, hiring and long-term
support matter — which is most commercial frontend work. Consider alternatives
for hypermedia-simple CRUD products or when team expertise already lives
elsewhere.

## Interview talking points

- The honest criticism to articulate: freedom-as-cost — every React codebase is
  a bespoke framework.
- Server Components are the current frontier — know the split and what it buys.
- Position React within the rendering-spectrum debate (fine-grained vs VDOM vs
  compile-time) to signal depth beyond usage.
