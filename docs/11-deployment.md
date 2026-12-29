# 11 — Deployment

## Website

- GitHub Pages at `https://hieudoanm.github.io/awesome-techstack/` — project
  site, `basePath`/`assetPrefix` = `/awesome-techstack` in production builds
- `ci-landing.yaml` builds `packages/landing/out/` and deploys on master
- No server, no edge functions — static files only

## Data artifacts

- `resources.json`, README and `public/data` mirrors are committed generated
  artifacts with freshness enforced in CI. `resources.db` is a reproducible
  local export and is gitignored like the sibling awesome repositories.

## Required secrets/settings

- Pages enabled with GitHub Actions as the source
- No additional secrets — `GITHUB_TOKEN` suffices
