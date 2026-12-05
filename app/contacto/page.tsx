import { pageMetadata } from '@/lib/metadata';
import ContactForm from '@/components/ContactForm';
import { Breadcrumb } from '@/components/Common';
export const metadata = pageMetadata(
  'Contacto',
  'Conversa con CODIFIKA sobre software, integraciones y soluciones para tu empresa.',
  '/contacto',
);
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Contacto' }]} />
      <section className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">EMPECEMOS POR UNA CONVERSACIÓN</p>
          <h1>
            Tu reto merece
            <br />
            <span className="blue-text">una buena solución.</span>
          </h1>
          <p>
            No necesitas tener todas las respuestas. Cuéntanos dónde estás y qué quieres mejorar.
          </p>
          <div className="contact-email">
            <span>CONTACTO COMERCIAL</span>
            <a href="mailto:comercial@codifika.net">comercial@codifika.net</a>
          </div>
          <div className="contact-next">
            <h2>¿Qué sigue?</h2>
            <p>
              Revisamos tu solicitud, conversamos sobre el contexto y definimos contigo el siguiente
              paso.
            </p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
