const SITE_URL = 'https://hieudoanm.github.io/awesome-techstack';

export interface Breadcrumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (items: Breadcrumb[]): string =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  });
