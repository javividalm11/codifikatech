import type { Metadata } from 'next';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
      locale: 'es_MX',
      siteName: 'CODIFIKA',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
  };
}
