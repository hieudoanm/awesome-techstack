'use client';

import type { Collection } from '@/lib/resources';
import { collectionPath } from '@/lib/resources';
import Link from 'next/link';
import type { FC } from 'react';
import { useMemo, useState } from 'react';
import { PiArrowRight, PiMagnifyingGlass } from 'react-icons/pi';

interface CollectionsGridProps {
  collections: Collection[];
}

const matches = (collection: Collection, q: string): boolean =>
  q === '' ||
  [
    collection.title,
    collection.series,
    collection.group ?? '',
    collection.description,
    ...collection.resources.flatMap((r) => [r.name, r.description]),
  ].some((field) => field.toLowerCase().includes(q));

const anchor = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const seriesAnchor = (series: string): string => `series-${anchor(series)}`;

const groupAnchor = (series: string, group: string): string =>
  `group-${anchor(series)}-${anchor(group)}`;

const groupBySeries = (collections: Collection[]): [string, Collection[]][] => {
  const groups = new Map<string, Collection[]>();
  for (const collection of collections) {
    const group = groups.get(collection.series) ?? [];
    group.push(collection);
    groups.set(collection.series, group);
  }
  return [...groups.entries()];
};

/** Split a series' collections into named groups, preserving first-seen order. */
const groupByGroup = (
  collections: Collection[]
): [string | undefined, Collection[]][] => {
  const groups = new Map<string | undefined, Collection[]>();
  for (const collection of collections) {
    const key = collection.group;
    const group = groups.get(key) ?? [];
    group.push(collection);
    groups.set(key, group);
  }
  return [...groups.entries()];
};

const CollectionCard: FC<{ collection: Collection }> = ({ collection }) => (
  <Link
    href={collectionPath(collection)}
    className="card border-base-300 bg-base-100 hover:border-primary/50 group border transition-colors">
    <div className="card-body gap-2 p-5">
      <div className="flex items-center justify-between">
        <h4 className="group-hover:text-primary text-base font-semibold transition-colors">
          {collection.title}
        </h4>
        <span className="text-base-content/40 text-xs">
          {collection.resources.length} resources
        </span>
      </div>
      <p className="text-base-content/55 text-sm leading-relaxed">
        {collection.description}
      </p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {collection.resources.slice(0, 4).map((resource) => (
          <span key={resource.slug} className="badge badge-ghost badge-sm">
            {resource.name}
          </span>
        ))}
        {collection.resources.length > 4 && (
          <span className="text-base-content/40 badge badge-ghost badge-sm">
            +{collection.resources.length - 4}
          </span>
        )}
      </div>
      <span className="text-primary mt-1 inline-flex items-center gap-1 text-xs font-medium">
        Browse collection <PiArrowRight className="h-3 w-3" />
      </span>
    </div>
  </Link>
);

const CardGrid: FC<{ collections: Collection[] }> = ({ collections }) => (
  <div className="grid gap-4 sm:grid-cols-2">
    {collections.map((collection) => (
      <CollectionCard key={collection.slug} collection={collection} />
    ))}
  </div>
);

const CollectionsGrid: FC<CollectionsGridProps> = ({ collections }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collections.filter((collection) => matches(collection, q));
  }, [collections, query]);

  const grouped = useMemo(() => groupBySeries(filtered), [filtered]);

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <label className="input border-base-300 bg-base-100 flex flex-1 items-center gap-2 border">
          <PiMagnifyingGlass className="text-base-content/40 h-4 w-4" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search collections or resources…"
            aria-label="Search collections"
            className="grow"
          />
        </label>
        <p className="text-base-content/50 shrink-0 text-sm" aria-live="polite">
          {filtered.length} of {collections.length}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base-content/70 text-lg font-medium">
            No collections match
          </p>
          <p className="text-base-content/50 mt-1 text-sm">
            Try a different search term.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {grouped.map(([series, seriesCollections]) => {
            const subGroups = groupByGroup(seriesCollections);
            const hasNamedGroups = subGroups.some(([name]) => name);
            return (
              <section key={series} aria-labelledby={seriesAnchor(series)}>
                <div className="mb-4 flex items-baseline justify-between">
                  <h2
                    id={seriesAnchor(series)}
                    className="text-base-content text-xl font-bold tracking-tight">
                    {series}
                  </h2>
                  <span className="text-base-content/45 text-sm">
                    {seriesCollections.length} collections
                  </span>
                </div>
                <div className={hasNamedGroups ? 'space-y-6' : ''}>
                  {subGroups.map(([groupName, groupCollections]) => (
                    <div key={groupName ?? 'ungrouped'}>
                      {groupName ? (
                        <div className="mb-3 flex items-baseline justify-between">
                          <h3
                            id={groupAnchor(series, groupName)}
                            className="text-base-content/80 text-sm font-semibold tracking-wide uppercase">
                            {groupName}
                          </h3>
                          <span className="text-base-content/40 text-xs">
                            {groupCollections.length}
                          </span>
                        </div>
                      ) : null}
                      <CardGrid collections={groupCollections} />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

CollectionsGrid.displayName = 'CollectionsGrid';

export default CollectionsGrid;
