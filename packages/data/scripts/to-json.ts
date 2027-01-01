// Export resources.csv → packages/landing/src/data/resources.json and
// regenerate packages/landing/public/llms.txt.
// Run: node scripts/to-json.ts  (Node 26 strips types natively)

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { listCategories, parseResources } from '../resources.ts';

const HERE = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(HERE, '..');
const LANDING = join(HERE, '..', '..', 'landing');
const CSV_PATH = join(DATA_DIR, 'resources.csv');
const OUT_PATH = join(LANDING, 'src', 'data', 'resources.json');
const PUBLIC_DIR = join(LANDING, 'public');
const PUBLIC_DATA_DIR = join(PUBLIC_DIR, 'data');
const LLMS_PATH = join(PUBLIC_DIR, 'llms.txt');
const SITE = 'https://hieudoanm.github.io/awesome-techstack';
const REPO = 'https://github.com/hieudoanm/awesome-techstack';

const items = parseResources(readFileSync(CSV_PATH, 'utf8'));
mkdirSync(dirname(OUT_PATH), { recursive: true });
mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
const json = `${JSON.stringify(items, null, 2)}\n`;
writeFileSync(OUT_PATH, json);
writeFileSync(join(PUBLIC_DATA_DIR, 'resources.json'), json);
for (const file of [
  'resources.csv',
  'collections.json',
  'project-ideas.csv',
  'schema.json',
]) {
  copyFileSync(join(DATA_DIR, file), join(PUBLIC_DATA_DIR, file));
}

const llms = `# Awesome Techstack

> A structured, machine-readable directory of technology stack resources — languages, frameworks, databases, cloud platforms and stack collections with stable identifiers, taxonomy and evidence-based decision metadata. ${items.length} resources in ${listCategories(items).length} categories, maintained as open data.

- Repository: ${REPO}
- Site: ${SITE}/
- Data (CSV): ${REPO}/blob/master/packages/data/resources.csv
- Data schema: ${REPO}/blob/master/packages/data/schema.json
- Dataset license: CC0-1.0
- Contributing: ${REPO}/blob/master/CONTRIBUTING.md

## Dataset fields

Resources include stable IDs, category/subcategory taxonomy, status and verification dates, authoritative URLs, social links, and decision metadata where evidenced: access cost, license, technology role and application platform. Empty metadata fields mean unknown or not applicable; do not infer missing values. Curated collections are grouped into Company Stacks — publicly documented representative stacks from popular technology companies with source links — and Reference Stacks. Project ideas are exported alongside the resource rows.

## Directory

- [Full directory with search and filters](${SITE}/)
- [Collection series](${SITE}/collections)
- [Interview preparation guides](${SITE}/interview)

## Interview preparation

The site publishes interview-preparation content in two forms. Canonical stack guides at ${SITE}/interview/<stack> cover architecture deep dives, and ${SITE}/interview/<stack>/why covers adoption rationale, pros and cons, and comparisons with alternative stacks. Individual resource pages at ${SITE}/resources/<slug> embed per-technology deep dives, decision analyses and common interview questions with worked answers for major technologies (e.g. apache-kafka, kubernetes, postgresql, react, aws). These pages carry FAQPage and TechArticle structured data.

## Full content

- [Complete interview-preparation content in one file](${SITE}/llms-full.txt) — all stack guides and per-technology content inlined for single-shot ingestion.
`;

writeFileSync(LLMS_PATH, llms);

console.log(`wrote ${items.length} items → ${OUT_PATH} (+ llms.txt)`);
