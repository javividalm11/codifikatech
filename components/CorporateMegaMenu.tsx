'use client';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useMediaQuery } from '@/lib/client-state';
import { useMenuTransition } from '@/lib/use-menu-transition';
import Image from 'next/image';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import {
  corporateNavigation,
  navigationImage,
  navigationImageAlt,
  type MenuMode,
} from '@/lib/navigation';
import { resourceNavigationImages, serviceNavigationImages } from '@/lib/navigation-images';
import PartnerLogo from './PartnerLogo';
import styles from './CorporateMegaMenu.module.css';
export default function CorporateMegaMenu({
  mode,
  onNavigate,
  onClose,
}: {
  mode: MenuMode;
  onNavigate: () => void;
  onClose: () => void;
}) {
  const menu = corporateNavigation[mode];
  const [groupIndex, setGroupIndex] = useState(0);
  const group = menu.groups[groupIndex];
  const [featuredSlug, setFeaturedSlug] = useState(group.items[0].slug);
  const featured = group.items.find((x) => x.slug === featuredSlug) || group.items[0];
  const { displayedValue: displayedGroup, leaving: groupLeaving } = useMenuTransition(group);
  const { displayedValue: displayedFeatured, leaving: previewLeaving } =
    useMenuTransition(featured);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const horizontal = useMediaQuery('(max-width: 600px)');
  function select(index: number) {
    setGroupIndex(index);
    setFeaturedSlug(menu.groups[index].items[0].slug);
  }
  function navigateCategories(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (['ArrowDown', 'ArrowRight'].includes(event.key)) next = (index + 1) % menu.groups.length;
    else if (['ArrowUp', 'ArrowLeft'].includes(event.key))
      next = (index + menu.groups.length - 1) % menu.groups.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = menu.groups.length - 1;
    else return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus();
  }
  return (
    <section
      id="corporate-mega-menu"
      className={`${styles.panel} ${mode === 'products' ? styles.productsPanel : ''}`}
      aria-label={`Explorar ${menu.label.toLowerCase()}`}
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.kicker}>EXPLORA CODIFIKA</p>
          <h2>{menu.title}</h2>
        </div>
        <button className={styles.close} aria-label="Cerrar mega menú" onClick={onClose}>
          <X size={19} />
        </button>
      </div>
      <div className={styles.columns}>
        <div className={styles.categories}>
          <p className={styles.columnLabel}>POR ÁREA DE INTERÉS</p>
          <div
            role="tablist"
            aria-label={`Categorías de ${menu.label.toLowerCase()}`}
            aria-orientation={horizontal ? 'horizontal' : 'vertical'}
            className={styles.categoryList}
          >
            {menu.groups.map((category, index) => (
              <button
                key={category.id}
                role="tab"
                id={`corporate-category-${category.id}`}
                aria-controls="corporate-category-panel"
                aria-selected={index === groupIndex}
                tabIndex={index === groupIndex ? 0 : -1}
                ref={(el) => {
                  buttons.current[index] = el;
                }}
                className={styles.category}
                style={{ '--menu-order': index } as CSSProperties}
                onClick={() => select(index)}
                onKeyDown={(event) => navigateCategories(event, index)}
              >
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </button>
            ))}
          </div>
        </div>
        <div
          role="tabpanel"
          key={displayedGroup.id}
          id="corporate-category-panel"
          aria-labelledby={`corporate-category-${displayedGroup.id}`}
          className={styles.catalog}
          data-content-state={groupLeaving ? 'leaving' : 'entered'}
          inert={groupLeaving}
        >
          <div className={styles.catalogHeading}>
            <h3>
              {displayedGroup.href ? (
                <Link href={displayedGroup.href} onClick={onNavigate}>
                  {displayedGroup.name} →
                </Link>
              ) : (
                displayedGroup.name
              )}
            </h3>
            <span>
              {displayedGroup.items.length}{' '}
              {displayedGroup.items.length === 1 ? 'opción' : 'opciones'}
            </span>
          </div>
          <div
            className={`${styles.items} ${displayedGroup.items.length > 6 ? styles.twoColumns : ''}`}
          >
            {displayedGroup.items.map((item, index) => {
              return (
                <Link
                  key={item.slug}
                  data-menu-item
                  style={{ '--menu-order': index } as CSSProperties}
                  href={item.href}
                  onClick={onNavigate}
                  onPointerEnter={() => setFeaturedSlug(item.slug)}
                  onFocus={() => setFeaturedSlug(item.slug)}
                  className={`${styles.item} ${featured.slug === item.slug ? styles.featuredItem : ''}`}
                >
                  <div
                    className={`${styles.visual} ${item.partner || item.logo ? styles.logoVisual : ''}`}
                  >
                    {item.logo ? (
                      <PartnerLogo slug={item.logo.slug} name={item.logo.name} decorative />
                    ) : item.partner ? (
                      <PartnerLogo slug={item.slug} name={item.name} decorative />
                    ) : (
                      <Image
                        src={navigationImage(item, 'thumbnail')}
                        alt=""
                        width={160}
                        height={160}
                        unoptimized
                      />
                    )}
                  </div>
                  <span className={styles.itemCopy}>
                    <strong>{item.name}</strong>
                    {(mode === 'partners' || mode === 'resources') && <span>{item.category}</span>}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
        <aside
          className={styles.preview}
          data-content-state={previewLeaving ? 'leaving' : 'entered'}
          inert={previewLeaving}
          aria-label={mode === 'resources' ? 'Recurso destacado' : 'Solución destacada'}
        >
          <div
            key={`${displayedFeatured.slug}-visual`}
            className={`${styles.previewVisual} ${displayedFeatured.partner && displayedFeatured.slug !== 'magnaverum' ? styles.previewLogo : ''} ${displayedFeatured.slug === 'magnaverum' ? styles.magnaverumPreview : ''} ${serviceNavigationImages[displayedFeatured.slug] || resourceNavigationImages[displayedFeatured.slug] ? styles.servicePreview : ''}`}
          >
            {displayedFeatured.partner && displayedFeatured.slug !== 'magnaverum' ? (
              <PartnerLogo slug={displayedFeatured.slug} name={displayedFeatured.name} decorative />
            ) : (
              <Image
                src={navigationImage(displayedFeatured)}
                alt={navigationImageAlt(displayedFeatured)}
                width={960}
                height={640}
                unoptimized
              />
            )}
          </div>
          <div key={`${displayedFeatured.slug}-copy`} className={styles.previewCopy}>
            <p className={styles.kicker}>
              {mode === 'products'
                ? 'BENEFICIOS Y CONTRATACIÓN'
                : displayedFeatured.partner
                  ? 'PLATAFORMA DEL PORTAFOLIO'
                  : mode === 'resources'
                    ? displayedFeatured.slug === 'casos-de-exito'
                      ? 'EXPERIENCIA CODIFIKA'
                      : displayedFeatured.slug === 'portafolio'
                        ? 'DOCUMENTO CORPORATIVO'
                        : 'RECURSO ORIGINAL'
                    : 'CAPACIDADES CODIFIKA'}
            </p>
            <h3>{displayedFeatured.name}</h3>
            <p>{displayedFeatured.intro}</p>
            <ul>
              {displayedFeatured.features.slice(0, 2).map((feature) => (
                <li key={feature}>
                  <Check size={14} />
                  {feature}
                </li>
              ))}
            </ul>
            <Link href={displayedFeatured.href} onClick={onNavigate} className={styles.previewLink}>
              {mode === 'products'
                ? 'Ver beneficios y detalles'
                : displayedFeatured.partner
                  ? 'Conocer plataforma'
                  : mode === 'resources'
                    ? displayedFeatured.slug === 'demo'
                      ? 'Explorar demostración'
                      : displayedFeatured.slug === 'integraciones'
                        ? 'Evaluar integración'
                        : displayedFeatured.slug === 'casos-de-exito'
                          ? 'Conocer colaboraciones'
                          : displayedFeatured.slug === 'portafolio'
                            ? 'Consultar portafolio'
                            : 'Leer guía'
                    : 'Explorar servicio'}
            </Link>
          </div>
        </aside>
      </div>
      <div className={styles.footer}>
        <Link href={menu.href} onClick={onNavigate}>
          {menu.action}
        </Link>
        <span>
          ¿Aún no sabes por dónde empezar?{' '}
          <Link href="/contacto" onClick={onNavigate}>
            Hablemos de tu proyecto
          </Link>
        </span>
      </div>
    </section>
  );
}
