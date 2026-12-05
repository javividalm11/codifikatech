'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useSaveData } from '@/lib/client-state';
import styles from './AnimatedSolutionScene.module.css';

type Props = {
  image: string;
  animation: string;
  alt: string;
  position: string;
  width: number;
  height: number;
};

export default function AnimatedSolutionScene({
  image,
  animation,
  alt,
  position,
  width,
  height,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const saveData = useSaveData();
  const animate = inView && visible && !reducedMotion && !saveData && !failed;

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        setVisible(!document.hidden);
      },
      { threshold: 0.1 },
    );
    const synchronizeVisibility = () => setVisible(!document.hidden);
    observer.observe(element);
    document.addEventListener('visibilitychange', synchronizeVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', synchronizeVisibility);
    };
  }, []);

  return (
    <div
      ref={host}
      className={styles.scene}
      data-solution-scene
      data-motion={animate ? 'enabled' : 'static'}
    >
      <Image
        src={image}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width:1100px) 768px, 924px"
        style={{ objectPosition: position }}
      />
      {animate && (
        <Image
          src={animation}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading="eager"
          className={styles.motion}
          style={{ objectPosition: position, opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
