'use client';

import { useEffect, useState, type RefObject } from 'react';

/** Direction is accumulated so tiny trackpad movements cannot flicker the navigation. */
export function useScrollHeader(root: RefObject<HTMLElement | null>, pinned: boolean) {
  const [state, setState] = useState({ atTop: true, hidden: false });
  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    let anchorY = previousY;
    let direction = 0;
    let frame = 0;
    let hidden = false;
    const element = root.current;
    function publish(y: number) {
      const atTop = y <= 8;
      setState((previous) =>
        previous.atTop === atTop && previous.hidden === hidden ? previous : { atTop, hidden },
      );
    }
    function update() {
      frame = 0;
      // Clamp elastic overscroll at both ends of the document.
      const maximum = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maximum));
      const delta = y - previousY;
      previousY = y;
      if (y <= 8 || pinned || element?.querySelector(':focus-visible')) {
        hidden = false;
        anchorY = y;
        direction = 0;
      } else if (delta !== 0) {
        const nextDirection = Math.sign(delta);
        if (nextDirection !== direction) {
          direction = nextDirection;
          anchorY = y - delta;
        }
        if (Math.abs(y - anchorY) >= 12) hidden = direction > 0;
      }
      publish(y);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function reveal() {
      hidden = false;
      previousY = Math.max(0, window.scrollY);
      anchorY = previousY;
      direction = 0;
      publish(previousY);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    element?.addEventListener('focusin', reveal);
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      element?.removeEventListener('focusin', reveal);
    };
  }, [root, pinned]);
  return { ...state, hidden: state.hidden && !pinned };
}
