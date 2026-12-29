import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@awesome-techstack/data'],
  // GitHub Pages project site lives under /awesome-techstack/
  basePath: NODE_ENV === 'production' ? '/awesome-techstack' : '',
  assetPrefix: NODE_ENV === 'production' ? '/awesome-techstack' : '',
  images: { unoptimized: true },
};

export default nextConfig;
