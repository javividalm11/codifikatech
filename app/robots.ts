export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  const enabled = process.env.SITE_INDEXABLE === 'true';
  return {
    rules: { userAgent: '*', ...(enabled ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
    ...(enabled
      ? { sitemap: (process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000') + '/sitemap.xml' }
      : {}),
  };
}
