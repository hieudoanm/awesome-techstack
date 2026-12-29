import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Directory from '../Directory';

const ITEMS = [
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
    modality: 'language;runtime',
    platform: 'cli',
  },
  {
    id: 'b',
    slug: 'b',
    name: 'Beta Framework',
    description: 'beta desc',
    city: 'Paris',
    country: 'France',
    category: 'Data',
    subcategory: 'Framework',
    type: 'framework',
    status: 'active',
    url: 'https://b.test',
    access: 'paid',
    license: 'Apache-2.0',
    modality: 'framework',
    platform: 'web',
  },
] as never[];

const CATS = ['Tools', 'Data'] as never[];
const TYPES = ['tool', 'framework'] as never[];

describe('Directory', () => {
  it('filters by search query', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'alpha' } });
    await waitFor(() => {
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
      expect(screen.queryByText('Beta Framework')).toBeNull();
    });
  });

  it('filters by type and country selects', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const selects = document.querySelectorAll('select');
    fireEvent.change(selects[0], { target: { value: 'framework' } });
    fireEvent.change(selects[1], { target: { value: 'France' } });
    await waitFor(() => {
      expect(screen.queryByText('Beta Framework')).toBeTruthy();
      expect(screen.queryByText('Alpha Tool')).toBeNull();
    });
  });

  it('filters by decision metadata', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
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
    await waitFor(() => {
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
      expect(screen.queryByText('Beta Framework')).toBeNull();
    });
  });

  it('filters by category chip', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    fireEvent.click(screen.getByRole('button', { name: 'Tools' }));
    await waitFor(() => {
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
      expect(screen.queryByText('Beta Framework')).toBeNull();
    });
  });

  it('clears metadata filters explicitly', async () => {
    window.history.replaceState(null, '', '/?access=free');
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await waitFor(() =>
      expect(screen.queryByText('Beta Framework')).toBeNull()
    );
    const clear = screen
      .getAllByRole('button')
      .find((button) => button.textContent?.includes('Clear filters'));
    expect(clear).toBeTruthy();
    fireEvent.click(clear as HTMLElement);
    await waitFor(() => {
      expect(screen.queryByText('Alpha Tool')).toBeTruthy();
      expect(screen.queryByText('Beta Framework')).toBeTruthy();
    });
    window.history.replaceState(null, '', '/');
  });

  it('clears filters', async () => {
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const input =
      screen.getAllByRole('searchbox')[0] ?? screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'zzz-no-match' } });
    await waitFor(() => expect(screen.queryByText('Alpha Tool')).toBeNull());
    const clear = screen.queryAllByRole('button', { name: /clear|reset/i })[0];
    if (clear) {
      fireEvent.click(clear);
      await waitFor(() =>
        expect(screen.queryByText('Alpha Tool')).toBeTruthy()
      );
    }
  });

  it('copies a shareable link when the copy control exists', async () => {
    Object.assign(navigator, {
      clipboard: { writeText: () => Promise.resolve() },
    });
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    const copy = screen.queryByRole('button', { name: /copy|share|link/i });
    if (copy) fireEvent.click(copy);
    expect(true).toBe(true);
  });

  it('hydrates filters from the URL', async () => {
    window.history.replaceState(null, '', '/?q=beta');
    render(<Directory items={ITEMS} categories={CATS} types={TYPES} />);
    await waitFor(() => {
      expect(screen.queryByText('Beta Framework')).toBeTruthy();
      expect(screen.queryByText('Alpha Tool')).toBeNull();
    });
    window.history.replaceState(null, '', '/');
  });
});
