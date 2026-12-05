'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import type { RibbonSceneController } from '@/lib/webgl/ribbon-scene';
import { useMediaQuery, useSaveData } from '@/lib/client-state';
import styles from './SculptureScene.module.css';

type ConnectionPreference = EventTarget & { saveData?: boolean };

export default function SculptureScene({ posterClassName }: { posterClassName: string }) {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<RibbonSceneController | null>(null);
  const pausedRef = useRef(false);
  const requestStart = useRef<() => void>(() => {});
  const compact = useMediaQuery('(max-width: 760px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const saveData = useSaveData();
  const [activated, setActivated] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<'poster' | 'ready' | 'unavailable'>('poster');

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const smallScreen = window.matchMedia('(max-width: 760px)');
    const connection = (navigator as Navigator & { connection?: ConnectionPreference }).connection;
    let disposed = false;
    let visible = false;
    let pending = false;
    let unavailable = false;
    let requested = false;
    let generation = 0;
    let idle: number | undefined;
    let timer: number | undefined;
    const allowed = () =>
      !motion.matches && !connection?.saveData && (!smallScreen.matches || requested);

    function cancelScheduled() {
      generation++;
      pending = false;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
      idle = timer = undefined;
    }

    function releaseScene() {
      controller.current?.dispose();
      controller.current = null;
      element?.replaceChildren();
    }

    function fail() {
      unavailable = true;
      releaseScene();
      if (!disposed) setStatus('unavailable');
    }

    function schedule() {
      if (
        disposed ||
        unavailable ||
        pending ||
        controller.current ||
        !visible ||
        !allowed() ||
        document.hidden ||
        document.readyState !== 'complete'
      )
        return;
      pending = true;
      const current = ++generation;
      async function initialize() {
        idle = timer = undefined;
        if (disposed || current !== generation || !allowed() || !visible || document.hidden) {
          if (current === generation) pending = false;
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-hidden', 'true');
        let context: WebGL2RenderingContext | null;
        try {
          context = canvas.getContext('webgl2', {
            alpha: true,
            antialias: true,
            depth: true,
            stencil: false,
            powerPreference: 'low-power',
          });
        } catch {
          pending = false;
          fail();
          return;
        }
        if (!context || !context.getExtension('EXT_color_buffer_float')) {
          context?.getExtension('WEBGL_lose_context')?.loseContext();
          pending = false;
          fail();
          return;
        }
        try {
          const { createRibbonScene } = await import('@/lib/webgl/ribbon-scene');
          if (disposed || current !== generation || !allowed() || !visible || document.hidden) {
            context.getExtension('WEBGL_lose_context')?.loseContext();
            if (current === generation) pending = false;
            return;
          }
          element?.append(canvas);
          const scene = createRibbonScene(canvas, context, fail);
          controller.current = scene;
          scene.setPaused(pausedRef.current);
          scene.setVisible(visible);
          setStatus('ready');
        } catch {
          canvas.remove();
          context.getExtension('WEBGL_lose_context')?.loseContext();
          if (!disposed && current === generation) fail();
        } finally {
          if (current === generation) pending = false;
        }
      }
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(() => void initialize(), { timeout: 2000 });
      } else {
        timer = window.setTimeout(() => void initialize(), 250);
      }
    }

    function preferencesChanged() {
      cancelScheduled();
      if (!allowed()) {
        releaseScene();
        setStatus('poster');
      } else schedule();
    }

    function screenChanged() {
      requested = false;
      setActivated(false);
      preferencesChanged();
    }
    requestStart.current = () => {
      requested = true;
      schedule();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        controller.current?.setVisible(visible);
        if (visible) schedule();
      },
      { threshold: 0 },
    );
    observer.observe(element);
    motion.addEventListener('change', preferencesChanged);
    smallScreen.addEventListener('change', screenChanged);
    connection?.addEventListener('change', preferencesChanged);
    window.addEventListener('load', schedule);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      disposed = true;
      cancelScheduled();
      observer.disconnect();
      motion.removeEventListener('change', preferencesChanged);
      smallScreen.removeEventListener('change', screenChanged);
      connection?.removeEventListener('change', preferencesChanged);
      window.removeEventListener('load', schedule);
      document.removeEventListener('visibilitychange', schedule);
      releaseScene();
      requestStart.current = () => {};
    };
  }, []);

  function toggleMotion() {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    controller.current?.setPaused(next);
  }

  function activate() {
    setActivated(true);
    requestStart.current();
  }

  return (
    <div
      className={styles.scene}
      data-sculpture-state={status}
      data-motion={status === 'ready' && !paused ? 'playing' : 'static'}
    >
      <Image
        className={posterClassName}
        src="/images/connected-sculpture-v3.webp"
        alt="Escultura conceptual de cintas metálicas entrelazadas: una representación de procesos y sistemas conectados"
        fill
        sizes="(max-width: 1440px) 100vw, 1440px"
        loading="eager"
        fetchPriority="high"
      />
      <div ref={host} className={styles.canvasHost} aria-hidden="true" />
      {status === 'poster' && compact && !reducedMotion && !saveData && (
        <button
          type="button"
          className={styles.motionControl}
          onClick={activate}
          disabled={activated}
          aria-busy={activated}
        >
          <Play size={15} aria-hidden="true" />
          <span>{activated ? 'Preparando…' : 'Ver en movimiento'}</span>
        </button>
      )}
      {status === 'ready' && (
        <button
          type="button"
          className={styles.motionControl}
          onClick={toggleMotion}
          aria-label={paused ? 'Reanudar animación 3D' : 'Pausar animación 3D'}
          aria-pressed={paused}
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          <span>{paused ? 'Reanudar' : 'Pausar'}</span>
        </button>
      )}
    </div>
  );
}
