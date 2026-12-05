export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { offerings, offeringPath } from '@/lib/content';
import { solutionCategories } from '@/lib/catalog';
import { resources } from '@/lib/resources';
import { products, productPath } from '@/lib/products';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000';
  return [
    '',
    '/nosotros',
    '/casos-de-exito',
    '/soluciones',
    '/servicios',
    '/productos',
    ...products.map(productPath),
    '/partners',
    '/contacto',
    '/integraciones',
    '/demo',
    '/recursos',
    ...solutionCategories.map((category) => `/soluciones/${category.slug}`),
    ...resources.map((resource) => `/recursos/${resource.slug}`),
    ...offerings.map(offeringPath),
  ].map((path) => ({
    url: base + path,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
