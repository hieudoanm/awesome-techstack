import { renderToStaticMarkup } from 'react-dom/server';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

describe('interview index page', () => {
  it('renders guide cards', async () => {
    const mod = await import('../page');
    const html = renderToStaticMarkup(
      (await (mod.default as (p?: unknown) => unknown)(
        {}
      )) as Promise<never> as ReactElement
    );
    expect(html).toContain('Interview');
    expect(html).toContain('interview/mern');
  });

  it('exposes metadata', async () => {
    const mod = await import('../page');
    expect(mod.metadata?.title).toBeTruthy();
  });
});
