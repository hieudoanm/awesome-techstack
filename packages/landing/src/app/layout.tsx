import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('awesome-techstack-theme');if(!t){t='awesome-techstack-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/awesome-techstack';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-techstack' : '';
const LOGO =
  process.env.NODE_ENV === 'production'
    ? '/awesome-techstack/logo.svg'
    : '/logo.svg';

const SITE_URL = 'https://hieudoanm.github.io/awesome-techstack';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Awesome Techstack — structured technology stack directory',
    template: '%s — Awesome Techstack',
  },
  description:
    'A structured, machine-readable directory of technology stack resources — frameworks, languages, runtimes, databases, cloud infrastructure and developer tools — plus publicly documented company stack collections.',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: `${BASE}/apple-touch-icon.png`,
  },
  manifest: `${BASE}/manifest.json`,
  keywords: [
    'tech stack',
    'awesome list',
    'frameworks',
    'developer tools',
    'directory',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'technology',
  openGraph: {
    title: 'Awesome Techstack — structured technology stack directory',
    description:
      'Frameworks, languages, runtimes, databases, cloud infrastructure and developer tools across the technology stack landscape — structured, searchable and machine-readable.',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Awesome Techstack',
      url: `${SITE_URL}/`,
      description:
        'A structured, machine-readable directory of frameworks, languages, runtimes, databases, cloud infrastructure and developer tools.',
    },
    {
      '@type': 'Dataset',
      name: 'Awesome Techstack Resource Database',
      url: `${SITE_URL}/data/resources.json`,
      description:
        'Structured tech stack resource records with stable identifiers, taxonomy, verification metadata and decision metadata.',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: `${SITE_URL}/data/resources.csv`,
        },
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/data/resources.json`,
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#10182b',
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="awesome-techstack-light"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <ServiceWorkerRegister />
        <Navbar
          name="Awesome Techstack"
          logoSrc={LOGO}
          links={[
            { label: 'Collections', href: '/collections' },
            { label: 'Interview Prep', href: '/interview' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="Awesome Techstack"
          tagline="Structured technology stack directory · CC0"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;
