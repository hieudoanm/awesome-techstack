import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Directory from '../Directory';

const ITEMS = [
  {
    id: 'c',
    slug: 'c',
    name: 'Gamma DB',
    description: 'gamma database',
    city: '',
    country: '',
    category: 'Data',
    subcategory: 'Database',
    type: 'database',
    status: 'active',
    url: 'https://c.test',
    access: '',
    license: '',
  },
  {
    id: 'a',
    slug: 'a',
    name: 'Alpha Tool',
    description: 'alpha desc',
    city: 'London',
    country: 'UK',
    category: 'Tools',
    subcategory: 'Analysis',
    type: 'tool',
    status: 'active',
    url: 'https://a.test',
    access: 'free',
    license: 'MIT',
    modality: 'language',
    platform: 'cli',
  },
] as never[];

const CATS = ['Tools', 'Data'] as never[];
const TYPES = ['tool', 'database'] as never[];

describe('Directory edge branches', () => {
  it('handles empty modality and platform tags when filtering', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    fireEvent.change(screen.getByLabelText('Filter by technology role'), {
      target: { value: 'language' },
    });
    await waitFor(() => {
      expect(screen.queryByText('Gamma DB')).toBeNull();
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
    });
  });

  it('mirrors every active filter into the url after hydration', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    fireEvent.change(screen.getByLabelText('Filter by access'), {
      target: { value: 'free' },
    });
    fireEvent.change(screen.getByLabelText('Filter by license'), {
      target: { value: 'MIT' },
    });
    fireEvent.change(screen.getByLabelText('Filter by technology role'), {
      target: { value: 'language' },
    });
    fireEvent.change(screen.getByLabelText('Filter by platform'), {
      target: { value: 'cli' },
    });
    fireEvent.change(screen.getByLabelText('Filter by country'), {
      target: { value: 'UK' },
    });
    const input = document.querySelector('input');
    if (!input) throw new Error('no input');
    fireEvent.change(input, { target: { value: 'alpha' } });
    fireEvent.change(screen.getByLabelText('Filter by resource type'), {
      target: { value: 'tool' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tools' }));
    await waitFor(() => {
      expect(window.location.search).toContain('access=free');
      expect(window.location.search).toContain('license=MIT');
      expect(window.location.search).toContain('modality=language');
      expect(window.location.search).toContain('platform=cli');
    });
  });
});
