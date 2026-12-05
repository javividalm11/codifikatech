'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useMediaQuery, useSaveData } from '@/lib/client-state';
import styles from './PresenceFilm.module.css';

const subscribeHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function PresenceFilm() {
  const hydrated = useSyncExternalStore(subscribeHydration, clientSnapshot, serverSnapshot);
  const host = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const saveData = useSaveData();
  const staticMode = reducedMotion || saveData;

  useEffect(() => {
    const element = video.current;
    const target = host.current;
    if (!element || !target) return;
    let intersecting = false;
    let disposed = false;
    let generation = 0;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }
    ).connection;

    function stop() {
      generation++;
      element!.pause();
    }
    async function synchronize() {
      if (
        disposed ||
        failed ||
        motion.matches ||
        connection?.saveData ||
        !intersecting ||
        document.hidden
      ) {
        stop();
        return;
      }
      if (!element!.getAttribute('src')) {
        element!.src = '/media/international-presence.mp4';
        element!.load();
      }
      const attempt = ++generation;
      try {
        await element!.play();
        if (disposed || attempt !== generation) element!.pause();
      } catch {
        if (!disposed && attempt === generation) setFailed(true);
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        void synchronize();
      },
      { threshold: 0.05 },
    );
    observer.observe(target);
    document.addEventListener('visibilitychange', synchronize);
    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', synchronize);
    };
  }, [failed, staticMode]);

  return (
    <div
      ref={host}
      className={styles.film}
      data-presence-film
      data-motion={!hydrated || staticMode || failed ? 'static' : 'playing'}
      data-ready={ready}
    >
      <div className={styles.visual} aria-hidden="true">
        <Image
          src="/images/international-presence.webp"
          alt=""
          fill
          sizes="100vw"
          className={styles.poster}
        />
        <video
          ref={video}
          className={styles.video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
          disablePictureInPicture
        />
        <div className={styles.shade} />
      </div>
    </div>
  );
}
