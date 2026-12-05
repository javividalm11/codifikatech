import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">PÁGINA NO ENCONTRADA</p>
      <h1>Busquemos otro camino.</h1>
      <p>La dirección que buscas no está disponible. Explora el catálogo o vuelve al inicio.</p>
      <Link className="button" href="/soluciones">
        Explorar soluciones
      </Link>
    </section>
  );
}
