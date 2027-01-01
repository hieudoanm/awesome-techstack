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

export const dynamicParams = false;

export function generateStaticParams() {
  return listInterviewGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getInterviewGuide(slug);
  if (!guide) return {};
  return {
    title: `Why ${guide.title}? — decision analysis`,
    description: `Why teams choose the ${guide.title} stack — pros, cons and comparisons with alternatives.`,
    alternates: { canonical: `/interview/${guide.slug}/why` },
  };
}

const WhyPage: FC<{ params: Promise<{ slug: string }> }> = async ({
  params,
}) => {
  const { slug } = await params;
  const guide = getInterviewGuide(slug);
  if (!guide) notFound();
  const html = getWhyHtml(slug);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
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
    </main>
  );
};

export default WhyPage;
