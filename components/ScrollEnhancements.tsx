'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function ScrollEnhancements() {
  const path = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading,.expertise,.solution-row,.home-faq',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    elements.forEach((el) => {
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove('reveal-ready', 'is-revealed'));
    };
  }, [path]);
  return null;
}
