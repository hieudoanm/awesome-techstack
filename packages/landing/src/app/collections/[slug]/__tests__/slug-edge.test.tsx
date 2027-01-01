import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('collection slug page edge cases', () => {
  it('returns empty metadata for unknown slugs', async () => {
    const mod = await import('../page');
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'no-such-collection' }),
    });
    expect(meta).toEqual({});
  });

  it('returns full metadata for known slugs', async () => {
    const mod = await import('../page');
    const params = mod.generateStaticParams();
    const slug = params[0].slug;
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug }),
    });
    expect(meta?.title).toBeTruthy();
    expect(meta?.alternates?.canonical).toContain(slug);
  });

  it('renders a known collection', async () => {
    const mod = await import('../page');
    const slug = mod.generateStaticParams()[0].slug;
    const result = await (mod.default as (p: unknown) => unknown)({
      params: Promise.resolve({ slug }),
    });
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.length).toBeGreaterThan(100);
  });

  it('calls notFound for unknown slugs', async () => {
    const mod = await import('../page');
    await expect(
      (mod.default as (p: unknown) => unknown)({
        params: Promise.resolve({ slug: 'no-such-collection' }),
      })
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });

  it('covers every series in static params', async () => {
    const mod = await import('../page');
    const slugs = mod.generateStaticParams().map((p) => p.slug);
    expect(slugs).toContain('mern');
    expect(slugs.length).toBeGreaterThan(100);
  });
});
