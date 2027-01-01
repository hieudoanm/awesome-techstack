import { fireEvent, render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CollectionsGrid from '../CollectionsGrid';
import { getCollections } from '@/lib/resources';

describe('CollectionsGrid empty state', () => {
  it('shows no-match message for unmatched search', async () => {
    render(<CollectionsGrid collections={getCollections() as never} />);
    const input = document.querySelector('input');
    if (!input) throw new Error('no input');
    fireEvent.change(input, { target: { value: 'zzz-no-match-xyz' } });
    await waitFor(() => {
      expect(document.body.textContent).toContain('No collections match');
    });
  });

  it('matches group names in search', async () => {
    render(<CollectionsGrid collections={getCollections() as never} />);
    const input = document.querySelector('input');
    if (!input) throw new Error('no input');
    fireEvent.change(input, { target: { value: 'neobank' } });
    await waitFor(() => {
      expect(document.body.textContent?.toLowerCase()).toContain('monzo');
    });
  });
});
