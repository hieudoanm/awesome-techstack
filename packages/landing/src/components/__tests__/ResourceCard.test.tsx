import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import type { Resource } from '@awesome-techstack/data/resources';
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
};

describe('ResourceCard', () => {
  it('renders full metadata variant', () => {
    const html = renderToStaticMarkup(
      createElement(ResourceCard, { resource: base as Resource })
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
    };
    delete (minimal as Record<string, unknown>).modality;
    delete (minimal as Record<string, unknown>).platform;
    const html = renderToStaticMarkup(
      createElement(ResourceCard, { resource: minimal as unknown as Resource })
    );
    expect(html).toContain('X Tool');
    expect(html).not.toContain('access:');
  });
});
