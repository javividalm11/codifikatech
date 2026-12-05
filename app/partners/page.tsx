import { pageMetadata } from '@/lib/metadata';
import Catalog from '@/components/Catalog';
import { CTA, Breadcrumb } from '@/components/Common';
export const metadata = pageMetadata(
  'Partners tecnológicos',
  'Conoce los diez fabricantes del portafolio de CODIFIKA y encuentra la plataforma que responde a tu reto.',
  '/partners',
);
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Partners tecnológicos' }]} />
      <section className="container page-intro">
        <p className="eyebrow">CODIFIKA / PARTNERS TECNOLÓGICOS</p>
        <h1>
          Tecnología especializada.
          <br />
          Una visión conectada.
        </h1>
        <p>
          Conoce los diez fabricantes del portafolio de CODIFIKA y encuentra la plataforma que
          responde a tu reto.
        </p>
      </section>
      <section className="container catalog-section">
        <Catalog onlyPartners />
        <p className="editorial-note">
          Las marcas identifican las plataformas descritas en el portafolio. Disponibilidad,
          licenciamiento y alcance se confirman en la propuesta comercial.
        </p>
      </section>
      <CTA />
    </>
  );
}
