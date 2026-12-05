import { notFound } from 'next/navigation';
import PreviewRedirect from '@/components/PreviewRedirect';
import { ProductDetail } from '@/components/ProductPages';
import {
  findProductPage,
  products,
  productCategories,
  productPath,
  productCategoryHref,
  legacyProductRedirects,
  findProductRedirect,
} from '@/lib/products';
import { pageMetadata } from '@/lib/metadata';
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...productCategories.map((item) => ({ segments: [item.slug] })),
    ...products.map((item) => ({ segments: [item.category, item.slug] })),
    ...legacyProductRedirects.map((item) => ({ segments: [...item.segments] })),
  ];
}
export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  if (findProductRedirect(segments)) return {};
  const page = findProductPage(segments);
  if (!page) return { title: 'Producto no encontrado' };
  if (!page.product) return {};
  return pageMetadata(page.product.name, page.product.intro, productPath(page.product));
}
export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const redirect = findProductRedirect(segments);
  if (redirect) return <PreviewRedirect href={redirect} />;
  const page = findProductPage(segments);
  if (!page) notFound();
  if (!page.product) return <PreviewRedirect href={productCategoryHref(page.category)} />;
  return <ProductDetail product={page.product} category={page.category} />;
}
