'use client';

import { useEffect, useState } from 'react';
import { useMediaQuery } from './client-state';

/** Fade the current content out before replacing it; cancel superseded selections. */
export function useMenuTransition<T>(value: T) {
  const [displayedValue, setDisplayedValue] = useState(value);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const compact = useMediaQuery('(max-width: 1200px)');
  const animate = !reducedMotion && !compact;
  const leaving = animate && displayedValue !== value;

  useEffect(() => {
    if (displayedValue === value) return;
    const timer = setTimeout(() => setDisplayedValue(value), animate ? 100 : 0);
    return () => clearTimeout(timer);
  }, [value, displayedValue, animate]);

  return { displayedValue: animate ? displayedValue : value, leaving };
}
