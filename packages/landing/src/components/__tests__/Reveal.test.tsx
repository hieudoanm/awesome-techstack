import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import Reveal from '../Reveal';

describe('Reveal', () => {
  it('renders immediate variant', () => {
    const html = renderToStaticMarkup(
      createElement(Reveal, { immediate: true }, 'content')
    );
    expect(html).toContain('content');
  });

  it('renders scroll-triggered variant', () => {
    const html = renderToStaticMarkup(createElement(Reveal, {}, 'content'));
    expect(html).toContain('content');
  });
});
