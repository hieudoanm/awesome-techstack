# 01 — Requirements

## Functional

- Maintain every resource as one row in `packages/data/resources.csv`
- Validate the dataset in CI (schema, controlled vocabularies, duplicates)
- Generate README.md, JSON and SQLite exports from the dataset; CI fails when
  committed output is stale
- Render the dataset as a searchable, filterable static website at `/`
- Pass `awesome-lint` on the generated README

## Non-functional

- Fully static — no server runtime anywhere
- Reproducible: every generated artifact regenerates byte-identically from the
  canonical data
- Node 26 native TypeScript (type stripping) for data scripts — no build step
- Fast gates: typecheck, lint, test and build all run locally in seconds

## Constraints

- `id` values are stable identifiers — never renamed once assigned
- Metadata fields are evidence-based: empty means unknown, never inferred
