import type { MetadataRoute } from 'next';
import { listInterviewGuides } from '@/lib/interview';
import { getCollections, getResources } from '@/lib/resources';

export const dynamic = 'force-static';

const SITE_URL = 'https://hieudoanm.github.io/awesome-techstack/';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: `${SITE_URL}`, changeFrequency: 'weekly', priority: 1 },

  { url: `${SITE_URL}collections`, changeFrequency: 'monthly', priority: 0.7 },
  ...getCollections().map((collection) => ({
    url: `${SITE_URL}collections/${collection.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  })),
  { url: `${SITE_URL}interview`, changeFrequency: 'monthly', priority: 0.7 },
  ...listInterviewGuides().flatMap((guide) => [
    {
      url: `${SITE_URL}interview/${guide.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${SITE_URL}interview/${guide.slug}/why`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ]),
  ...getResources().map((resource) => ({
    url: `${SITE_URL}resources/${resource.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  })),
];

export default sitemap;
