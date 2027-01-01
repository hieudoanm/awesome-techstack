# MEVN deep dive

MongoDB, Express.js, Vue and Node.js — the Vue variant of the MEAN family. The
backend is identical to MERN/MEAN; everything distinctive is in the Vue
frontend.

## The components

**MongoDB / Express.js / Node.js** — identical to the MERN deep dive: document
database, minimal middleware-based API framework, event-loop-driven runtime.

**Vue** is the progressive framework sitting philosophically between React and
Angular:

- **Single-file components** — template, script and style in one `.vue` file;
  the template is HTML-with-directives (`v-if`, `v-for`, `v-model`) rather than
  JavaScript-everything JSX.
- **Reactivity system** — Vue's signature feature. `ref` and `reactive` create
  tracked state; mutations automatically re-render exactly what depends on them.
  No manual diffing mental model, no re-render-of-children cascade —
  dependencies are tracked at runtime. Modern Vue (3.5+) uses an efficient
  signal-like implementation.
- **Two-way binding with `v-model`** — form inputs bind directly to state,
  unlike React's controlled-component ceremony.
- **Official ecosystem** — Vue Router and Pinia (state) are first-party and
  coherent, giving some of Angular's uniformity without its weight.
- **Composition vs Options API** — the Composition API (`setup`, composables) is
  the modern default, enabling React-hooks-like logic reuse through composable
  functions.

## How a request flows

Browser loads the Vue bundle → router renders the route's component → component
`onMounted` (or a Pinia store action) calls the Express API via fetch/axios →
Express middleware handles it against MongoDB → returned JSON is assigned to
reactive refs → exactly the affected DOM updates automatically.

## Key concepts interviewers probe

- **Reactivity vs React's model** — Vue tracks dependencies and mutates; React
  re-renders and diffs. Know the trade-offs: Vue is fine-grained and automatic
  but its magic can obscure data flow; React is explicit but verbose.
- **`ref` vs `reactive`** — when each is appropriate and the `.value`
  ergonomics.
- **Composables** — logic reuse pattern; compare with React hooks and Angular
  services.
- **Lifecycle hooks** — `onMounted` vs `onServerPrefetch` and where data
  fetching belongs.
- **The shared backend fundamentals** — event loop, MongoDB schema design, JWT
  vs sessions — identical to MERN.

## Common interview questions

**Q: Why Vue over React or Angular?** Gentler learning curve than Angular, more
first-party structure than React, templates that designers and HTML-fluent
developers can read, and excellent documentation. The trade: smallest enterprise
job market of the three (though dominant in China and strong in Europe/Asia
generally).

**Q: Explain Vue's reactivity in one minute.** Reactive state is wrapped in
proxies. When a component renders, accessed properties register the component as
a dependent. When a property mutates, exactly its dependents re-render — no
virtual-DOM diff of the whole tree, no memoization ceremony.

**Q: Where does MEVN hurt in production?** Same as MERN: no typed contract
across the API, schemaless document drift, two deployables. Vue itself is rarely
the problem.
