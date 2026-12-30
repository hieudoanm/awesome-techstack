import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CollectionsGrid from '../CollectionsGrid';

const resource = (id: string, name: string) =>
  ({
    id,
    slug: id,
    name,
    description: `${name} description`,
    city: '',
    country: '',
    category: 'Web',
    subcategory: 'Framework',
    type: 'Framework',
    status: 'unknown',
    lastVerified: '',
    url: `https://example.com/${id}`,
    githubUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
    twitterUrl: '',
    youtubeUrl: '',
    access: '',
    license: '',
    modality: 'framework',
    platform: 'web',
  }) as never;

const COLLECTIONS = [
  {
    slug: 'netflix',
    title: 'Netflix',
    series: 'Company Stacks',
    description: 'Representative company stack',
    resources: [resource('react', 'React')],
    sources: [],
  },
  {
    slug: 'reference',
    title: 'Reference Stack',
    series: 'Reference Stacks',
    description: 'Coherent reference stack',
    resources: [resource('postgresql', 'PostgreSQL')],
    sources: [],
  },
] as never[];

describe('CollectionsGrid', () => {
  it('groups collections by series', () => {
    render(<CollectionsGrid collections={COLLECTIONS} />);
    expect(screen.getByText('Company Stacks')).toBeTruthy();
    expect(document.getElementById('series-company-stacks')).toBeTruthy();
    expect(screen.getByText('Reference Stacks')).toBeTruthy();
    expect(screen.getByText('Netflix')).toBeTruthy();
    expect(screen.getByText('Reference Stack')).toBeTruthy();
  });

  it('searches across series and collection content', async () => {
    render(<CollectionsGrid collections={COLLECTIONS} />);
    fireEvent.change(screen.getByLabelText('Search collections'), {
      target: { value: 'netflix' },
    });
    await waitFor(() => {
      expect(screen.queryByText('Netflix')).toBeTruthy();
      expect(screen.queryByText('Reference Stack')).toBeNull();
      expect(screen.queryByText('Reference Stacks')).toBeNull();
    });
  });
});
