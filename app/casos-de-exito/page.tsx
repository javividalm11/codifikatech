import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { Breadcrumb, CTA } from '@/components/Common';
import SuccessStories from '@/components/SuccessStories';
import CompanyPortfolio from '@/components/CompanyPortfolio';
import { pageMetadata } from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = pageMetadata(
  'Casos de éxito y colaboraciones',
  'Conoce las colaboraciones de Codifika con JDM International, Grupo AVG y Teconnect Communications. Consulta y descarga nuestro portafolio corporativo.',
  '/casos-de-exito',
);

export default function SuccessStoriesPage() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Casos de éxito' }]} />
      <section className={`container page-intro ${styles.intro}`}>
        <p className="eyebrow">EXPERIENCIA COMPARTIDA</p>
        <h1>
          Casos de éxito.
          <br />
          <span className="blue-text">El valor de colaborar.</span>
        </h1>
        <p>
          Detrás de cada colaboración hay un equipo, una necesidad y una forma de trabajar juntos.
          Aquí compartimos algunas de esas relaciones.
        </p>
        <Link href="#portafolio" className="text-link">
          Explorar nuestro portafolio <ArrowDown size={16} aria-hidden="true" />
        </Link>
      </section>
      <SuccessStories id="empresas" />
      <CompanyPortfolio />
      <CTA />
    </>
  );
}
