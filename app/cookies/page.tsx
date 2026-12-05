import { Breadcrumb } from '@/components/Common';
export const metadata = {
  title: 'Política de cookies',
  robots: { index: false, follow: false },
  alternates: { canonical: '/cookies' },
};
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Política de cookies' }]} />
      <article className="container legal">
        <p className="eyebrow">INFORMACIÓN DEL SITIO</p>
        <h1>Política de cookies</h1>
        <div className="notice">
          <p>
            Información técnica de esta implementación. Pendiente de revisión al configurar los
            servicios definitivos.
          </p>
        </div>
        <h2>Configuración actual</h2>
        <p>
          Esta versión no incorpora cookies de analítica, publicidad ni rastreadores de terceros. La
          búsqueda y los filtros se ejecutan en el navegador sin persistir datos personales.
        </p>
        <h2>Servicios externos</h2>
        <p>
          Los enlaces a fabricantes abren sus sitios y quedan sujetos a sus políticas. No se cargan
          contenidos embebidos de esos fabricantes.
        </p>
        <h2>Cambios futuros</h2>
        <p>
          Antes de integrar analítica, publicidad o servicios que almacenen identificadores, debe
          actualizarse esta página y configurarse el consentimiento que corresponda.
        </p>
      </article>
    </>
  );
}
