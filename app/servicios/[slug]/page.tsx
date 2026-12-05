import { pageMetadata } from '@/lib/metadata';
import { notFound } from 'next/navigation';
import { services } from '@/lib/content';
import Detail from '@/components/Detail';
import TalentServiceDetail from '@/components/TalentServiceDetail';
import { getTalentService } from '@/lib/talent-services';
export function generateStaticParams() {
  return services.map((x) => ({ slug: x.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = services.find((x) => x.slug === slug);
  return x
    ? pageMetadata(x.name, x.intro, '/servicios/' + x.slug)
    : { title: 'Solución no encontrada' };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = services.find((x) => x.slug === slug);
  if (!item) notFound();
  const talentService = getTalentService(slug);
  if (talentService) return <TalentServiceDetail service={talentService} />;
  return <Detail item={item} />;
}
