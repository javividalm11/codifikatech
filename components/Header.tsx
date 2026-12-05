'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useMediaQuery } from '@/lib/client-state';
import { useScrollHeader } from '@/lib/use-scroll-header';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { corporateNavigation, type MenuMode } from '@/lib/navigation';
import CorporateMegaMenu from './CorporateMegaMenu';
import PortalAccessLink from './PortalAccessLink';
import styles from './CorporateMegaMenu.module.css';
import headerStyles from './Header.module.css';
const modes: MenuMode[] = ['services', 'products', 'solutions', 'partners', 'resources'];
const SiteSearch = dynamic(() => import('./SiteSearch'), { ssr: false });

function SearchTrigger({
  mobile = false,
  open,
  onOpen,
}: {
  mobile?: boolean;
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      data-site-search-trigger
      className={`${headerStyles.searchTrigger} ${mobile ? headerStyles.mobileSearch : headerStyles.desktopSearch}`}
      aria-label={mobile ? 'Buscar en Codifika' : 'Buscar Ctrl K en Codifika'}
      title="Buscar en Codifika (Ctrl+K)"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls="site-search-dialog"
      aria-keyshortcuts="Control+k Meta+k"
      onClick={onOpen}
    >
      <Search size={19} aria-hidden="true" />
      <span>{mobile ? 'Buscar en Codifika' : 'Buscar'}</span> <kbd aria-hidden="true">Ctrl K</kbd>
    </button>
  );
}
export default function Header() {
  const path = usePathname();
  return (
    <>
      <div className={headerStyles.spacer} aria-hidden="true" />
      <HeaderContent key={path} path={path} />
    </>
  );
}
function HeaderContent({ path }: { path: string }) {
  const [mobile, setMobile] = useState(false);
  const compact = useMediaQuery('(max-width: 1200px)');
  const [mode, setMode] = useState<MenuMode | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const scroll = useScrollHeader(root, mobile || mode !== null || searchOpen);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Partial<Record<MenuMode, HTMLButtonElement | null>>>({});
  const focusCategories = useRef(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 1200px)');
    const closeOnResize = () => {
      setMobile(false);
      setMode(null);
    };
    query.addEventListener('change', closeOnResize);
    return () => query.removeEventListener('change', closeOnResize);
  }, []);
  useEffect(() => {
    function close(event: PointerEvent) {
      if (searchOpen) return;
      if (!root.current?.contains(event.target as Node)) {
        setMode(null);
        setMobile(false);
      }
    }
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [searchOpen]);
  useEffect(() => {
    if (!(mobile && compact) && !searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobile, compact, searchOpen]);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        !(event.ctrlKey || event.metaKey) ||
        event.altKey ||
        event.key.toLowerCase() !== 'k' ||
        event.repeat
      )
        return;
      const target = event.target;
      if (
        !searchOpen &&
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest('input, textarea, select'))
      )
        return;
      event.preventDefault();
      if (searchOpen) root.current?.querySelector<HTMLInputElement>('#site-search-input')?.focus();
      else {
        const trigger = [
          ...(root.current?.querySelectorAll<HTMLButtonElement>('[data-site-search-trigger]') ||
            []),
        ].find((button) => button.getClientRects().length);
        trigger?.focus();
        setMode(null);
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [searchOpen]);
  useEffect(() => {
    if (mode && focusCategories.current) {
      root.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus();
      focusCategories.current = false;
    }
  }, [mode]);
  function closeMenu(restoreFocus = false) {
    if (restoreFocus && mode) triggers.current[mode]?.focus();
    setMode(null);
  }
  function navigate() {
    setMode(null);
    setMobile(false);
    setSearchOpen(false);
  }
  function openSearch() {
    setMode(null);
    setSearchOpen(true);
  }
  function closeSearch() {
    setSearchOpen(false);
    const trigger = [
      ...(root.current?.querySelectorAll<HTMLButtonElement>('[data-site-search-trigger]') || []),
    ].find((button) => button.getClientRects().length);
    (trigger || mobileButton.current)?.focus({ preventScroll: true });
  }
  return (
    <header
      ref={root}
      className={`header ${styles.header} ${headerStyles.header}`}
      data-scroll-header
      data-hidden={scroll.hidden}
      data-theme={path === '/' && scroll.atTop ? 'hero' : 'surface'}
      onBlur={(event) => {
        if (searchOpen) return;
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) {
          setMode(null);
          setMobile(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        if (searchOpen) return;
        event.preventDefault();
        event.stopPropagation();
        if (mode) closeMenu(true);
        else if (mobile) {
          setMobile(false);
          mobileButton.current?.focus();
        }
      }}
    >
      {mode && !compact && (
        <button
          tabIndex={-1}
          className={styles.backdrop}
          aria-label="Cerrar navegación desplegada"
          onClick={() => closeMenu(true)}
        />
      )}
      <div className={`nav-wrap ${styles.navWrap}`}>
        <Link
          className={`brand ${headerStyles.brand}`}
          href="/"
          title="Ir al inicio"
          onClick={navigate}
        >
          <Image
            className={headerStyles.brandSymbol}
            src="/images/codifika-symbol-hd.webp"
            alt=""
            width={104}
            height={104}
            loading="eager"
            unoptimized
          />
          <span className={headerStyles.brandWordmark} translate="no">
            <span className={headerStyles.brandName}>CODIFIKA TECHNOLOGIES</span>{' '}
            <span className={headerStyles.brandTagline}>LIBERTAD DIGITAL</span>
          </span>
          <span className="sr-only">, inicio</span>
        </Link>
        <button
          ref={mobileButton}
          className="mobile-toggle"
          aria-label={mobile ? 'Cerrar navegación' : 'Abrir navegación'}
          aria-expanded={mobile}
          aria-controls="main-nav"
          onClick={() => {
            setMobile(!mobile);
            if (mobile) setMode(null);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={`navigation ${mobile ? 'visible' : ''} ${styles.navigation}`}
          aria-label="Principal"
        >
          <SearchTrigger mobile open={searchOpen} onOpen={openSearch} />
          <Link
            href="/nosotros"
            onClick={navigate}
            aria-current={path === '/nosotros' ? 'page' : undefined}
          >
            Nosotros
          </Link>
          <div className={`${styles.triggers} ${headerStyles.navigationTriggers}`}>
            {modes.map((key) => (
              <div className="nav-disclosure" key={key}>
                <button
                  ref={(el) => {
                    triggers.current[key] = el;
                  }}
                  aria-expanded={mode === key}
                  aria-controls="corporate-mega-menu"
                  className={`${styles.trigger} ${mode === key || (key === 'services' && path.startsWith('/servicios')) || (key === 'products' && path.startsWith('/productos')) || (key === 'solutions' && path.startsWith('/soluciones')) || (key === 'partners' && path.startsWith('/partners')) || (key === 'resources' && (path.startsWith('/recursos') || path === '/demo' || path === '/integraciones')) ? 'active' : ''}`}
                  onClick={() => setMode(mode === key ? null : key)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown') {
                      event.preventDefault();
                      if (mode === key)
                        root.current
                          ?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')
                          ?.focus();
                      else {
                        focusCategories.current = true;
                        setMode(key);
                      }
                    }
                  }}
                >
                  {corporateNavigation[key].label}
                  <ChevronDown size={14} className={mode === key ? styles.chevronOpen : ''} />
                </button>
              </div>
            ))}
          </div>
          {mode && (
            <CorporateMegaMenu
              key={mode}
              mode={mode}
              onNavigate={navigate}
              onClose={() => closeMenu(true)}
            />
          )}
          <SearchTrigger open={searchOpen} onOpen={openSearch} />
          <PortalAccessLink
            className="button small"
            onOpen={navigate}
            onCancel={() => mobileButton.current?.focus({ preventScroll: true })}
          >
            Iniciar sesión
          </PortalAccessLink>
        </nav>
      </div>
      {searchOpen && <SiteSearch onClose={closeSearch} onNavigate={navigate} />}
    </header>
  );
}
