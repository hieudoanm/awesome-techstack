# 04 — Architecture

pnpm/turbo monorepo.

## Packages

- `packages/data` — canonical dataset (`resources.csv`, `collections.json`,
  `schema.json`) plus validation/export scripts
- `packages/landing` — Next.js 16 static-export website rendering the dataset at
  the directory, resource and collection routes

## Data flow

```
packages/data/resources.csv ──► README.md (generated)
                          ├─► resources.db (SQLite)
                          ├─► src/data/resources.json ──► static HTML
                          ├─► public/data mirrors
                          └──► llms.txt
```

The dataset is the single source of truth; README and website are views.

## Conventions

- No server runtime anywhere: the site is fully static
- Landing consumes the JSON at build time — never hardcoded entries
- Validation runs in CI: awesome-lint, schema checks, export freshness, site
  build
