import { Breadcrumb } from '@/components/Common';
export const metadata = {
  title: 'Aviso legal',
  robots: { index: false, follow: false },
  alternates: { canonical: '/aviso-legal' },
};
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Aviso legal' }]} />
      <article className="container legal">
        <p className="eyebrow">INFORMACIÓN DEL SITIO</p>
        <h1>Aviso legal</h1>
        <div className="notice">
          <p>
            Borrador pendiente de aprobación. Antes de publicar deben confirmarse los datos del
            titular y las condiciones legales aplicables.
          </p>
        </div>
        <h2>Información comercial</h2>
        <p>
          El contenido presenta servicios de desarrollo y plataformas descritas en el portafolio
          proporcionado. No constituye una oferta vinculante ni una garantía de disponibilidad de
          funciones.
        </p>
        <h2>Marcas y fabricantes</h2>
        <p>
          Los nombres de fabricantes identifican sus respectivos productos. Su inclusión no acredita
          certificaciones ni condiciones de distribución o reventa. Esas condiciones deben
          confirmarse en cada propuesta.
        </p>
        <h2>Propuestas y licencias</h2>
        <p>
          El alcance, precio, plazo y licencias de cualquier proyecto se establecen en una propuesta
          específica. No se publican precios de referencia del PDF por requerir validación
          actualizada.
        </p>
        <h2>Pendientes para producción</h2>
        <p>
          Codifika debe proporcionar titular, domicilio, datos registrales, condiciones de uso y
          textos jurídicos aprobados. Contacto comercial: comercial@codifika.net.
        </p>
      </article>
    </>
  );
}
