import { pageMetadata } from '@/lib/metadata';
import BrandParticles from '@/components/BrandParticles';
import ServiceCardRail from '@/components/ServiceCardRail';
import { CTA, Breadcrumb } from '@/components/Common';
import SuccessStories from '@/components/SuccessStories';
import CompanyPrinciples from '@/components/CompanyPrinciples';
import { companyIdentity } from '@/lib/company';
import { offeringPath, services } from '@/lib/content';
import { serviceImages } from '@/lib/service-images';
import styles from './page.module.css';
const featuredServiceSlugs = [
  'software-a-medida',
  'sistemas-erp',
  'paginas-web',
  'integraciones',
  'nube',
  'staffing',
];
const featuredServices = services
  .filter((service) => featuredServiceSlugs.includes(service.slug))
  .map((service) => ({
    name: service.name,
    description: service.intro,
    href: offeringPath(service),
    image: serviceImages[service.slug],
  }));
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
        <BrandParticles />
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
      <section className="section container" aria-labelledby="about-services-title">
        <p className="eyebrow">DEL ANÁLISIS A LA OPERACIÓN</p>
        <h2 id="about-services-title">Un camino compartido.</h2>
        <ServiceCardRail items={featuredServices} />
      </section>
      <SuccessStories preview />
      <CTA />
    </>
  );
}
