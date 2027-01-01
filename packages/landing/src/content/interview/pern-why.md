# Why PERN? — decision analysis

## Why teams choose it

PERN is what MERN grows up into. Teams keep the productive JavaScript-everything
upper half — React plus Express on Node — and swap the database for the one that
fits most real domains: relational, transactional, correct-by-constraint
PostgreSQL. It is arguably the most sensible of the acronym stacks as a default.

## Pros

- **Relational correctness where it matters** — foreign keys, constraints and
  transactions enforced by the database, not by application discipline.
- **JSONB escape hatch** — document-shaped flexibility is available per-column
  without giving up the relational core.
- **PostgreSQL is the modern default** — enormous community, mature extensions
  (PostGIS, pgvector), and every cloud hosts it managed.
- **All the JavaScript-everything benefits of MERN** — one language, huge
  ecosystem, abundant hiring.
- **SQL is a durable career skill** — transferable to every other stack and
  employer.

## Cons

- **Explicit impedance mismatch** — rows are not objects; the mapping layer (ORM
  or hand-rolled) is real work MongoDB skips.
- **Migrations are ceremony** — schema evolution is explicit and operationally
  careful, especially zero-downtime changes.
- **Same untyped API boundary as MERN** — nothing connects the Express response
  shape to the React client's expectations.
- **Joins at scale need care** — N+1s and missing indexes are the classic
  production incidents.

## Compared to alternatives

|                               | PERN vs alternative                                                                                                                                                                                                                             |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs MERN**                   | The defining comparison. PostgreSQL fits relational domains (which is most domains) and enforces integrity; MongoDB fits document-shaped data and loose schemas. Modern consensus favors PERN as the default unless the document case is clear. |
| **vs T3**                     | T3 is essentially PERN modernized: Next.js merges the two deployables, tRPC types the boundary, Prisma types the database access. PERN survives where a standalone API serves multiple clients or the team prefers unopinionated pieces.        |
| **vs Rails/Django monoliths** | Monoliths collapse the API entirely — server-rendered, one deployable, drastically less tooling. PERN wins when the UI genuinely needs SPA-level interactivity or multiple clients share the API.                                               |
| **vs LAMP**                   | Same relational core, different era: PHP server-rendering vs JavaScript SPA. LAMP is simpler operationally; PERN richer interactively.                                                                                                          |

## When to pick it

Pick PERN when you want the JavaScript full-stack story with a database you will
not regret in three years — which makes it the safest acronym-stack default for
most new products that genuinely need an SPA.

## Interview talking points

- The MERN/PERN comparison is the expected question — have a principled
  document-vs-relational position, not a taste preference.
- Know N+1, transactions and indexing cold; relational depth is what
  distinguishes PERN interviews.
- Mention JSONB proactively — it shows you know the false dichotomy.
