import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { FC } from 'react';
import { PiArrowLeft, PiScales } from 'react-icons/pi';
import {
  getDeepDiveHtml,
  getInterviewGuide,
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
    title: `${guide.title} — deep dive`,
    description: guide.summary,
    alternates: { canonical: `/interview/${guide.slug}` },
  };
}

const DeepDivePage: FC<{ params: Promise<{ slug: string }> }> = async ({
  params,
}) => {
  const { slug } = await params;
  const guide = getInterviewGuide(slug);
  if (!guide) notFound();
  const html = getDeepDiveHtml(slug);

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
          href={`/interview/${guide.slug}/why`}
          className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold transition-colors">
          <PiScales className="h-3.5 w-3.5" />
          Why {guide.title}? — decision analysis
        </Link>
      </nav>
      <article
        className="markdown"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
};

export default DeepDivePage;
