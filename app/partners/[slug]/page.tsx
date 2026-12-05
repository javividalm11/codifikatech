import { pageMetadata } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { partners } from '@/lib/content';
import Detail from '@/components/Detail';
export function generateStaticParams() {
  return partners.map((x) => ({ slug: x.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = partners.find((x) => x.slug === slug);
  return x
    ? pageMetadata(x.name, x.intro, '/partners/' + x.slug)
    : { title: 'Solución no encontrada' };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = partners.find((x) => x.slug === slug);
  if (!item) notFound();
  return <Detail item={item} />;
}
