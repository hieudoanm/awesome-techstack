# 08 — Tech stack

## Data

- Node 26 native TypeScript (type stripping) — erasable syntax only
- `node:sqlite` for the SQLite export — no native dependencies
- No runtime dependencies in `packages/data`

## Landing

- Next.js 16 App Router, `output: "export"`, Turbopack
- React 19, TypeScript strict
- Tailwind CSS v4 + DaisyUI v5
- Vitest + Testing Library

## Workspace

- pnpm 12 + Turborepo
- prettier + eslint; husky + lint-staged + commitlint
- GitHub Actions: `ci-landing.yaml` (validate/build/deploy),
  `resource-health.yaml` (scheduled URL checks)
