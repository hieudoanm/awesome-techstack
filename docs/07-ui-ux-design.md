# 07 — UI/UX design

Static multi-route directory site.

## Layout

- Hero: logo, one-line pitch, search input, dataset statistics
- Category grid: one card per category with entry counts, deep-linking to the
  filtered directory (`/?category=…`)
- Featured resources: curated cards
- Directory: full catalogue grouped by category with text search and
  category/type/role/platform filters
- Collections: searchable index plus one static page per coherent stack
- Footer: pointer to `resources.csv` and CONTRIBUTING.md

## Conventions

- Tailwind CSS v4 + DaisyUI v5; themes `awesome-techstack-light` /
  `awesome-techstack-dark` on `<html data-theme>`, storage key
  `awesome-techstack-theme`
- Phosphor icons (`react-icons/pi`) only
- Resource names link to internal detail pages; external icons link to the
  resource website and socials
- Grayscale-first palette; monospace reserved for code/paths
