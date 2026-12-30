# 02 — Features

## Current

- Canonical CSV dataset with schema validation (`pnpm validate`)
- Generated README.md passing awesome-lint (`export:readme`)
- JSON + SQLite exports (`export:json`, `export:sqlite`)
- `llms.txt` dataset summary for LLM consumers
- Static website at `/`: hero, category grid, featured resources, full directory
  with text search and category/type/role/platform filters
- Static detail routes for every resource (`/resources/[slug]`) and curated
  stack collection (`/collections` + `/collections/[slug]`), with collections
  grouped into Company Stacks and Reference Stacks series
- Public open-data mirrors under `public/data/`
- GitHub enrichment dry-run (`enrich:github`) and URL health report
  (`check:health`)

## Deliberately absent

- Benchmarks, rankings or opinionated comparison scores
- A runtime API or server-rendered backend

## Planned

- Dataset expansion by contributing agents against the documented schema
