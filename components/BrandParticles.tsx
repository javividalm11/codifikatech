'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { BrandMorphController } from '@/lib/webgl/brand-morph';
import styles from './BrandParticles.module.css';

export default function BrandParticles() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<BrandMorphController | null>(null);
  const visible = useRef(false);
  const paused = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState<'loading' | 'static' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    let disposed = false;
    let pending = false;
    let failed = false;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & {
        connection?: EventTarget & { saveData?: boolean };
      }
    ).connection;
    const allowed = () => !preference.matches && !connection?.saveData;
    const active = () => visible.current && !document.hidden && !paused.current;
    function fail() {
      failed = true;
      scene.current?.dispose();
      scene.current = null;
      target!.replaceChildren();
      if (!disposed) setStatus('unavailable');
    }
    async function start() {
      if (
        disposed ||
        pending ||
        failed ||
        scene.current ||
        !allowed() ||
        !visible.current ||
        document.hidden
      )
        return;
      pending = true;
      try {
        const { createBrandMorph } = await import('@/lib/webgl/brand-morph');
        await document.fonts.ready;
        if (disposed || !allowed() || !visible.current || document.hidden) return;
        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-hidden', 'true');
        target!.append(canvas);
        scene.current = createBrandMorph(canvas, fail);
        scene.current.setRunning(active());
        setStatus('ready');
      } catch {
        if (!disposed) fail();
      } finally {
        pending = false;
      }
    }
    function sync() {
      if (!allowed()) {
        scene.current?.dispose();
        scene.current = null;
        target!.replaceChildren();
        setStatus('static');
      } else if (scene.current) scene.current.setRunning(active());
      else void start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      sync();
    });
    observer.observe(target);
    preference.addEventListener('change', sync);
    connection?.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      disposed = true;
      observer.disconnect();
      preference.removeEventListener('change', sync);
      connection?.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      scene.current?.dispose();
      scene.current = null;
      target.replaceChildren();
    };
  }, []);

  function togglePause() {
    paused.current = !paused.current;
    setIsPaused(paused.current);
    scene.current?.setRunning(visible.current && !document.hidden && !paused.current);
  }

  const fallbackImage = (
    <Image
      className={styles.fallback}
      src="/images/CodifikaLogo.png"
      alt=""
      width={1280}
      height={1296}
      sizes="(max-width: 900px) 280px, 340px"
      loading="eager"
    />
  );

  return (
    <div className={styles.root} data-brand-particles={status}>
      <div className={styles.visual} role="img" aria-label="Codifika Technologies">
        {(status === 'static' || status === 'unavailable') && fallbackImage}
        <noscript>{fallbackImage}</noscript>
        <div ref={host} className={styles.host} aria-hidden="true" />
      </div>
      {status === 'ready' && (
        <button
          type="button"
          className={styles.motionToggle}
          onClick={togglePause}
          aria-label={isPaused ? 'Reanudar animación' : 'Pausar animación'}
          title={isPaused ? 'Reanudar animación' : 'Pausar animación'}
          aria-pressed={isPaused}
        />
      )}
    </div>
  );
}
