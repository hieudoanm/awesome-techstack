# @awesome-techstack/data

The canonical dataset for awesome-techstack: `resources.csv`, one row per
technology directory entry. `project-ideas.csv` preserves the auxiliary
VibeSlotCode project-idea dataset as open data.

## Schema

| Column          | Required | Description                                   |
| --------------- | -------- | --------------------------------------------- |
| `name`          | yes      | Display name                                  |
| `description`   | yes      | One-line summary                              |
| `city`          | no       | Headquarters city                             |
| `country`       | no       | Headquarters country                          |
| `category`      | yes      | Grouping label                                |
| `subcategory`   | yes      | Sub-grouping within category                  |
| `url`           | yes      | Primary link (http/https)                     |
| `github_url`    | no       | GitHub repo/org                               |
| `linkedin_url`  | no       | LinkedIn profile                              |
| `instagram_url` | no       | Instagram profile                             |
| `twitter_url`   | no       | X/Twitter profile                             |
| `youtube_url`   | no       | YouTube channel                               |
| `access`        | no       | `free`/`freemium`/`paid`/`mixed`              |
| `license`       | no       | SPDX-style license identifier                 |
| `modality`      | no       | Semicolon-separated technology-role tags      |
| `platform`      | no       | Semicolon-separated application-platform tags |

## Commands

```bash
pnpm validate   # check schema, required fields, URL format, duplicates
pnpm typecheck  # tsc --noEmit on scripts/
```

`collections.json` groups resources into series. `Company Stacks` collections
are representative public snapshots of popular company technology stacks and
carry labelled public source links; `Reference Stacks` collections are coherent
technology combinations. Both reference resources by stable `id`.

`pnpm export:json` regenerates `packages/landing/src/data/resources.json`;
`pnpm export:sqlite` writes `resources.db`; `pnpm export:readme` regenerates the
root `README.md`. `pnpm build` runs the json+sqlite exports — turbo's `^build`
ordering keeps `resources.json` fresh before the landing builds.
