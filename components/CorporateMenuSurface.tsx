'use client';

import { useEffect, useRef } from 'react';
import type { MenuMode } from '@/lib/navigation';
import { useMenuTransition } from '@/lib/use-menu-transition';
import CorporateMegaMenu from './CorporateMegaMenu';
import styles from './CorporateMegaMenu.module.css';

/** Keep the white surface mounted while its contents and height change. */
export default function CorporateMenuSurface({
  mode,
  open,
  onNavigate,
  onClose,
  onPointerEnter,
  onReady,
}: {
  mode: MenuMode;
  open: boolean;
  onNavigate: () => void;
  onClose: () => void;
  onPointerEnter: () => void;
  onReady: () => void;
}) {
  const surface = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const { displayedValue: displayedMode, leaving } = useMenuTransition(mode);

  useEffect(() => {
    if (!leaving && open) onReady();
  }, [displayedMode, leaving, open, onReady]);

  useEffect(() => {
    const element = content.current;
    const container = surface.current;
    if (!element || !container) return;
    const observer = new ResizeObserver(() => {
      container.style.setProperty('--menu-height', `${element.getBoundingClientRect().height}px`);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [displayedMode]);

  return (
    <div
      ref={surface}
      className={styles.surface}
      data-navigation-surface
      data-state={open ? 'open' : 'closing'}
      aria-hidden={!open}
      inert={!open}
      onPointerEnter={onPointerEnter}
    >
      <div
        key={displayedMode}
        ref={content}
        className={styles.surfaceContent}
        data-content-state={leaving ? 'leaving' : 'entered'}
        inert={leaving}
        aria-hidden={leaving}
      >
        <CorporateMegaMenu mode={displayedMode} onNavigate={onNavigate} onClose={onClose} />
      </div>
    </div>
  );
}
