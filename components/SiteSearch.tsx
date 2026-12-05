'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { searchSite } from '@/lib/site-search';
import styles from './SiteSearch.module.css';

export default function SiteSearch({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const resultsList = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchSite(query), [query]);
  const searching = query.trim().length > 0;
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    input.current?.focus({ preventScroll: true });
    return () => element?.close();
  }, []);
  function close() {
    dialog.current?.close();
    onClose();
  }
  function links() {
    return [...(resultsList.current?.querySelectorAll<HTMLAnchorElement>('a') || [])];
  }
  return (
    <dialog
      ref={dialog}
      id="site-search-dialog"
      className={styles.dialog}
      aria-labelledby="site-search-title"
      aria-describedby="site-search-description"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          close();
          return;
        }
        if (event.key !== 'Tab') return;
        const items = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]',
          ),
        ].filter((element) => element.getClientRects().length);
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          close();
      }}
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>EXPLORA CODIFIKA</p>
          <h2 id="site-search-title">¿Qué estás buscando?</h2>
        </div>
        <button type="button" className={styles.close} aria-label="Cerrar búsqueda" onClick={close}>
          <X size={20} />
        </button>
      </div>
      <p className={styles.description} id="site-search-description">
        Encuentra servicios, soluciones, partners y guías por nombre o tema.
      </p>
      <form
        role="search"
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          links()[0]?.click();
        }}
      >
        <label className="sr-only" htmlFor="site-search-input">
          Buscar en Codifika
        </label>
        <Search size={20} aria-hidden="true" />
        <input
          ref={input}
          id="site-search-input"
          type="search"
          value={query}
          maxLength={120}
          placeholder="Prueba «CRM», «biometría» o «páginas web»"
          autoComplete="off"
          spellCheck={false}
          aria-controls="site-search-results"
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
            event.preventDefault();
            const items = links();
            (event.key === 'ArrowDown' ? items[0] : items.at(-1))?.focus();
          }}
        />
        {query && (
          <button
            type="button"
            className={styles.clear}
            aria-label="Borrar búsqueda"
            onClick={() => {
              setQuery('');
              input.current?.focus();
            }}
          >
            <X size={17} />
          </button>
        )}
      </form>
      <div className={styles.results}>
        <p role="status" aria-live="polite" className={styles.status}>
          {searching
            ? `${results.length}${results.length === 8 ? ' primeros' : ''} ${results.length === 1 ? 'resultado' : 'resultados'}`
            : 'PARA EMPEZAR'}
        </p>
        {results.length ? (
          <ul
            id="site-search-results"
            ref={resultsList}
            className={styles.list}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
              const items = links();
              const index = items.indexOf(document.activeElement as HTMLAnchorElement);
              if (index < 0) return;
              event.preventDefault();
              if (event.key === 'ArrowUp' && index === 0) input.current?.focus();
              else
                items[
                  (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
                ]?.focus();
            }}
          >
            {results.map((result) => (
              <li key={result.href}>
                <Link
                  href={result.href}
                  prefetch={false}
                  onClick={() => {
                    dialog.current?.close();
                    onNavigate();
                  }}
                >
                  <div className={styles.resultCopy}>
                    <span className={styles.meta}>
                      <span>{result.type}</span>
                      {searching && result.match !== 'direct' && (
                        <span className={styles.match}>
                          {result.match === 'related' ? 'Relacionado' : 'Coincidencia similar'}
                        </span>
                      )}
                    </span>
                    <span className={styles.resultTitle}>{result.title}</span>
                    <span className={styles.excerpt}>{result.description}</span>
                  </div>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div id="site-search-results" className={styles.empty}>
            <Search size={26} aria-hidden="true" />
            <h3>No encontramos coincidencias</h3>
            <p>Prueba con otra palabra o con un término más general.</p>
            <Link
              href="/soluciones"
              onClick={() => {
                dialog.current?.close();
                onNavigate();
              }}
            >
              Explorar todas las soluciones <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
      <div className={styles.footer}>
        <span>Busca también con términos relacionados.</span>
        <span className={styles.shortcuts}>
          <kbd>↑</kbd>
          <kbd>↓</kbd> navegar <kbd>Esc</kbd> cerrar
        </span>
      </div>
    </dialog>
  );
}
