import { pageMetadata } from '@/lib/metadata';
import Catalog from '@/components/Catalog';
import { CTA, Breadcrumb } from '@/components/Common';
import Link from 'next/link';
import { solutionCategories } from '@/lib/catalog';
export const metadata = pageMetadata(
  'Soluciones y servicios',
  'Explora nuestro catálogo de desarrollo, infraestructura y plataformas especializadas. Encuentra el punto de partida para tu próximo proyecto.',
  '/soluciones',
);
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Soluciones y servicios' }]} />
      <section className="container page-intro">
        <p className="eyebrow">CODIFIKA / SOLUCIONES Y SERVICIOS</p>
        <h1>
          Una necesidad.
          <br />
          Muchas posibilidades.
        </h1>
        <p>
          Explora nuestro catálogo de desarrollo, infraestructura y plataformas especializadas.
          Encuentra el punto de partida para tu próximo proyecto.
        </p>
      </section>
      <section className="container catalog-section">
        <details className="category-browse">
          <summary>Explorar categorías y criterios</summary>
          <nav className="category-directory" aria-label="Explorar por categoría">
            {solutionCategories.map((category) => (
              <Link key={category.slug} href={`/soluciones/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </nav>
        </details>
        <Catalog />
      </section>
      <CTA />
    </>
  );
}
