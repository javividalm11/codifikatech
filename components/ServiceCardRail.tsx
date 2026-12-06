'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useSaveData } from '@/lib/client-state';
import styles from './ServiceCardRail.module.css';

type ServiceCard = {
  name: string;
  description: string;
  href: string;
  image: { src: string; position: string };
};

export default function ServiceCardRail({ items }: { items: readonly ServiceCard[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [initialized, setInitialized] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const saveData = useSaveData();
  const animated = initialized && !reducedMotion && !saveData;
  const running = animated && inView && visible && !paused;

  useEffect(() => {
    const element = host.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInitialized(true);
        setInView(entry.isIntersecting);
        setVisible(!document.hidden);
      },
      { threshold: 0.05 },
    );
    const syncVisibility = () => setVisible(!document.hidden);
    observer.observe(element);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  function renderCards(duplicate: boolean) {
    const Item = duplicate ? 'div' : 'li';
    const Title = duplicate ? 'span' : 'h3';
    return items.map((item) => (
      <Item key={item.href} className={styles.item}>
        <Link className={styles.card} href={item.href} tabIndex={duplicate ? -1 : undefined}>
          <div className={styles.image} aria-hidden="true">
            <Image
              src={item.image.src}
              alt=""
              fill
              sizes="(max-width: 600px) 82vw, 352px"
              style={{ objectPosition: item.image.position }}
            />
          </div>
          <div className={styles.copy}>
            <div className={styles.titleRow}>
              <Title className={styles.title}>{item.name}</Title>
              <ArrowUpRight size={28} aria-hidden="true" />
            </div>
            <p>{item.description}</p>
          </div>
        </Link>
      </Item>
    ));
  }

  return (
    <div
      ref={host}
      className={styles.rail}
      data-service-rail
      data-mode={animated ? 'animated' : 'manual'}
      data-play={running ? 'running' : 'paused'}
    >
      <div className={styles.viewport}>
        <div className={styles.track} data-service-track>
          <ul
            className={styles.group}
            role="list"
            aria-label="Servicios destacados"
            data-service-original
          >
            {renderCards(false)}
          </ul>
          {animated && (
            <div
              className={`${styles.group} ${styles.duplicate}`}
              aria-hidden="true"
              data-service-duplicate
            >
              {renderCards(true)}
            </div>
          )}
        </div>
      </div>
      <div className={styles.footer}>
        <Link href="/servicios" className="text-link">
          Explora nuestros servicios
        </Link>
        {animated && (
          <button
            type="button"
            className={styles.control}
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
            {paused ? 'Reanudar movimiento' : 'Pausar movimiento'}
          </button>
        )}
      </div>
    </div>
  );
}
