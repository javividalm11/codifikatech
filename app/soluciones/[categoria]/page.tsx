import { notFound } from 'next/navigation';
import Link from 'next/link';
import Catalog from '@/components/Catalog';
import { Breadcrumb, CTA } from '@/components/Common';
import { solutionCategories } from '@/lib/catalog';
import { pageMetadata } from '@/lib/metadata';
export const dynamicParams = false;
export const generateStaticParams = () =>
  solutionCategories.map(({ slug }) => ({ categoria: slug }));
export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const category = solutionCategories.find((item) => item.slug === categoria);
  return category
    ? pageMetadata(category.name, category.description, `/soluciones/${category.slug}`)
    : {};
}
export default async function CategoryPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const category = solutionCategories.find((item) => item.slug === categoria);
  if (!category) notFound();
  return (
    <>
      <Breadcrumb items={[{ name: 'Soluciones', href: '/soluciones' }, { name: category.name }]} />
      <section className="container category-intro">
        <div>
          <p className="eyebrow">{category.name}</p>
          <h1>{category.headline}</h1>
          <p className="detail-intro">{category.description}</p>
        </div>
        <aside className="evaluation-card">
          <p className="eyebrow">EL PUNTO DE PARTIDA</p>
          <h2>{category.question}</h2>
          <ul>
            {category.criteria.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
          <Link href="/contacto" className="text-link">
            Conversemos sobre tu contexto
          </Link>
        </aside>
      </section>
      <section className="container catalog-section">
        <h2 className="catalog-title">Explora esta categoría</h2>
        <Catalog categoryConstraint={category.name} />
      </section>
      <CTA />
    </>
  );
}
