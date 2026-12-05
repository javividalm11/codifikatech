'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Destinations are supplied only by the local route catalogue.
export default function PreviewRedirect({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    if (href.startsWith('/')) router.replace(href);
    else window.location.replace(href);
  }, [href, router]);
  return (
    <section className="section container">
      <h1>Continuar</h1>
      <Link className="text-link" href={href}>Ir a la página solicitada</Link>
    </section>
  );
}
