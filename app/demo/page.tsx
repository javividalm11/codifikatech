import { Breadcrumb, CTA } from '@/components/Common';
import ProcessDemo from '@/components/ProcessDemo';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(
  'Explora un proceso conectado',
  'Demostración ficticia y local de recepción, atención y seguimiento, con controles accesibles y alternativa estática.',
  '/demo',
);
export default function DemoPage() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Recursos', href: '/recursos' }, { name: 'Demostración' }]} />
      <section className="container page-intro demo-intro">
        <p className="eyebrow">DEL PRIMER CONTACTO AL SIGUIENTE PASO</p>
        <h1>
          El contexto viaja.
          <br />
          El proceso avanza.
        </h1>
        <p>
          Explora cómo una solicitud puede conservar su información, sus responsables y su
          seguimiento. Un ejemplo conceptual que puedes recorrer a tu ritmo.
        </p>
      </section>
      <section className="container demo-section" aria-label="Demostración de un proceso">
        <ProcessDemo />
      </section>
      <CTA />
    </>
  );
}
