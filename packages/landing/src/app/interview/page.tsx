import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';
import { PiBookOpenText, PiScales } from 'react-icons/pi';
import { listInterviewGuides } from '@/lib/interview';

export const metadata: Metadata = {
  title: 'Interview Prep',
  description:
    'Deep-dive guides and why-this-stack analyses for canonical technology stacks — components, architecture, interview questions, pros, cons and comparisons.',
  alternates: { canonical: '/interview' },
};

const InterviewIndexPage: FC = () => {
  const guides = listInterviewGuides();
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12">
      <header className="mb-10 max-w-2xl">
        <p className="badge badge-outline mb-3">Interview Prep</p>
        <h1 className="text-base-content text-3xl font-bold tracking-tight">
          Technology stack interview guides
        </h1>
        <p className="text-base-content/60 mt-3 text-lg leading-relaxed">
          Each canonical stack ships with two documents: a deep dive into how
          the pieces fit together, and a decision analysis covering why teams
          choose it, the trade-offs, and how it compares to alternatives.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="card border-base-300 bg-base-100 border">
            <div className="card-body gap-3 p-5">
              <h2 className="card-title text-base-content text-lg">
                {guide.title}
              </h2>
              <p className="text-base-content/60 text-sm leading-relaxed">
                {guide.summary}
              </p>
              <p className="text-base-content/45 text-xs">
                {guide.stack.join(' · ')}
              </p>
              <div className="card-actions mt-2">
                <Link
                  href={`/interview/${guide.slug}`}
                  className="btn btn-primary btn-sm gap-1.5">
                  <PiBookOpenText className="h-4 w-4" /> Deep dive
                </Link>
                <Link
                  href={`/interview/${guide.slug}/why`}
                  className="btn btn-outline btn-sm gap-1.5">
                  <PiScales className="h-4 w-4" /> Why this stack
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default InterviewIndexPage;
