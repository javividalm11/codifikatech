'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { marketplacePortalUrl } from '@/lib/portal-links';
import styles from './PortalAccessLink.module.css';

export default function PortalAccessLink({
  className,
  children,
  onOpen,
  onCancel,
}: {
  className?: string;
  children: ReactNode;
  onOpen?: () => void;
  onCancel?: () => void;
}) {
  const [opening, setOpening] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const anchor = useRef<HTMLAnchorElement>(null);
  const titleId = useId();
  const statusId = useId();

  function cancel() {
    dialog.current?.close();
    setOpening(false);
    if (anchor.current?.getClientRects().length) anchor.current.focus({ preventScroll: true });
    else onCancel?.();
  }

  useEffect(() => {
    const reset = () => setOpening(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  useEffect(() => {
    if (!opening) return;
    const modal = dialog.current;
    modal?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Let the short entrance animation paint before the cross-origin navigation.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(
      () => window.location.assign(marketplacePortalUrl),
      reduced ? 0 : 320,
    );
    return () => {
      window.clearTimeout(timer);
      modal?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [opening]);

  return (
    <>
      <a
        ref={anchor}
        href={marketplacePortalUrl}
        className={className}
        aria-busy={opening || undefined}
        onClick={(event) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          event.preventDefault();
          onOpen?.();
          setOpening(true);
        }}
      >
        {children}
      </a>
      {opening &&
        createPortal(
          <dialog
            ref={dialog}
            className={styles.overlay}
            aria-labelledby={titleId}
            aria-describedby={statusId}
            onKeyDown={(event) => {
              if (event.key === 'Escape') event.stopPropagation();
              if (event.key === 'Tab') {
                event.preventDefault();
                event.currentTarget.querySelector('button')?.focus();
              }
            }}
            onCancel={(event) => {
              event.preventDefault();
              event.stopPropagation();
              cancel();
            }}
          >
            <div className={styles.content}>
              <div className={styles.symbol} aria-hidden="true">
                <Image src="/images/codifika-symbol-hd.webp" alt="" width={64} height={65} />
              </div>
              <p className={styles.eyebrow}>CODIFIKA / MARKETPLACE</p>
              <h2 id={titleId}>Conectando con Marketplace</h2>
              <p id={statusId} role="status">
                Abriendo marketplace.codifika.net…
              </p>
              <span className={styles.track} aria-hidden="true" />
              <button type="button" onClick={cancel}>
                Cancelar
              </button>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
