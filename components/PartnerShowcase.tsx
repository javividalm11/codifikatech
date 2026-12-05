'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import type { Offering } from '@/lib/content';
import { createPartnerScrollMotion } from '@/lib/partner-scroll-motion';
import CatalogCard from './CatalogCard';
import styles from './PartnerShowcase.module.css';

export default function PartnerShowcase({ items }: { items: Offering[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return createPartnerScrollMotion(root.current);
  }, []);

  const editorial = items.length >= 4;
  return (
    <div
      ref={root}
      className={`${styles.stage} ${editorial ? '' : styles.compact}`}
      data-partner-showcase
      data-scroll-motion="static"
    >
      {editorial && (
        <aside className={styles.intro} aria-labelledby="partner-showcase-title">
          <div className={styles.sticky}>
            <p className={styles.eyebrow}>NUESTRO ECOSISTEMA</p>
            <h2 id="partner-showcase-title">
              Distintas tecnologías.
              <span>Un mismo objetivo.</span>
            </h2>
            <p>
              Conoce las plataformas del portafolio y encuentra el punto de partida para tu empresa.
            </p>
            <Link className="button" href="/contacto">
              Hablemos de tu proyecto
            </Link>
            <Link className="text-link" href="/soluciones">
              Explorar soluciones
            </Link>
          </div>
        </aside>
      )}
      <ul className={styles.cards} aria-label="Plataformas del portafolio" role="list">
        {items.map((item) => (
          <li key={item.slug} className={styles.slot} data-partner-card>
            <div className={styles.surface} data-partner-surface>
              <CatalogCard item={item} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
