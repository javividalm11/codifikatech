import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import Image from 'next/image';
import { CTA, Breadcrumb } from '@/components/Common';
import SuccessStories from '@/components/SuccessStories';
import CompanyPrinciples from '@/components/CompanyPrinciples';
import { companyIdentity } from '@/lib/company';
import styles from './page.module.css';
export const metadata = pageMetadata(
  'Nosotros',
  'Conoce a Codifika Technologies, desarrollo de software e integración tecnológica desde México.',
  '/nosotros',
);
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Nosotros' }]} />
      <section className={`container page-intro ${styles.intro}`}>
        <div className={styles.copy}>
          <p className="eyebrow">CODIFIKA TECHNOLOGIES</p>
          <h1>¿Quiénes somos?</h1>
          <p data-company-copy="about">{companyIdentity.about}</p>
        </div>
        <Image
          className={styles.logo}
          src="/images/CodifikaLogo.png"
          alt="Logotipo de Codifika Technologies"
          width={1280}
          height={1296}
          sizes="(max-width: 900px) 220px, 280px"
          loading="eager"
        />
      </section>
      <section className="about-statement">
        <div className="container">
          <p>
            El valor no está en sumar herramientas.
            <br />
            Está en lograr que <strong>trabajen para ti.</strong>
          </p>
        </div>
      </section>
      <section className="section container detail-grid">
        <div>
          <p className="eyebrow">NUESTRA FORMA DE PENSAR</p>
          <h2>
            Ingeniería con
            <br />
            visión de negocio.
          </h2>
        </div>
        <div>
          <h3>Soluciones a la medida</h3>
          <p>
            Partimos de tus procesos y objetivos para diseñar herramientas adaptadas a la operación.
          </p>
          <h3>Calidad y evolución</h3>
          <p>
            Consideramos la mantenibilidad, la experiencia y el crecimiento desde la arquitectura.
          </p>
          <h3>Todo conectado</h3>
          <p>
            Combinamos desarrollo, integraciones, automatización e infraestructura para construir un
            entorno coherente.
          </p>
        </div>
      </section>
      <section className="features-section">
        <div className="container">
          <CompanyPrinciples />
        </div>
      </section>
      <section className="section container">
        <p className="eyebrow">DEL ANÁLISIS A LA OPERACIÓN</p>
        <h2>Un camino compartido.</h2>
        <div className="process-grid">
          {[
            ['Descubrimiento', 'Alineamos necesidades, usuarios y prioridades.'],
            ['Diseño y arquitectura', 'Definimos experiencia, alcance y conexiones.'],
            ['Desarrollo y validación', 'Construimos por etapas y revisamos los resultados.'],
            ['Implementación y evolución', 'Preparamos la operación y sus siguientes pasos.'],
          ].map(([a, b]) => (
            <div key={a}>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
        <Link href="/servicios" className="text-link">
          Explora nuestros servicios
        </Link>
      </section>
      <SuccessStories preview />
      <CTA />
    </>
  );
}
