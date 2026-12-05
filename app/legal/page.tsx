import Link from 'next/link';
import { Breadcrumb } from '@/components/Common';
import { pageMetadata } from '@/lib/metadata';
export const metadata = {
  ...pageMetadata(
    'Información legal en revisión',
    'Documentos legales de la versión local, pendientes de validación del titular.',
    '/legal',
  ),
  robots: { index: false, follow: false },
};
export default function LegalPage() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Información legal' }]} />
      <section className="container page-intro">
        <p className="eyebrow">VERSIÓN LOCAL · DOCUMENTOS EN REVISIÓN</p>
        <h1>Información legal.</h1>
        <p>
          Estos documentos son borradores de trabajo. El titular debe completar y aprobar los textos
          definitivos antes de habilitar la operación en producción.
        </p>
        <div className="legal-links">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
      </section>
    </>
  );
}
