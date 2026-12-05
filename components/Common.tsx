import Link from 'next/link';
export function CTA() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">EL SIGUIENTE PASO EMPIEZA AQUÍ</p>
          <h2>
            Tu próximo avance.
            <br />
            Lo construimos juntos.
          </h2>
        </div>
        <div>
          <p>
            Una conversación para entender tu operación,
            <br />
            identificar oportunidades y trazar el camino.
          </p>
          <Link href="/contacto" className="button light">
            Conversemos
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', href: '/' }, ...items].map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      ...(x.href ? { item: new URL(x.href, base).href } : {}),
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <nav className="breadcrumbs container" aria-label="Ruta de navegación">
        <Link href="/">Inicio</Link>
        {items.map((x, i) => (
          <span key={i}>
            <span aria-hidden="true">/</span>
            {x.href ? (
              <Link href={x.href}>{x.name}</Link>
            ) : (
              <span aria-current="page">{x.name}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
