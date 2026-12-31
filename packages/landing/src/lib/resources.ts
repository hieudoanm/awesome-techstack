import collectionsJson from '@awesome-techstack/data/collections.json';
import resourcesJson from '@/data/resources.json';
import {
  listCategories,
  listTypes,
  type Resource,
} from '@awesome-techstack/data/resources';

const resources = resourcesJson as Resource[];

export interface CollectionSource {
  label: string;
  url: string;
}

export interface Collection {
  slug: string;
  title: string;
  series: string;
  group?: string;
  description: string;
  resources: Resource[];
  sources: CollectionSource[];
}

export const getResources = (): Resource[] => resources;

export const getCategories = (): string[] => listCategories(resources);

export const getTypes = (): string[] => listTypes(resources);

export const getResourceBySlug = (slug: string): Resource | undefined =>
  resources.find((resource) => resource.slug === slug);

/** Resources sharing the same category+subcategory, excluding self. */
export const getRelatedResources = (
  resource: Resource,
  limit = 8
): Resource[] =>
  resources
    .filter(
      (other) =>
        other.slug !== resource.slug &&
        other.category === resource.category &&
        other.subcategory === resource.subcategory
    )
    .slice(0, limit);

const collectionDefs = (
  collectionsJson as {
    collections: {
      slug: string;
      title: string;
      series: string;
      group?: string;
      description: string;
      ids: string[];
      sources?: CollectionSource[];
    }[];
  }
).collections;

const byId = new Map(resources.map((resource) => [resource.id, resource]));

/** Curated collections resolved against the catalogue by stable resource id. */
export const getCollections = (): Collection[] =>
  collectionDefs.map((def) => ({
    slug: def.slug,
    title: def.title,
    series: def.series,
    group: def.group,
    description: def.description,
    sources: def.sources ?? [],
    resources: def.ids.flatMap((id) => {
      const resource = byId.get(id);
      return resource ? [resource] : [];
    }),
  }));

export const getCollectionBySlug = (slug: string): Collection | undefined =>
  getCollections().find((collection) => collection.slug === slug);

export const resourcePath = (resource: Resource): string =>
  `/resources/${resource.slug}`;

export const collectionPath = (collection: Collection): string =>
  `/collections/${collection.slug}`;
