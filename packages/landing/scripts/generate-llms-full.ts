// Generates public/llms-full.txt — all interview-prep content inlined in one
// file for single-shot LLM ingestion. Run: node scripts/generate-llms-full.ts
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const SITE = 'https://hieudoanm.github.io/awesome-techstack';

const parts: string[] = [
  '# Awesome Techstack — interview preparation content',
  '',
  '> Complete interview-preparation content from awesome-techstack: canonical technology stack guides and per-technology deep dives, decision analyses and common interview questions with worked answers.',
  `> Source: ${SITE}/ — license CC0-1.0`,
  '',
];

const interviewDir = join(ROOT, 'src', 'content', 'interview');
if (existsSync(interviewDir)) {
  parts.push('', '# Canonical stack guides', '');
  for (const file of readdirSync(interviewDir).sort()) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/-(deep-dive|why)\.md$/, '');
    const kind = file.includes('why') ? 'why' : 'deep-dive';
    const url =
      kind === 'why'
        ? `${SITE}/interview/${slug}/why`
        : `${SITE}/interview/${slug}`;
    parts.push('', `<!-- source: ${url} -->`, '');
    parts.push(readFileSync(join(interviewDir, file), 'utf8').trim());
  }
}

const mdDir = join(ROOT, 'md');
if (existsSync(mdDir)) {
  parts.push('', '# Per-technology interview preparation', '');
  for (const id of readdirSync(mdDir).sort()) {
    const dir = join(mdDir, id);
    for (const file of ['deep-dive.md', 'why.md', 'common-questions.md']) {
      const path = join(dir, file);
      if (!existsSync(path)) continue;
      parts.push('', `<!-- source: ${SITE}/resources/${id} -->`, '');
      parts.push(readFileSync(path, 'utf8').trim());
    }
  }
}

mkdirSync(join(ROOT, 'public'), { recursive: true });
writeFileSync(join(ROOT, 'public', 'llms-full.txt'), `${parts.join('\n')}\n`);
console.log('wrote public/llms-full.txt');
