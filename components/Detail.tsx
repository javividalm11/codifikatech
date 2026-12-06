import { offeringIcons } from '@/lib/icons';
import Link from 'next/link';
import { Check, Layers } from 'lucide-react';
import { solutionContexts } from '@/lib/solution-content';
import { categoryPath } from '@/lib/catalog';
import { serviceImages } from '@/lib/service-images';
import { Offering, offerings, offeringPath } from '@/lib/content';
import { CTA, Breadcrumb } from './Common';
import PartnerLogo from './PartnerLogo';
import OfferingMedia from './CardMedia';
import Image from 'next/image';
import MagnaverumShowcase, { MagnaverumHero } from './MagnaverumShowcase';
import magnaverumStyles from './MagnaverumShowcase.module.css';
export default function Detail({ item: x }: { item: Offering }) {
  const Icon = offeringIcons[x.slug] || Layers;
  const serviceImage = !x.partner ? serviceImages[x.slug] : undefined;
  const context = solutionContexts[x.slug];
  const related = offerings
    .filter((o) => o.slug !== x.slug && (o.category === x.category || o.slug === 'integraciones'))
    .slice(0, 3);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: x.name,
    description: x.intro,
    provider: { '@type': 'Organization', name: 'Codifika Technologies' },
    serviceType: x.category,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Breadcrumb
        items={[
          {
            name: x.partner ? 'Partners' : 'Servicios',
            href: x.partner ? '/partners' : '/servicios',
          },
          { name: x.name },
        ]}
      />
      <section className={`detail-hero container ${x.partner ? 'platform-hero' : 'service-hero'}`}>
        <div>
          <Link className="eyebrow category-backlink" href={categoryPath(x.category)}>
            {x.category}
          </Link>
          {x.slug === 'magnaverum' && (
            <div className={magnaverumStyles.brand}>
              <PartnerLogo slug={x.slug} name={x.name} />
            </div>
          )}
          <h1>
            {x.name}
            <span className="blue-text">.</span>
          </h1>
          <p className="detail-intro">{x.intro}</p>
          <Link className="button" href={'/contacto?solucion=' + encodeURIComponent(x.name)}>
            Hablemos de {x.name}
          </Link>
        </div>
        {x.slug === 'magnaverum' ? (
          <MagnaverumHero partner />
        ) : (
          <div className={'detail-art ' + (x.partner ? 'partner-art' : '')}>
            {x.partner ? (
              <>
                <div className="partner-art-backdrop" aria-hidden="true">
                  <Icon size={180} strokeWidth={0.5} />
                </div>
                <PartnerLogo slug={x.slug} name={x.name} />
                <span className="partner-art-label">{x.category}</span>
              </>
            ) : (
              <Image
                src={serviceImage?.src || '/images/hero.webp'}
                alt={serviceImage?.alt || 'Visualización conceptual de tecnología conectada'}
                width={serviceImage?.width || 1536}
                height={serviceImage?.height || 1024}
                style={{ objectPosition: serviceImage?.position || '50% 50%' }}
                sizes="(max-width:760px) 100vw,45vw"
              />
            )}
          </div>
        )}
      </section>
      {context && (
        <section className="container solution-context">
          <div>
            <p className="eyebrow">EL RETO QUE CONVIENE ENTENDER</p>
            <h2>{context.challenge}</h2>
          </div>
          <div>
            <h3>Qué revisar en tu caso</h3>
            <ul>
              {context.checkpoints.map((point) => (
                <li key={point}>
                  <Check size={18} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {x.slug === 'magnaverum' && <MagnaverumShowcase />}
      <section className="section container detail-grid">
        <div>
          <p className="eyebrow">DE LA NECESIDAD AL VALOR</p>
          <h2>
            El contexto correcto
            <br />
            para esta solución.
          </h2>
        </div>
        <div>
          <h3>¿Para quién es?</h3>
          <p>{x.audience}</p>
          <h3>Aplicaciones en tu operación</h3>
          <p>{x.use}</p>
        </div>
      </section>
      <section className="features-section">
        <div className="container">
          <p className="eyebrow">
            {x.partner ? 'CAPACIDADES DE LA PLATAFORMA' : 'ALCANCE QUE PODEMOS DEFINIR CONTIGO'}
          </p>
          <h2>{x.partner ? 'Tecnología con un propósito.' : 'Cada pieza tiene una función.'}</h2>
          <div className="feature-grid">
            {x.features.map((f) => (
              <div key={f}>
                <Check size={20} />
                <h3>{f}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container detail-grid">
        <div>
          <p className="eyebrow">IMPLEMENTACIÓN CON CRITERIO</p>
          <h2>
            Primero el contexto.
            <br />
            Después la tecnología.
          </h2>
        </div>
        <div>
          <p>
            Revisamos tus procesos, los sistemas actuales y el resultado que buscas. A partir de ese
            diagnóstico definimos alcance, integraciones, entregables y criterios de validación.
          </p>
          {x.licensing && (
            <>
              <h3>Licenciamiento</h3>
              <p>{x.licensing}</p>
              <p>
                La disponibilidad de funciones depende del plan y de las condiciones vigentes del
                fabricante. La propuesta especificará licencias e implementación por separado.
              </p>
              <a className="text-link" href={x.url} target="_blank" rel="noopener noreferrer">
                Consultar el sitio oficial de {x.name} (nueva pestaña)
              </a>
            </>
          )}
        </div>
      </section>
      {context && (
        <section
          className={`section container solution-workflow ${x.partner ? 'platform-workflow' : ''}`}
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">UN RECORRIDO DE EVALUACIÓN</p>
              <h2>
                Así podemos abordar
                <br />
                la conversación.
              </h2>
            </div>
            <p>
              Un punto de partida para definir el proyecto. El alcance final se acuerda según tu
              contexto.
            </p>
          </div>
          <ol>
            {context.workflow.map(([title, description]) => (
              <li key={title}>
                <span className="workflow-mark" aria-hidden="true">
                  <Check size={18} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <aside className="scope-note">
            <strong>Condiciones que conviene tener claras</strong>
            <p>{context.consideration}</p>
          </aside>
        </section>
      )}
      <section className="container faq-section">
        <h2>Antes de comenzar</h2>
        <details>
          <summary>¿Cómo se define el alcance?</summary>
          <p>
            Conversamos sobre tu operación y documentamos necesidades, dependencias y entregables en
            una propuesta específica.
          </p>
        </details>
        <details>
          <summary>¿Se puede conectar con mis sistemas?</summary>
          <p>
            Primero revisamos APIs, permisos, planes y restricciones de tus herramientas. La
            viabilidad se confirma durante el análisis técnico.
          </p>
        </details>
        <details>
          <summary>¿Cómo solicito una propuesta?</summary>
          <p>
            Cuéntanos qué necesitas desde la página de contacto e indica esta solución. El equipo
            comercial revisará tu solicitud.
          </p>
        </details>
      </section>
      {related.length > 0 && (
        <section className="section container">
          <p className="eyebrow">CONEXIONES QUE SUMAN</p>
          <h2>Explora también</h2>
          <div className="related-grid">
            {related.map((o) => (
              <Link href={offeringPath(o)} key={o.slug}>
                <OfferingMedia item={o} />
                <div className="related-card-body">
                  <h3>{o.name}</h3>
                  <p>{o.category}</p>
                  <span className="text-link">Conocer solución</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
