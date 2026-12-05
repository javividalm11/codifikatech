'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useSaveData } from '@/lib/client-state';
import styles from './MagnaverumImageRail.module.css';

type GalleryImage = { src: string; width: number; height: number; alt: string; title: string };

export default function MagnaverumImageRail({
  images,
  variant,
}: {
  images: readonly GalleryImage[];
  variant: 'screens' | 'stories';
}) {
  const host = useRef<HTMLDivElement>(null);
  const [initialized, setInitialized] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const saveData = useSaveData();
  const animated = initialized && !reducedMotion && !saveData;
  const running = animated && inView && visible && !paused;
  const label =
    variant === 'screens' ? 'capturas de Profesor Magna' : 'ilustraciones de Profesor Magna';
  const List = variant === 'stories' ? 'ol' : 'ul';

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
    const synchronizeVisibility = () => setVisible(!document.hidden);
    observer.observe(element);
    document.addEventListener('visibilitychange', synchronizeVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', synchronizeVisibility);
    };
  }, []);

  function renderItems(duplicate: boolean) {
    const Item = duplicate ? 'div' : 'li';
    return images.map((image, index) => (
      <Item key={image.src} className={styles.item}>
        <a
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : undefined}
          aria-label={
            variant === 'screens'
              ? `Ampliar captura: ${image.title} (nueva pestaña)`
              : `Ampliar ilustración ${index + 1}: ${image.title} (nueva pestaña)`
          }
        >
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={duplicate ? '' : image.alt}
            sizes={
              variant === 'screens'
                ? '(max-width: 1058px) 180px, (max-width: 1470px) 17vw, 250px'
                : '(max-width: 913px) 210px, (max-width: 1391px) 23vw, 320px'
            }
          />
        </a>
      </Item>
    ));
  }

  return (
    <div
      ref={host}
      className={`${styles.rail} ${variant === 'stories' ? styles.stories : ''}`}
      data-image-rail={variant}
      data-mode={animated ? 'animated' : 'static'}
      data-play={running ? 'running' : 'paused'}
      role="group"
      aria-label={label}
    >
      {animated && (
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.control}
            onClick={() => setPaused((value) => !value)}
            aria-label={`${paused ? 'Reanudar' : 'Pausar'} desplazamiento de las ${label}`}
            title={paused ? 'Reanudar movimiento' : 'Pausar movimiento'}
          >
            {paused ? (
              <Play size={18} aria-hidden="true" />
            ) : (
              <Pause size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      )}
      <div className={styles.viewport}>
        <div className={styles.track} data-image-track>
          <List className={styles.group} role="list" data-rail-copy="original">
            {renderItems(false)}
          </List>
          {animated && (
            <div
              className={`${styles.group} ${styles.duplicate}`}
              aria-hidden="true"
              data-rail-copy="duplicate"
            >
              {renderItems(true)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
