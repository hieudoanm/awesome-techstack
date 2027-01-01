# MERN deep dive

MongoDB, Express.js, React and Node.js — the most widely taught and deployed
all-JavaScript full-stack combination. One language across the entire stack:
database documents, server code and client UI are all JavaScript (often
TypeScript in practice), and JSON is the native data format end to end.

## The components

**MongoDB** is a document database storing JSON-like BSON documents in
collections rather than rows in tables. There is no enforced schema at the
database level — document shape is a convention enforced by application code (or
ODMs like Mongoose). Key concepts interviewers probe: the document model and
embedding vs referencing, indexes, the aggregation pipeline, replica sets for
high availability, and sharding for horizontal scale.

**Express.js** is the minimal HTTP framework on Node.js. Its entire mental model
is middleware: a request flows through a chain of `(req, res, next)` functions —
routing, parsing, auth, error handling — until something sends a response. In
MERN it serves a REST (or sometimes GraphQL) JSON API and little else; rendering
is the client's job.

**React** builds the UI as a tree of function components driven by state. Data
flows down as props, events flow up. Hooks (`useState`, `useEffect`, `useMemo`)
manage state and side effects; data fetching typically uses TanStack Query, SWR,
or Redux Toolkit Query against the Express API.

**Node.js** is the runtime binding it together — the V8 engine with an event
loop and non-blocking I/O. The single most important interview concept: Node is
single-threaded for your JavaScript but delegates I/O to the kernel/libuv
threadpool, which is why it excels at I/O-bound API serving and struggles with
CPU-bound work.

## How a request flows

1. Browser loads static React bundle (often served by a CDN or the same Express
   server).
2. React component calls `fetch('/api/users')` (or via a query library).
3. Express routing matches the path; middleware authenticates (typically JWT
   verification), validates input, runs the handler.
4. Handler queries MongoDB through the native driver or Mongoose; documents
   serialize directly to JSON — no object-relational mapping layer.
5. JSON response renders into React state; React re-renders only the components
   whose state changed.

## Key concepts interviewers probe

- **The event loop**: phases (timers, pending callbacks, poll, check, close),
  `process.nextTick` vs `setImmediate` vs microtasks, why you must never block
  it.
- **React rendering**: reconciliation, keys in lists, why state updates are
  batched, controlled vs uncontrolled components.
- **MongoDB schema design**: when to embed (data accessed together, bounded
  growth) vs reference (many-to-many, unbounded arrays), and why "schemaless"
  really means "schema in application code".
- **Authentication**: JWT vs session cookies, where to store tokens (and the XSS
  trade-offs of localStorage vs httpOnly cookies), refresh token rotation.
- **Express structure**: middleware ordering, error-handling middleware's
  four-argument signature, separation of routes/controllers/services.

## Common interview questions

**Q: Why is MongoDB a good fit for JavaScript-heavy teams — and when is it
not?** Documents map naturally to JSON objects, so there is no impedance
mismatch and no ORM. It is a poor fit when data is highly relational with heavy
joins, or when multi-record transactional integrity is the core requirement —
PostgreSQL is usually the better default there.

**Q: What happens if you run a CPU-intensive task in a Node handler?** The event
loop blocks: every concurrent request stalls, because all userland JavaScript
shares one thread. Solutions: move work to worker threads, a separate service,
or a job queue.

**Q: How does React know when to re-render?** State or props changing schedules
a re-render of the component and its children. Reconciliation diffs the new
element tree against the previous one; keys help it match list items. Rendering
is cheap because it is pure computation — DOM writes are the expensive part
React minimizes.

**Q: Sessions or JWTs?** Sessions store state server-side (simple revocation,
needs shared session store for horizontal scaling). JWTs are stateless and scale
trivially but cannot be individually revoked without extra infrastructure — the
standard answer is short-lived access tokens plus rotating refresh tokens.

## Scaling and production concerns

- Node scales horizontally: run one process per core behind a load balancer
  (PM2, or containers on Kubernetes) — never rely on a single process.
- MongoDB scales reads with replica-set secondaries and writes with sharding;
  the shard key choice is a classic design interview question.
- The React bundle should be static assets on a CDN, code-split by route.
- The classic MERN production weaknesses: no enforced types or contracts across
  the API boundary (hence the TypeScript/tRPC drift that produced the T3 stack),
  and MongoDB's flexibility inviting inconsistent document shapes as teams grow.
