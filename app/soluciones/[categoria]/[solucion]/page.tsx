import { notFound } from 'next/navigation';
import PreviewRedirect from '@/components/PreviewRedirect';
import { offerings, offeringPath } from '@/lib/content';
import { solutionCategories } from '@/lib/catalog';
export const dynamicParams = false;
export const generateStaticParams = () =>
  offerings.map((item) => ({
    categoria: solutionCategories.find((category) => category.name === item.category)!.slug,
    solucion: item.slug,
  }));
export default async function SolutionAlias({
  params,
}: {
  params: Promise<{ categoria: string; solucion: string }>;
}) {
  const { categoria, solucion } = await params;
  const category = solutionCategories.find((item) => item.slug === categoria);
  const offering = offerings.find(
    (item) => item.slug === solucion && item.category === category?.name,
  );
  if (!offering) notFound();
  return <PreviewRedirect href={offeringPath(offering)} />;
}
