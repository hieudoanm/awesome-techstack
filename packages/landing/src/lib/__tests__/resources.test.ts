import { describe, expect, it } from 'vitest';
import {
  getCategories,
  getCollectionBySlug,
  getCollections,
  getRelatedResources,
  getResourceBySlug,
  getResources,
  getTypes,
} from '../resources';

describe('resources lib', () => {
  it('loads resources and categories', () => {
    expect(getResources().length).toBeGreaterThan(200);
    expect(getCategories().length).toBeGreaterThan(3);
    expect(getTypes().length).toBeGreaterThan(0);
  });

  it('resolves resources by slug', () => {
    const first = getResources()[0];
    expect(getResourceBySlug(first.slug)?.name).toBe(first.name);
    expect(getResourceBySlug('missing')).toBeUndefined();
  });

  it('finds related resources in the same category', () => {
    const kafka = getResources().find((r) => r.slug === 'apache-kafka');
    if (!kafka) throw new Error('kafka missing');
    const related = getRelatedResources(kafka);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((r) => r.slug !== kafka.slug)).toBe(true);
    const limited = getRelatedResources(kafka, 2);
    expect(limited.length).toBeLessThanOrEqual(2);
  });

  it('resolves collections with resource joins and fallback sources', () => {
    const collections = getCollections();
    expect(collections.length).toBeGreaterThan(100);
    const mern = getCollectionBySlug('mern');
    expect(mern?.series).toBe('Reference Stacks');
    expect(mern?.resources.length).toBeGreaterThan(2);
    expect(getCollectionBySlug('missing')).toBeUndefined();
  });

  it('handles reference stacks without sources gracefully', () => {
    const mern = getCollectionBySlug('mern');
    expect(Array.isArray(mern?.sources)).toBe(true);
  });
});
