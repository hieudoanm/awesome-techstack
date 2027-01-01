import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import ResourceCard from '../ResourceCard';

const base = {
  id: 'x',
  slug: 'x',
  name: 'X Tool',
  description: 'desc',
  city: 'Berlin',
  country: 'Germany',
  category: 'Tools',
  subcategory: 'CLI',
  type: 'tool',
  status: 'active',
  url: 'https://x.test',
  githubUrl: 'https://github.com/x/x',
  linkedinUrl: 'https://linkedin.com/x',
  instagramUrl: '',
  twitterUrl: '',
  youtubeUrl: '',
  access: 'free',
  license: 'MIT',
  modality: 'parser;tui',
  platform: 'cli;web',
} as never;

describe('ResourceCard', () => {
  it('renders full metadata variant', () => {
    const html = renderToStaticMarkup(
      createElement(ResourceCard, { resource: base })
    );
    expect(html).toContain('X Tool');
    expect(html).toContain('access:free');
    expect(html).toContain('Berlin');
  });

  it('renders minimal variant without optional metadata', () => {
    const minimal = {
      ...base,
      city: '',
      country: '',
      access: '',
      license: '',
      githubUrl: '',
    } as never;
    delete (minimal as Record<string, unknown>).modality;
    delete (minimal as Record<string, unknown>).platform;
    const html = renderToStaticMarkup(
      createElement(ResourceCard, { resource: minimal })
    );
    expect(html).toContain('X Tool');
    expect(html).not.toContain('access:');
  });
});
