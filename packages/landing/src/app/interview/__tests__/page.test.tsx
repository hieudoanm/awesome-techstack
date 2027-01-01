import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

describe('interview index page', () => {
  it('renders guide cards', async () => {
    const mod = await import('../page');
    const html = renderToStaticMarkup(createElement(mod.default as never));
    expect(html).toContain('Interview');
    expect(html).toContain('interview/mern');
  });

  it('exposes metadata', async () => {
    const mod = await import('../page');
    expect(mod.metadata?.title).toBeTruthy();
  });
});
