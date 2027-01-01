// Generates per-page OG images (PNG) for interview guides and resource
// content pages into public/og/. Run: node scripts/generate-og-images.ts
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const OUT = join(ROOT, 'public', 'og');
mkdirSync(OUT, { recursive: true });

const escapeXml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const render = (title: string, subtitle: string): Buffer => {
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#10182b"/>
  <rect x="48" y="48" width="1104" height="534" rx="18" fill="none" stroke="#3b82f6" stroke-width="3"/>
  <text x="96" y="140" font-family="monospace" font-size="34" fill="#3b82f6">awesome-techstack</text>
  <text x="96" y="330" font-family="sans-serif" font-size="72" font-weight="bold" fill="#f1f5f9">${escapeXml(title)}</text>
  <text x="96" y="420" font-family="sans-serif" font-size="36" fill="#94a3b8">${escapeXml(subtitle)}</text>
  <text x="96" y="530" font-family="monospace" font-size="26" fill="#64748b">hieudoanm.github.io/awesome-techstack</text>
</svg>`;
  return Buffer.from(svg);
};

const targets: { file: string; title: string; subtitle: string }[] = [];

const interviewDir = join(ROOT, 'src', 'content', 'interview');
for (const file of readdirSync(interviewDir)) {
  if (!file.endsWith('-deep-dive.md')) continue;
  const slug = file.replace('-deep-dive.md', '');
  const title = readFileSync(join(interviewDir, file), 'utf8')
    .split('\n')[0]
    .replace(/^#\s*/, '');
  targets.push({
    file: `interview-${slug}.png`,
    title: title.replace(/ deep dive$/i, ''),
    subtitle: 'Interview deep dive + decision analysis',
  });
}

const mdDir = join(ROOT, 'md');
for (const id of readdirSync(mdDir)) {
  const file = join(mdDir, id, 'deep-dive.md');
  if (!existsSync(file)) continue;
  const title = readFileSync(file, 'utf8').split('\n')[0].replace(/^#\s*/, '');
  targets.push({
    file: `resource-${id}.png`,
    title: title.replace(/ deep dive$/i, ''),
    subtitle: 'Deep dive · why · common interview questions',
  });
}

for (const target of targets) {
  const png = await sharp(render(target.title, target.subtitle))
    .png()
    .toBuffer();
  writeFileSync(join(OUT, target.file), png);
}
console.log(`wrote ${targets.length} OG images`);
