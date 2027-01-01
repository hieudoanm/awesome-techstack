import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('why page', () => {
  it('renders decision analysis for a known guide', async () => {
    const mod = await import('../page');
    const props = { params: Promise.resolve({ slug: 'mern' }) };
    const result = await (mod.default as (p: unknown) => unknown)(props);
    const html = renderToStaticMarkup(result as ReactElement);
    expect(html.toLowerCase()).toContain('why');
  });

  it('generates static params and metadata', async () => {
    const mod = await import('../page');
    expect(mod.generateStaticParams().length).toBeGreaterThan(0);
    const meta = await mod.generateMetadata({
      params: Promise.resolve({ slug: 'mern' }),
    });
    expect(meta?.title).toContain('Why');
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
