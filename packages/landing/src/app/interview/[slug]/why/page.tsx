import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { FC } from 'react';
import { PiArrowLeft, PiBookOpenText } from 'react-icons/pi';
import {
  getInterviewGuide,
  getWhyHtml,
  listInterviewGuides,
} from '@/lib/interview';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';

export const dynamicParams = false;

export function generateStaticParams() {
  return listInterviewGuides().map((guide) => ({ slug: guide.slug }));
}

const OG_BASE =
  process.env.NODE_ENV === 'production' ? '/awesome-techstack' : '';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getInterviewGuide(slug);
  if (!guide) return {};
  const path = `/interview/${guide.slug}/why`;
  const description = `Why teams choose the ${guide.title} stack — pros, cons and comparisons with alternatives.`;
  return {
    title: `Why ${guide.title}? — decision analysis`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: `Why ${guide.title}? — decision analysis`,
      description,
      images: [`${OG_BASE}/og/interview-${guide.slug}.png`],
    },
    twitter: { card: 'summary_large_image' },
  };
}

const WhyPage: FC<{ params: Promise<{ slug: string }> }> = async ({
  params,
}) => {
  const { slug } = await params;
  const guide = getInterviewGuide(slug);
  if (!guide) notFound();
  const html = getWhyHtml(slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `Why ${guide.title}? — decision analysis`,
    description: `Why teams choose the ${guide.title} stack — pros, cons and comparisons with alternatives.`,
    url: `https://hieudoanm.github.io/awesome-techstack/interview/${guide.slug}/why`,
    about: guide.stack.map((name) => ({ '@type': 'Thing', name })),
    isPartOf: {
      '@type': 'WebSite',
      name: 'Awesome Techstack',
      url: 'https://hieudoanm.github.io/awesome-techstack',
    },
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Interview prep', path: '/interview' },
    { name: guide.title, path: `/interview/${guide.slug}` },
    { name: 'Why', path: `/interview/${guide.slug}/why` },
  ]);
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbs }}
      />
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-4">
        <Link
          href="/interview"
          className="text-base-content/50 hover:text-primary inline-flex items-center gap-1.5 text-sm transition-colors">
          <PiArrowLeft className="h-3.5 w-3.5" />
          Interview prep
        </Link>
        <Link
          href={`/interview/${guide.slug}`}
          className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold transition-colors">
          <PiBookOpenText className="h-3.5 w-3.5" />
          {guide.title} deep dive
        </Link>
      </nav>
      <article
        className="markdown"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
};

export default WhyPage;
