# 12 — Operations

## Routine maintenance

- Triage `resource-health.yaml` reports: fix or archive stale URLs, update
  `last_verified` only when actually verified
- Review `enrich:github` dry-run output for license/platform metadata supported
  by evidence

## Contribution flow

- Intake via resource-specific issue forms or direct pull requests
- Rows land in `resources.csv`; validation, exports and awesome-lint run in CI —
  no manual artifact edits

## Failure modes

- Export drift: CI freshness check fails — rerun the export scripts and commit
  the output
- awesome-lint double-link: the same URL may appear only once in the README —
  dedupe in the data or the generator, not the output
