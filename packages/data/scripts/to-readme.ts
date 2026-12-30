// Regenerate the root README.md as an awesome-list from resources.csv.
// Run: node scripts/to-readme.ts  (Node 26 strips types natively)
// The README is GENERATED — edit resources.csv / collections.json, not this file.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const CSV_PATH = join(HERE, '..', 'resources.csv');
const COLLECTIONS_PATH = join(HERE, '..', 'collections.json');
const README_PATH = join(HERE, '..', '..', '..', 'README.md');

const REPO = 'https://github.com/hieudoanm/awesome-techstack';
const SITE = 'https://hieudoanm.github.io/awesome-techstack';

const SOCIAL_LABELS = [
  ['githubUrl', 'GitHub'],
  ['linkedinUrl', 'LinkedIn'],
  ['instagramUrl', 'Instagram'],
  ['twitterUrl', 'X'],
  ['youtubeUrl', 'YouTube'],
] as const;

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
const categories = listCategories(items);
const platforms = new Set(
  items.flatMap((item) => item.platform.split(';')).filter(Boolean)
).size;

const collections = (
  JSON.parse(readFileSync(COLLECTIONS_PATH, 'utf8')) as {
    collections: {
      slug: string;
      title: string;
      series: string;
      description: string;
      ids: string[];
    }[];
  }
).collections;

const companyStackCount = collections.filter(
  (collection) => collection.series === 'Company Stacks'
).length;

const tagText = (value: string): string => value.split(';').join('/');

const sentence = (text: string): string =>
  /[.!?]$/.test(text) ? text : `${text}.`;

const entryLine = (item: (typeof items)[number]): string => {
  const links = SOCIAL_LABELS.filter(([key]) => item[key] !== '')
    .map(([key, label]) => `[${label}](${item[key]})`)
    .join(' · ');
  const location = [item.city, item.country].filter(Boolean).join(', ');
  const metadata = [
    item.access === '' ? '' : `access:${item.access}`,
    item.license === '' ? '' : `license:${item.license}`,
    item.platform === '' ? '' : `platform:${tagText(item.platform)}`,
    item.modality === '' ? '' : `role:${tagText(item.modality)}`,
  ]
    .filter(Boolean)
    .join(' · ');
  const parts = [
    `- [${item.name}](${item.url}) - ${sentence(item.description)}`,
    location === '' ? '' : `_${location}_`,
    metadata === '' ? '' : `(${metadata})`,
    links,
  ].filter((part) => part !== '');
  return sentence(parts.join(' · '));
};

const groupBySubcategory = (
  categoryItems: (typeof items)[number][]
): [string, (typeof items)[number][]][] => {
  const groups = new Map<string, (typeof items)[number][]>();
  for (const item of categoryItems) {
    const key = item.subcategory || 'General';
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return [...groups.entries()];
};

const sections = categories
  .map((category) => {
    const categoryItems = items.filter((item) => item.category === category);
    const groups = groupBySubcategory(categoryItems)
      .map(
        ([subcategory, group]) =>
          `### ${subcategory}\n\n${group.map(entryLine).join('\n')}\n`
      )
      .join('\n');
    return `## ${category}\n\n${groups}`;
  })
  .join('\n');

// GitHub heading anchors: lowercase, strip punctuation, each space → '-'
// (no collapsing — "Books & Papers" anchors to #books--papers).
const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/ /g, '-');

const countByCategory = (name: string): number =>
  items.filter((item) => item.category === name).length;

const markdownTable = (
  headers: string[],
  rows: string[][],
  rightAlignedColumns: number[] = []
): string => {
  const widths = headers.map((header, index) =>
    Math.max(header.length, 3, ...rows.map((row) => row[index].length))
  );
  const renderRow = (row: string[]): string =>
    `| ${row
      .map((cell, index) =>
        rightAlignedColumns.includes(index)
          ? cell.padStart(widths[index])
          : cell.padEnd(widths[index])
      )
      .join(' | ')} |`;
  const separator = widths.map((width, index) =>
    rightAlignedColumns.includes(index)
      ? `${'-'.repeat(width - 1)}:`
      : '-'.repeat(width)
  );
  return [
    renderRow(headers),
    `| ${separator.join(' | ')} |`,
    ...rows.map(renderRow),
  ].join('\n');
};

// Category navigation table: name (anchor link) + resource count.
const categoryNav = markdownTable(
  ['Category', 'Resources'],
  categories.map((cat) => [cat, String(countByCategory(cat))]),
  [1]
);

const contents = [
  'Overview',
  'At a glance',
  'Explore categories',
  'Resource directory',
  ...categories,
  'Inclusion criteria',
  'About',
]
  .map((heading) => `- [${heading}](#${slugify(heading)})`)
  .join('\n');

const atAGlance = markdownTable(
  ['', '', '', ''],
  [
    [
      `**${items.length}** resources`,
      `**${categories.length}** categories`,
      `**${platforms}** platforms`,
      `**${collections.length}** stacks`,
    ],
  ]
);

const badge = (label: string, value: string, color: string): string =>
  `![${label}](https://img.shields.io/badge/${label}-${value}-${color})`;

const markdown = `# Awesome Techstack [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

${badge('resources', String(items.length), '2dd4bf')} ${badge('categories', String(categories.length), '7c6cf0')} [![Contributors](https://img.shields.io/github/contributors/${REPO.replace('https://github.com/', '')})](${REPO}/graphs/contributors) [![Stars](https://img.shields.io/github/stars/${REPO.replace('https://github.com/', '')}?style=flat)](${REPO})

![Awesome Techstack — a structured technology stack directory](assets/branding/svg/og.svg)

A structured, machine-readable directory of the technology stack landscape.

Discover frameworks, languages, runtimes, databases, application platforms and developer tools — with stable identifiers, taxonomy, coherent stack collections and reusable open-data exports.


## Contents

${contents}

## Overview

Awesome Techstack is a curated, community-maintained directory of technology stack resources: frameworks, languages, runtimes, databases, cloud and application platforms, backend services, developer tools, game engines, CLI tools and data-science environments. It is built for developers comparing technologies, assembling coherent project stacks and studying how large technology companies build production systems.

The catalogue is maintained as structured data — one row per resource in \`packages/data/resources.csv\` — and rendered both here and on the searchable website. Entries carry technology-role and application-platform tags where available. [Collections](${SITE}/collections) are grouped into series: **Company Stacks** (${companyStackCount} publicly documented representative stacks from popular technology companies, with source links) and **Reference Stacks** (coherent technology combinations derived from the original VibeSlotCode dataset). The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

${atAGlance}

## Explore categories

${categoryNav}

## Resource directory

The full catalogue below is generated from \`packages/data/resources.csv\`. Parenthesised values are labelled decision metadata for access cost, license, application platform and technology role when available. The [website](${SITE}) adds full-text search across those fields, and filtering by category, type and metadata.

${sections}
---

## Contributing

Help grow the technology stack directory. Contributions of useful frameworks, languages, runtimes, databases, cloud platforms, developer tools and publicly documented company-stack corrections are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in \`packages/data/resources.csv\` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in \`packages/data/collections.json\`.
- The README is generated by \`packages/data/scripts/to-readme.ts\` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to software development technology stacks.
- Has a clear, publicly accessible primary source (website, repository, paper or DOI).
- Is useful for software development, learning, prototyping or production applications.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the \`url\` column for duplicates).

## About

Awesome Techstack exists to make the technology landscape navigable and computable: a single, structured, openly licensed map of the tools and platforms developers use to build software. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: \`packages/data/resources.csv\` (resources), \`packages/data/collections.json\` (collections). Exports are generated into the landing site, this README and \`resources.db\` — all reproducible via the scripts in \`packages/data/scripts/\`.
`;

writeFileSync(README_PATH, markdown);
console.log(
  `wrote README.md — ${items.length} entries across ${categories.length} categories`
);
