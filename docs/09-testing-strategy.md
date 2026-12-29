# 09 — Testing strategy

## Data

- `validate` is the primary test: schema sync, controlled vocabularies,
  duplicate ids/urls, URL formats, date formats — errors fail CI
- `resources.test.ts` covers the parser (derived type/slug, tag splitting)

## Landing

- Per-file route tests in `src/app/**/__tests__/` (home, collections, resource
  detail pages, layout, error, loading, not-found, global-error, sitemap)
- Component behaviour tests in `src/components/__tests__/` — behaviour, not
  implementation
- `vi.mock('next/navigation')` boilerplate per file; no shared test state

## CI gates

- typecheck, lint (eslint + prettier), test, build, validate, export-freshness,
  awesome-lint — all must pass
