# 06 — API specification

No runtime API — the project is static. The "API" is the generated artifact
surface.

## Artifacts

| Artifact                          | Producer        | Consumer         |
| --------------------------------- | --------------- | ---------------- |
| `README.md`                       | `export:readme` | GitHub readers   |
| `packages/data/resources.db`      | `export:sqlite` | SQLite consumers |
| `landing/src/data/resources.json` | `export:json`   | landing build    |
| `landing/public/llms.txt`         | `export:json`   | LLM crawlers     |
| `landing/public/data/*`           | `export:json`   | data consumers   |

## Guarantees

- Text artifacts regenerate byte-identically from the canonical data; CI fails
  when committed README/JSON/public-data output is stale
- `resources.json` rows follow `schema.json` — the versioned data contract
- Resource objects carry the derived `type` and `slug` fields in addition to the
  CSV columns
