import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

export interface InterviewGuide {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
}

/**
 * Interview-prep guides. Each entry expects two markdown documents in
 * `src/content/interview/`: `<slug>-deep-dive.md` and `<slug>-why.md`.
 */
export const INTERVIEW_GUIDES: InterviewGuide[] = [
  {
    slug: 'mern',
    title: 'MERN',
    summary:
      'MongoDB, Express.js, React and Node.js — the most widely taught JavaScript full-stack combination.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    slug: 'mean',
    title: 'MEAN',
    summary:
      'MongoDB, Express.js, Angular and Node.js — the original all-JavaScript acronym stack.',
    stack: ['MongoDB', 'Express.js', 'Angular', 'Node.js'],
  },
  {
    slug: 'mevn',
    title: 'MEVN',
    summary:
      'MongoDB, Express.js, Vue and Node.js — the Vue variant of the MEAN family.',
    stack: ['MongoDB', 'Express.js', 'Vue', 'Node.js'],
  },
  {
    slug: 'pern',
    title: 'PERN',
    summary:
      'PostgreSQL, Express.js, React and Node.js — the relational MERN variant.',
    stack: ['PostgreSQL', 'Express.js', 'React', 'Node.js'],
  },
  {
    slug: 'lamp',
    title: 'LAMP',
    summary: 'Linux, Apache, MySQL, PHP — the original canonical web stack.',
    stack: ['Linux', 'Apache', 'MySQL', 'PHP'],
  },
  {
    slug: 'lemp',
    title: 'LEMP',
    summary:
      'Linux, NGINX, MySQL, PHP — the performance-oriented LAMP evolution.',
    stack: ['Linux', 'NGINX', 'MySQL', 'PHP'],
  },
  {
    slug: 't3',
    title: 'T3',
    summary:
      'Next.js, TypeScript, Tailwind CSS, tRPC and Prisma — the typesafe full-stack React stack.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'tRPC', 'Prisma'],
  },
  {
    slug: 'tall',
    title: 'TALL',
    summary:
      'Tailwind CSS, Alpine.js, Laravel and Livewire — the canonical modern PHP stack.',
    stack: ['Tailwind CSS', 'Alpine.js', 'Laravel', 'Livewire'],
  },
  {
    slug: 'vilt',
    title: 'VILT',
    summary:
      'Vue, Inertia, Laravel and Tailwind CSS — the monolith-with-SPA-feel PHP stack.',
    stack: ['Vue', 'Inertia', 'Laravel', 'Tailwind CSS'],
  },
  {
    slug: 'rails-hotwire',
    title: 'Rails + Hotwire',
    summary:
      'Ruby on Rails with Hotwire — the "majestic monolith" architecture.',
    stack: ['Ruby on Rails', 'Hotwire', 'SQLite'],
  },
  {
    slug: 'django-htmx',
    title: 'Django + htmx',
    summary: 'Django with htmx — the canonical Python hypermedia stack.',
    stack: ['Django', 'htmx', 'PostgreSQL'],
  },
];

const CONTENT_DIR = join(process.cwd(), 'src', 'content', 'interview');

const readMarkdown = (file: string): string =>
  marked.parse(readFileSync(join(CONTENT_DIR, file), 'utf8'), {
    async: false,
  }) as string;

export const listInterviewGuides = (): InterviewGuide[] =>
  INTERVIEW_GUIDES.filter((guide) =>
    readdirSync(CONTENT_DIR).includes(`${guide.slug}-deep-dive.md`)
  );

export const getInterviewGuide = (slug: string): InterviewGuide | undefined =>
  listInterviewGuides().find((guide) => guide.slug === slug);

export const getDeepDiveHtml = (slug: string): string =>
  readMarkdown(`${slug}-deep-dive.md`);

export const getWhyHtml = (slug: string): string =>
  readMarkdown(`${slug}-why.md`);
