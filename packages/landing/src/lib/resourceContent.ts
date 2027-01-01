import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

const CONTENT_DIR = join(process.cwd(), 'md');

export interface ResourceContent {
  deepDiveHtml: string;
  whyHtml: string;
  questionsHtml: string;
  faq: { question: string; answerHtml: string }[];
}

const readMarkdown = (file: string): string =>
  marked.parse(readFileSync(file, 'utf8'), { async: false }) as string;

/** Parse `**Q: ...?**` question blocks from common-questions markdown. */
export const parseFaq = (
  markdown: string
): { question: string; answerHtml: string }[] => {
  const blocks = markdown.split(/\*\*Q: /).slice(1);
  return blocks.map((block) => {
    const endOfQuestion = block.indexOf('**');
    const question = block.slice(0, endOfQuestion).trim();
    const answerMarkdown = block.slice(endOfQuestion + 2).trim();
    return {
      question,
      answerHtml: marked.parse(answerMarkdown, { async: false }) as string,
    };
  });
};

export const listResourceContentIds = (): string[] => {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
};

export const hasResourceContent = (id: string): boolean =>
  existsSync(join(CONTENT_DIR, id, 'deep-dive.md'));

export const getResourceContent = (id: string): ResourceContent | undefined => {
  const dir = join(CONTENT_DIR, id);
  const deepDive = join(dir, 'deep-dive.md');
  if (!existsSync(deepDive)) return undefined;
  const questionsMarkdown = readFileSync(
    join(dir, 'common-questions.md'),
    'utf8'
  );
  return {
    deepDiveHtml: readMarkdown(deepDive),
    whyHtml: readMarkdown(join(dir, 'why.md')),
    questionsHtml: readMarkdown(join(dir, 'common-questions.md')),
    faq: parseFaq(questionsMarkdown),
  };
};
