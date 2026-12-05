import Link from 'next/link';
export const metadata = { title: 'Acceso en la versión de prueba', robots: { index: false, follow: false } };
export default function Page() {
  return (
    <section className="section container">
      <p className="eyebrow">VERSIÓN DE PRUEBA</p>
      <h1>La web para conocer Codifika.</h1>
      <p>El acceso a cuentas y las solicitudes privadas no están disponibles en esta versión.</p>
      <Link href="/productos" className="text-link">Explorar los productos</Link>
    </section>
  );
}
