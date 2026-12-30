import type { Metadata } from 'next';
import type { FC } from 'react';
import Link from 'next/link';
import {
  PiArrowRight,
  PiChartLine,
  PiCloud,
  PiDesktop,
  PiDeviceMobile,
  PiGameController,
  PiGlobe,
  PiTerminal,
} from 'react-icons/pi';

import Directory from '@/components/Directory';
import HeroSearch from '@/components/HeroSearch';
import ResourceCard from '@/components/ResourceCard';
import { getCategories, getResources, getTypes } from '@/lib/resources';
import type { Resource } from '@awesome-techstack/data/resources';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/awesome-techstack';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-techstack' : '';

const CATEGORY_ICONS: Record<string, FC<{ className?: string }>> = {
  Web: PiGlobe,
  Mobile: PiDeviceMobile,
  Desktop: PiDesktop,
  Game: PiGameController,
  CLI: PiTerminal,
  'Data Science': PiChartLine,
  Infrastructure: PiCloud,
};

const FEATURED_NAMES = [
  'React',
  'Tailwind CSS',
  'PostgreSQL',
  'Kubernetes',
  'Apache Kafka',
  'GraphQL',
  'Docker',
  'PyTorch',
];

const Home: FC = () => {
  const items = getResources();
  const categories = getCategories();
  const types = getTypes();
  const platforms = new Set(
    items.flatMap((item) => item.platform.split(';')).filter(Boolean)
  ).size;
  const subcategories = new Set(items.map((item) => item.subcategory)).size;

  const countByCategory = (name: string): number =>
    items.filter((item: Resource) => item.category === name).length;

  const byName = new Map<string, Resource>();
  for (const item of items) {
    if (!byName.has(item.name)) byName.set(item.name, item);
  }
  const featured = FEATURED_NAMES.flatMap((name) => {
    const item = byName.get(name);
    return item ? [item] : [];
  });

  return (
    <main id="top" className="mx-auto w-full max-w-6xl px-5">
      {/* Hero */}
      <section className="border-base-300 pt-16 pb-12 text-center sm:pt-24">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
        <img
          src={`${BASE}/logo.svg`}
          alt=""
          className="mx-auto mb-6 h-16 w-16"
          width={64}
          height={64}
        />
        <h1 className="text-base-content text-4xl font-bold tracking-tight sm:text-5xl">
          The tech stack landscape, structured.
        </h1>
        <p className="text-base-content/60 mx-auto mt-4 max-w-2xl text-lg">
          A machine-readable database of languages, frameworks, databases,
          runtimes, cloud infrastructure and coherent stacks — including
          publicly documented company stacks — reusable as open data.
        </p>
        <div className="mt-8">
          <Reveal mode="animate" duration={0.55} y={24}>
            <HeroSearch />
          </Reveal>
        </div>
        <dl className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
          {[
            [`${items.length}`, 'resources'],
            [`${categories.length}`, 'categories'],
            [`${types.length}`, 'types'],
            [`${subcategories}`, 'subcategories'],
            [`${platforms}`, 'platforms'],
          ].map(([value, label]) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="text-base-content font-semibold">{value}</dt>
              <dd className="text-base-content/50">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Explore by category */}
      <section aria-labelledby="categories-heading" className="py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2
            id="categories-heading"
            className="text-base-content text-2xl font-bold">
            Explore by category
          </h2>
          <span className="text-base-content/50 text-sm">
            {categories.length} categories
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat] ?? PiGlobe;
            return (
              <Link
                key={cat}
                href={`/?category=${encodeURIComponent(cat)}`}
                className="card border-base-300 bg-base-100 hover:border-primary/40 group border transition-colors">
                <div className="card-body gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <Icon className="text-primary h-5 w-5" />
                    <span className="text-base-content/40 text-xs font-medium">
                      {countByCategory(cat)}
                    </span>
                  </div>
                  <h3 className="group-hover:text-primary text-sm font-semibold transition-colors">
                    {cat}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured resources */}
      <section aria-labelledby="featured-heading" className="py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2
            id="featured-heading"
            className="text-base-content text-2xl font-bold">
            Featured resources
          </h2>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline">
            Suggest one <PiArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>
      </section>

      {/* Full directory */}
      <section aria-labelledby="directory-heading" className="py-10">
        <h2 id="directory-heading" className="sr-only">
          Resource directory
        </h2>
        <Directory items={items} categories={categories} types={types} />
      </section>

      <footer className="border-base-300 text-base-content/50 mt-8 border-t py-8 text-center text-sm">
        Entries live in{' '}
        <code className="bg-base-200 rounded px-1.5 py-0.5 text-xs">
          packages/data/resources.csv
        </code>{' '}
        — see{' '}
        <a
          href={`${GITHUB}/blob/master/CONTRIBUTING.md`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline">
          CONTRIBUTING.md
        </a>{' '}
        to add one.
      </footer>
    </main>
  );
};

export default Home;
