import Link from 'next/link';
import { Braces } from 'lucide-react';
import { partners, services, offeringPath } from '@/lib/content';
import PartnerLogo from './PartnerLogo';
import SolutionExplorer from './SolutionExplorer';
import ConnectionDemo from './ConnectionDemo';
import HomeFAQ from './HomeFAQ';
import SuccessStories from './SuccessStories';
import InternationalPresence from './InternationalPresence';
import ParticleBackground from './ParticleBackground';
import TypewriterText from './TypewriterText';
import OfferingMedia from './CardMedia';
import ConceptFlow from './ConceptFlow';
import styles from './HomeExperience.module.css';

const logoRows = [
  partners.slice(0, Math.ceil(partners.length / 2)),
  partners.slice(Math.ceil(partners.length / 2)),
];

function HeroLine({ text }: { text: string }) {
  return (
    <span className={styles.heroLine} aria-hidden="true">
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 && ' '}
          <span className={styles.heroWord}>
            {Array.from(word).map((letter, letterIndex) => (
              <span data-hero-glyph key={letterIndex}>
                {letter}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function HomeExperience() {
  return (
    <div className={styles.page} data-design="connected-editorial-v3">
      <section className={styles.hero} aria-labelledby="home-title">
        <ParticleBackground />
        <div className={`${styles.shell} ${styles.heroCopy}`}>
          <p className={styles.heroEyebrow}>
            <Braces size={16} aria-hidden="true" />
            <TypewriterText text="SOFTWARE & SOLUCIONES EMPRESARIALES" />
          </p>
          <h1
            id="home-title"
            data-hero-title
            aria-label="Software a medida. Tu operación, conectada."
          >
            <HeroLine text="Software a medida." />
            <HeroLine text="Tu operación, conectada." />
          </h1>
          <p className={styles.heroLead}>
            Diseñamos software, integramos tus herramientas y acercamos la tecnología especializada
            a lo que tu negocio necesita resolver.
          </p>
          <div className={styles.heroActions}>
            <Link className={`button ${styles.heroPrimary}`} href="/contacto">
              Hablemos de tu proyecto
            </Link>
            <Link className={styles.heroSecondary} href="/soluciones">
              Explorar soluciones
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.shell} ${styles.ecosystem}`} aria-labelledby="ecosystem-title">
        <div className={styles.ecosystemIntro}>
          <h2 id="ecosystem-title">
            Distintas tecnologías.
            <br />
            Un mismo objetivo.
          </h2>
          <p>
            Conoce las plataformas del portafolio y encuentra el punto de partida para tu empresa.
          </p>
          <Link className="text-link" href="/partners">
            Conocer todos los partners
          </Link>
        </div>
        <div
          className={styles.logoWall}
          role="group"
          aria-label="Plataformas del portafolio"
          data-logo-wall
        >
          {logoRows.map((row, rowIndex) => (
            <div className={styles.logoRow} key={rowIndex} data-logo-row={rowIndex}>
              <div
                className={`${styles.logoTrack} ${rowIndex === 1 ? styles.logoReverse : ''}`}
                data-logo-track
              >
                {[0, 1].map((copy) => {
                  const duplicate = rowIndex === 0 ? copy === 1 : copy === 0;
                  return (
                    <div
                      className={styles.logoGroup}
                      key={copy}
                      aria-hidden={duplicate ? true : undefined}
                      data-logo-copy={duplicate ? 'duplicate' : 'original'}
                    >
                      {row.map((partner) => (
                        <Link
                          key={partner.slug}
                          href={offeringPath(partner)}
                          aria-label={`Conocer ${partner.name}`}
                          tabIndex={duplicate ? -1 : undefined}
                        >
                          <PartnerLogo slug={partner.slug} name={partner.name} decorative />
                        </Link>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.explorer}>
        <SolutionExplorer />
      </div>

      <section className={`${styles.shell} ${styles.services}`} aria-labelledby="services-title">
        <div className={styles.servicesStory}>
          <h2 id="services-title">
            Lo que necesitas.
            <br />
            <span>Lo que construimos.</span>
          </h2>
          <p>
            Una aplicación nueva, una conexión pendiente o un sistema que debe evolucionar.
            Empezamos por entender cómo trabajas.
          </p>
          <ConceptFlow
            title="DISEÑADO ALREDEDOR DE TU OPERACIÓN"
            inputs={['Tu proceso', 'Reglas de negocio']}
            output="Aplicación a medida"
            description="Diagrama conceptual: los procesos y las reglas de negocio definen una aplicación a medida"
          />
        </div>
        <div className={styles.serviceList}>
          {services
            .filter((service) => service.category !== 'Recursos humanos')
            .map((service) => (
              <Link href={offeringPath(service)} key={service.slug}>
                <OfferingMedia item={service} compact />
                <div>
                  <h3>{service.name}</h3>
                  <span>{service.features[0]}</span>
                </div>
                <span className={styles.serviceCategory}>{service.category}</span>
              </Link>
            ))}
          <Link href="/servicios" className={styles.allServices}>
            Explorar todos los servicios
          </Link>
        </div>
      </section>

      <div className={styles.connections}>
        <ConnectionDemo />
      </div>

      <SuccessStories preview />

      <div className={styles.faq}>
        <HomeFAQ />
      </div>
      <InternationalPresence />
      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.shell}>
          <div>
            <p className="eyebrow">HABLEMOS DE LO QUE SIGUE</p>
            <h2 id="closing-title">
              Tu próximo proyecto.
              <br />
              <span>Una buena conversación.</span>
            </h2>
          </div>
          <div className={styles.closingAction}>
            <p>
              Cuéntanos qué necesita cambiar en tu operación. Definamos juntos el siguiente paso.
            </p>
            <Link href="/contacto" className={`button ${styles.heroPrimary}`}>
              Empecemos por tu proyecto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
