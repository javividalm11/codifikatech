import Link from 'next/link';
import { CardPhoto } from '@/components/CardMedia';
import { Breadcrumb, CTA } from '@/components/Common';
import { resources } from '@/lib/resources';
import { pageMetadata } from '@/lib/metadata';
import CompanyPortfolio from '@/components/CompanyPortfolio';
export const metadata = pageMetadata(
  'Recursos para tu próximo proyecto',
  'Guías originales para preparar un proyecto de software, evaluar integraciones y elegir una plataforma.',
  '/recursos',
);
export default function ResourcesPage() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Recursos' }]} />
      <section className="container page-intro">
        <p className="eyebrow">CRITERIO ANTES QUE TECNOLOGÍA</p>
        <h1>
          Buenas preguntas.
          <br />
          Mejores decisiones.
        </h1>
        <p>
          Guías prácticas para llegar a tu próxima conversación de tecnología con un contexto más
          claro.
        </p>
      </section>
      <section className="container resource-grid">
        {resources.map((resource) => (
          <Link key={resource.slug} className="resource-card" href={`/recursos/${resource.slug}`}>
            <CardPhoto image={resource.image} />
            <div className="resource-card-body">
              <p className="eyebrow">{resource.category}</p>
              <h2>{resource.name}</h2>
              <p>{resource.intro}</p>
              <span className="text-link">Leer guía</span>
            </div>
          </Link>
        ))}
      </section>
      <section className="container resource-demo">
        <div>
          <p className="eyebrow">APRENDE EXPLORANDO</p>
          <h2>Un proceso, paso a paso.</h2>
          <p>
            Explora una demostración ficticia de recepción, atención y seguimiento. Tú controlas el
            ritmo.
          </p>
        </div>
        <Link className="button" href="/demo">
          Explorar demostración
        </Link>
      </section>
      <CompanyPortfolio />
      <CTA />
    </>
  );
}
