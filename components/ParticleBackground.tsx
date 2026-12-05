'use client';

import { useEffect, useRef, useState } from 'react';
import type { ParticleFieldController } from '@/lib/webgl/particle-field';
import { createHeroTitleMotion } from '@/lib/hero-title-motion';
import styles from './ParticleBackground.module.css';

export default function ParticleBackground() {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<ParticleFieldController | null>(null);
  const [status, setStatus] = useState<'static' | 'ready' | 'unavailable'>('static');

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    const surface = target.closest('section');
    const heading = surface?.querySelector<HTMLElement>('[data-hero-title]');
    const titleMotion = surface && heading ? createHeroTitleMotion(heading, surface) : undefined;
    let pointerX = 0.5;
    let pointerY = 0.5;
    function pointerMoved(event: PointerEvent) {
      if (!event.isPrimary) return;
      const bounds = target!.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width;
      pointerY = (event.clientY - bounds.top) / bounds.height;
      controller.current?.setPointer(pointerX, pointerY, true);
    }
    function pointerReleased() {
      controller.current?.setPointer(pointerX, pointerY, false);
    }
    function pointerUp(event: PointerEvent) {
      if (event.pointerType !== 'mouse') pointerReleased();
    }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (
      navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }
    ).connection;
    let disposed = false;
    let intersecting = false;
    let pending = false;
    let failed = false;
    let generation = 0;
    let initialization: AbortController | undefined;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const allowed = () => !preference.matches && !connection?.saveData;
    const visible = () => intersecting && !document.hidden;
    function clearSchedule() {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      idle = undefined;
      timer = undefined;
    }
    function fail() {
      failed = true;
      controller.current?.dispose();
      controller.current = null;
      titleMotion?.reset();
      target!.replaceChildren();
      if (!disposed) setStatus('unavailable');
    }
    async function start() {
      clearSchedule();
      if (disposed || pending || failed || controller.current || !allowed() || !visible()) return;
      pending = true;
      const currentGeneration = generation;
      try {
        const { createParticleField } = await import('@/lib/webgl/particle-field');
        if (disposed || currentGeneration !== generation || !allowed() || !visible()) return;
        const canvas = document.createElement('canvas');
        target!.append(canvas);
        initialization = new AbortController();
        const field = await createParticleField(
          canvas,
          fail,
          initialization.signal,
          titleMotion?.update,
        );
        if (disposed || currentGeneration !== generation || !allowed()) {
          field.dispose();
          canvas.remove();
          return;
        }
        controller.current = field;
        controller.current.setVisible(visible());
        setStatus('ready');
      } catch {
        if (!disposed && currentGeneration === generation) fail();
      } finally {
        pending = false;
        if (currentGeneration !== generation) schedule();
      }
    }
    function schedule() {
      if (
        disposed ||
        pending ||
        failed ||
        controller.current ||
        !allowed() ||
        !visible() ||
        document.readyState !== 'complete' ||
        idle !== undefined ||
        timer !== undefined
      )
        return;
      if ('requestIdleCallback' in window)
        idle = window.requestIdleCallback(() => void start(), { timeout: 1800 });
      else timer = setTimeout(() => void start(), 120);
    }
    function preferenceChanged() {
      generation++;
      initialization?.abort();
      clearSchedule();
      if (!allowed()) {
        controller.current?.dispose();
        controller.current = null;
        target!.replaceChildren();
        titleMotion?.reset();
        setStatus('static');
      } else schedule();
    }
    function visibilityChanged() {
      controller.current?.setVisible(visible());
      if (!visible()) pointerReleased();
      if (visible()) schedule();
      else clearSchedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      visibilityChanged();
    });
    observer.observe(target);
    preference.addEventListener('change', preferenceChanged);
    connection?.addEventListener('change', preferenceChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
    window.addEventListener('load', schedule);
    surface?.addEventListener('pointermove', pointerMoved, { passive: true });
    surface?.addEventListener('pointerdown', pointerMoved, { passive: true });
    surface?.addEventListener('pointerleave', pointerReleased);
    surface?.addEventListener('pointercancel', pointerReleased);
    surface?.addEventListener('pointerup', pointerUp, { passive: true });
    return () => {
      disposed = true;
      initialization?.abort();
      clearSchedule();
      observer.disconnect();
      preference.removeEventListener('change', preferenceChanged);
      connection?.removeEventListener('change', preferenceChanged);
      document.removeEventListener('visibilitychange', visibilityChanged);
      window.removeEventListener('load', schedule);
      surface?.removeEventListener('pointermove', pointerMoved);
      surface?.removeEventListener('pointerdown', pointerMoved);
      surface?.removeEventListener('pointerleave', pointerReleased);
      surface?.removeEventListener('pointercancel', pointerReleased);
      surface?.removeEventListener('pointerup', pointerUp);
      titleMotion?.dispose();
      controller.current?.dispose();
      controller.current = null;
      target.replaceChildren();
    };
  }, []);

  return (
    <div
      className={styles.background}
      data-particle-state={status}
      data-motion={status === 'ready' ? 'playing' : 'static'}
      aria-hidden="true"
    >
      <div className={styles.texture} aria-hidden="true" />
      <div className={styles.fallback} aria-hidden="true" />
      <div ref={host} className={styles.canvasHost} aria-hidden="true" />
    </div>
  );
}
