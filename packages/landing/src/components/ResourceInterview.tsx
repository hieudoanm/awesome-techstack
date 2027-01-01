import type { FC } from 'react';
import type { ResourceContent } from '@/lib/resourceContent';

const SITE_URL = 'https://hieudoanm.github.io/awesome-techstack';

const stripHtml = (html: string): string => html.replace(/<[^>]+>/g, '');

const Section: FC<{
  id: string;
  title: string;
  html: string;
}> = ({ id, title, html }) => (
  <section className="mt-12" aria-labelledby={`${id}-heading`}>
    <h2
      id={`${id}-heading`}
      className="text-base-content mb-4 text-lg font-bold">
      {title}
    </h2>
    <article className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
  </section>
);

const ResourceInterview: FC<{
  resourceName: string;
  slug: string;
  description: string;
  content: ResourceContent;
}> = ({ resourceName, slug, description, content }) => {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripHtml(item.answerHtml).trim(),
      },
    })),
  };
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${resourceName} deep dive — interview preparation`,
    description,
    about: { '@type': 'Thing', name: resourceName },
    url: `${SITE_URL}/resources/${slug}`,
    isPartOf: { '@type': 'WebSite', name: 'Awesome Techstack', url: SITE_URL },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <nav
        aria-label="Interview preparation sections"
        className="border-base-300 bg-base-200/50 mt-10 flex flex-wrap gap-2 rounded-lg border p-3 text-sm">
        <span className="text-base-content/60 font-medium">
          Interview prep:
        </span>
        <a href="#deep-dive" className="link link-hover text-primary">
          Deep dive
        </a>
        <a href="#why" className="link link-hover text-primary">
          Why {resourceName}
        </a>
        <a href="#common-questions" className="link link-hover text-primary">
          Common questions
        </a>
      </nav>
      <Section id="deep-dive" title="Deep dive" html={content.deepDiveHtml} />
      <Section
        id="why"
        title={`Why ${resourceName} — decision analysis`}
        html={content.whyHtml}
      />
      <Section
        id="common-questions"
        title="Common interview questions"
        html={content.questionsHtml}
      />
    </>
  );
};

ResourceInterview.displayName = 'ResourceInterview';

export default ResourceInterview;
