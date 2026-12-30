# 05 — Data model

## Resource

One row per resource in `resources.csv`:

- `id` — stable lowercase-hyphen slug, never renamed or reused
- `name`, `description`, `url` — required; `url` unique across rows
- `category`, `subcategory` — required; category values are reused to keep
  filter chips tidy
- `city`, `country` — headquarters of the maintainer when applicable; empty for
  community projects
- `status` — active|archived|discontinued|unknown; `last_verified` as YYYY-MM-DD
  only when actually verified
- optional socials: `github_url`, `linkedin_url`, `instagram_url`,
  `twitter_url`, `youtube_url`
- decision metadata: `access` (free|freemium|paid|mixed), `license`
  (SPDX-style), `modality` (controlled technology-role tags), `platform`
  (lowercase-hyphen implementation tags); semicolon-separated multiples

`type` and `slug` are derived in `parseResources` — never CSV columns.

## Collection

Named grouping in `collections.json` referencing resource ids. Every collection
has a `series`; current series are `Company Stacks` and `Reference Stacks`.
Company Stacks entries are representative, non-exhaustive public snapshots and
must carry labelled `sources` linking to public engineering evidence.
Collections are rendered at `/collections` and `/collections/[slug]` and also
exported as open data for downstream consumers.

## Invariants

- `schema.json` is the versioned contract; validator enforces sync with the
  parser and controlled vocabularies
- empty metadata means unknown — never `-`, `N/A` or guesses
