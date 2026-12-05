import { pageMetadata } from '@/lib/metadata';
import Catalog from '@/components/Catalog';
import { CTA, Breadcrumb } from '@/components/Common';
export const metadata = pageMetadata(
  'Nuestros servicios',
  'Desarrollo, integración, infraestructura y recursos humanos para acompañar las necesidades de tu operación.',
  '/servicios',
);
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Nuestros servicios' }]} />
      <section className="container page-intro">
        <p className="eyebrow">CODIFIKA / NUESTROS SERVICIOS</p>
        <h1>
          Tu operación,
          <br />
          nuestro punto de partida.
        </h1>
        <p>
          Desarrollo, integración, infraestructura y recursos humanos para acompañar las necesidades
          de tu operación. Encuentra el servicio que responde a tu siguiente paso.
        </p>
      </section>
      <section className="container catalog-section">
        <Catalog onlyServices />
      </section>
      <CTA />
    </>
  );
}
