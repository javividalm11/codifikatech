import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Briefcase, Check, Search, UserPlus, Users } from 'lucide-react';
import { talentServices, type TalentService } from '@/lib/talent-services';
import { Breadcrumb } from './Common';
import styles from './TalentServiceDetail.module.css';

function FocusDiagram({ service }: { service: TalentService }) {
  const staffing = service.slug === 'staffing';
  return (
    <div
      className={styles.diagram}
      role="img"
      aria-label={
        staffing
          ? 'Esquema conceptual: roles, competencias y colaboración alrededor de un proyecto compartido.'
          : 'Esquema conceptual: funciones, competencias y contexto definen el perfil de búsqueda.'
      }
    >
      {staffing ? (
        <>
          <div className={styles.teamRoles}>
            <span>
              <Briefcase aria-hidden="true" />
              Roles
            </span>
            <span>
              <Users aria-hidden="true" />
              Competencias
            </span>
            <span>
              <UserPlus aria-hidden="true" />
              Colaboración
            </span>
          </div>
          <div className={styles.projectCore}>
            <Users aria-hidden="true" />
            Proyecto compartido
          </div>
        </>
      ) : (
        <>
          <div className={styles.searchProfile}>
            <Search size={28} aria-hidden="true" />
            Perfil de búsqueda
          </div>
          <div className={styles.criteria}>
            {['Funciones', 'Competencias', 'Contexto'].map((label) => (
              <span key={label}>
                <Check size={17} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function TalentServiceDetail({ service }: { service: TalentService }) {
  const related = talentServices.find((item) => item.slug !== service.slug);
  const contactHref = `/contacto?solucion=${encodeURIComponent(service.name)}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.intro,
    serviceType: 'Recursos humanos',
    provider: { '@type': 'Organization', name: 'Codifika Technologies' },
  };
  return (
    <div
      className={`${styles.page} ${service.slug === 'hunting' ? styles.hunting : ''}`}
      data-talent-service={service.slug}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Breadcrumb items={[{ name: 'Servicios', href: '/servicios' }, { name: service.name }]} />
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <Link className="eyebrow" href="/servicios?categoria=Recursos%20humanos">
            RECURSOS HUMANOS
          </Link>
          <h1>
            {service.name}
            <span>.</span>
          </h1>
          <h2>
            {service.headline.split('\n').map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p>{service.intro}</p>
          <div className={styles.actions}>
            <Link className="button" href={contactHref}>
              Hablemos de tu equipo
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="text-link" href="#enfoque">
              Conocer el enfoque
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image
            src={`/images/services/${service.slug}.webp`}
            alt={service.imageAlt}
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 50vw"
            preload
          />
        </div>
      </section>
      <section className={`container ${styles.context}`} aria-labelledby="talent-context">
        <div>
          <p className="eyebrow">PERSONAS EN EL CENTRO</p>
          <h2 id="talent-context">
            La necesidad de tu equipo
            <br />
            marca el punto de partida.
          </h2>
        </div>
        <div>
          <p>{service.audience}</p>
          <p>{service.use}</p>
        </div>
      </section>
      <section id="enfoque" className={styles.approach} aria-labelledby="talent-approach">
        <div className={`container ${styles.editorial}`}>
          <div>
            <p className="eyebrow">EL ENFOQUE</p>
            <h2 id="talent-approach">
              {service.approachTitle.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <FocusDiagram service={service} />
          </div>
          <div className={styles.featureList}>
            {service.features.map(([title, description]) => (
              <article key={title}>
                <Check size={20} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`container ${styles.workflow}`} aria-labelledby="talent-workflow">
        <div className={styles.workflowHeading}>
          <p className="eyebrow">UN RECORRIDO PARA DEFINIR JUNTOS</p>
          <h2 id="talent-workflow">
            {service.workflowTitle.split('\n').map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p>
            Un punto de partida para la conversación. El alcance se acuerda según las necesidades de
            tu organización.
          </p>
        </div>
        <ol className={styles.workflowList} role="list">
          {service.workflow.map(([title, description], index) => (
            <li key={title}>
              <span className={styles.step} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.discussion} aria-labelledby="talent-discussion">
        <div className={`container ${styles.editorial}`}>
          <div>
            <p className="eyebrow">EMPECEMOS POR LO CONCRETO</p>
            <h2 id="talent-discussion">
              Cuéntanos qué
              <br />
              necesita tu equipo.
            </h2>
            <p>
              Los roles, la modalidad de colaboración, los tiempos y las condiciones económicas se
              definen en la propuesta de cada caso.
            </p>
          </div>
          <div>
            <ul>
              {service.questions.map((question) => (
                <li key={question}>
                  <ArrowRight size={18} aria-hidden="true" />
                  {question}
                </li>
              ))}
            </ul>
            <Link className="button" href={contactHref}>
              Consultar sobre {service.name}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      {related && (
        <section className={`container ${styles.related}`}>
          <div>
            <p className="eyebrow">OTRA NECESIDAD DEL EQUIPO</p>
            <h2>{related.name}</h2>
            <p>{related.intro}</p>
          </div>
          <Link className="text-link" href={`/servicios/${related.slug}`}>
            Conocer {related.name}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      )}
    </div>
  );
}
