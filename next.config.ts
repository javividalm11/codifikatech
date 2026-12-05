import type { NextConfig } from 'next';

const siteUrl = process.env.CF_PAGES_URL || process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000';
const config: NextConfig = {
  output: 'export',
  poweredByHeader: false,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_SITE_PREVIEW: 'true',
    NEXT_PUBLIC_SITE_URL: siteUrl,
    SITE_INDEXABLE: 'false',
  },
};
export default config;
