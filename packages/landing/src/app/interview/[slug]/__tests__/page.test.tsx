import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('deep-dive page', () => {
  it('renders markdown content for a known guide', async () => {
    const mod = await import('../page');
    const props = { params: Promise.resolve({ slug: 'mern' }) };
    const result = await (mod.default as (p: unknown) => unknown)(props);
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.toLowerCase()).toContain('mern');
    expect(html).toContain('markdown');
  });

  it('generates static params for all guides', async () => {
    const mod = await import('../page');
    const params = mod.generateStaticParams();
    expect(params.length).toBeGreaterThan(0);
    expect(params.some((p) => p.slug === 'mern')).toBe(true);
  });

  it('generates metadata', async () => {
    const mod = await import('../page');
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'mern' }),
    });
    expect(meta?.title).toContain('MERN');
    const empty = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'does-not-exist' }),
    });
    expect(empty).toEqual({});
  });

  it('calls notFound for unknown slugs', async () => {
    const mod = await import('../page');
    const props = { params: Promise.resolve({ slug: 'does-not-exist' }) };
    await expect(
      (mod.default as (p: unknown) => unknown)(props)
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
