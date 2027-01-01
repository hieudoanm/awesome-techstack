import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Reveal from '../Reveal';

describe('Reveal', () => {
  it('renders animate variant', () => {
    const html = renderToStaticMarkup(<Reveal mode="animate">content</Reveal>);
    expect(html).toContain('content');
  });

  it('renders scroll-triggered variant', () => {
    const html = renderToStaticMarkup(<Reveal>content</Reveal>);
    expect(html).toContain('content');
  });
});
