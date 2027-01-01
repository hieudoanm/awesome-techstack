# React deep dive

React is the dominant UI library — a declarative, component-based model where UI
is a function of state. It won the frontend not through being a framework but
through being a small, composable idea executed well: describe what the UI
should look like, and React figures out the DOM mutations.

## The core model

**UI = f(state)**. Components are functions returning descriptions of UI (JSX
elements). When state changes, React re-invokes the function and reconciles the
new element tree against the previous one — the "virtual DOM diff" — applying
minimal mutations to the real DOM. Key implications: rendering must be pure
(same inputs, same output, no side effects), and identity across renders is
tracked by position and **keys** — the reason list keys must be stable and
unique.

## Hooks — the stateful model

- **`useState`** — local component state. Updates are batched and asynchronous;
  the updater form (`setCount(c => c + 1)`) is correct when next state depends
  on previous.
- **`useEffect`** — synchronization with external systems, NOT a lifecycle event
  bus. The mental model: "keep X synchronized with Y," with the dependency array
  declaring what Y is. Effects run after render/paint; cleanups run before
  re-running.
- **`useMemo`/`useCallback`** — memoization for expensive computation and
  referential stability, primarily as optimization for memoized children —
  overuse is a code smell.
- **`useRef`** — mutable container persisting across renders without causing
  them: DOM handles, timers, previous values.
- **Rules of hooks** — top level only, never conditional: hooks are matched by
  call order across renders. This constraint is the price of the model's
  simplicity.

## Rendering behavior

The questions interviewers actually probe:

- When does a component re-render? When its state changes, its parent
  re-renders, or context it consumes changes. **Props changing is not the
  trigger — parent rendering is.**
- `React.memo` skips re-rendering when props are shallowly equal — effective
  only with stable references (hence useCallback/useMemo).
- Strict mode double-invokes renders in development to surface impurity.
- Batching: multiple state updates in one event commit in a single render.

## The modern architecture: Server Components

React Server Components (canonically in Next.js) split the tree: server
components render on the server, ship zero JavaScript, and can directly access
backends; client components (`'use client'`) hydrate for interactivity. The
serialization boundary between them — what props can cross — is the new frontier
interview topic.

## The ecosystem reality

React is a library, not a framework: routing, data fetching and state management
are ecosystem choices (TanStack Query, Redux/Zustand, Next.js/Remix as
meta-frameworks). This freedom is both its strength and its fragmentation cost.
Data fetching best practice has converged on server-state libraries (TanStack
Query) over hand-rolled useEffect fetching — knowing why (caching, dedup,
staleness, race handling) is expected knowledge.
