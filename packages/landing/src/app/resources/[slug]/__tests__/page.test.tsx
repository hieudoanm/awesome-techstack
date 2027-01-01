import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('resource slug page', () => {
  it('renders a resource with full metadata', async () => {
    const mod = await import('../page');
    const slug = mod.generateStaticParams()[0].slug;
    const result = await (mod.default as (p: unknown) => unknown)({
      params: Promise.resolve({ slug }),
    });
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.length).toBeGreaterThan(100);
  });

  it('renders several diverse resources covering metadata branches', async () => {
    const mod = await import('../page');
    const slugs = mod.generateStaticParams().map((p) => p.slug);
    const sample = ['apache-kafka', 'python', 'react', 'linux', 'mysql'].filter(
      (s) => slugs.includes(s)
    );
    for (const slug of sample) {
      const result = await (mod.default as (p: unknown) => unknown)({
        params: Promise.resolve({ slug }),
      });
      const html = renderToStaticMarkup(result as ReactElement);
      expect(html.length).toBeGreaterThan(50);
    }
    expect(sample.length).toBeGreaterThan(2);
  });

  it('returns empty metadata and notFound for unknown slugs', async () => {
    const mod = await import('../page');
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'no-such-resource' }),
    });
    expect(meta).toEqual({});
    await expect(
      (mod.default as (p: unknown) => unknown)({
        params: Promise.resolve({ slug: 'no-such-resource' }),
      })
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });

  it('generates metadata with canonical url', async () => {
    const mod = await import('../page');
    const slug = mod.generateStaticParams()[0].slug;
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug }),
    });
    expect(meta?.alternates?.canonical).toContain(slug);
  });
});
