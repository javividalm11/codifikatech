import { offerings, partners, services, offeringPath, type Offering } from './content';
import { resources } from './resources';
import { resourceNavigationImages, serviceNavigationImages } from './navigation-images';
import { magnaverumMedia } from './magnaverum-media';
import {
  productCategories,
  products,
  productPath,
  productCategoryHref,
  productImage,
  productThumbnail,
  productBrand,
} from './products';
export type MenuMode = 'services' | 'products' | 'solutions' | 'partners' | 'resources';
type NavigationItem = Pick<
  Offering,
  'slug' | 'name' | 'category' | 'intro' | 'features' | 'partner'
> & { href: string; logo?: { slug: string; name: string } };
export type NavigationGroup = {
  id: string;
  name: string;
  description: string;
  href?: string;
  items: NavigationItem[];
};
const linked = (items: Offering[]): NavigationItem[] =>
  items.map((item) => ({ ...item, href: offeringPath(item) }));
const select = (slugs: string[]) => linked(offerings.filter((item) => slugs.includes(item.slug)));
export const corporateNavigation: Record<
  MenuMode,
  { label: string; title: string; href: string; action: string; groups: NavigationGroup[] }
> = {
  products: {
    label: 'Productos',
    title: 'Productos que responden a tu operación.',
    href: '/productos',
    action: 'Ver todos los productos',
    groups: productCategories.map((category) => ({
      id: `product-${category.slug}`,
      name: category.name,
      description: category.description,
      href: productCategoryHref(category),
      items: products
        .filter((product) => product.category === category.slug)
        .map((product) => {
          const brand = productBrand(product);
          return {
            slug: product.slug,
            name: product.name,
            category: category.name,
            intro: product.intro,
            features: product.benefits.map(([title]) => title),
            href: productPath(product),
            ...(brand ? { logo: { slug: brand.slug, name: brand.name } } : {}),
          };
        }),
    })),
  },
  services: {
    label: 'Servicios',
    title: 'Ingeniería para tu operación.',
    href: '/servicios',
    action: 'Ver todos los servicios',
    groups: [
      {
        id: 'desarrollo',
        name: 'Desarrollo a medida',
        description: 'Software, experiencias web y aplicaciones.',
        items: linked(services.filter((x) => x.category === 'Desarrollo')),
      },
      {
        id: 'automatizacion',
        name: 'Integración y automatización',
        description: 'Conecta herramientas, datos y procesos.',
        items: select(['integraciones']),
      },
      {
        id: 'infraestructura',
        name: 'Nube y continuidad',
        description: 'Una base tecnológica que puede evolucionar.',
        items: select(['nube', 'soporte']),
      },
      {
        id: 'recursos-humanos',
        name: 'Recursos humanos',
        description: 'Staffing y búsqueda dirigida de talento.',
        items: linked(services.filter((item) => item.category === 'Recursos humanos')),
      },
    ],
  },
  solutions: {
    label: 'Soluciones',
    title: 'Cada reto, su tecnología.',
    href: '/soluciones',
    action: 'Explorar el catálogo completo',
    groups: [...new Set(partners.map((x) => x.category))].map((name, i) => ({
      id: `solucion-${i}`,
      name,
      description: (
        {
          'Identidad y antifraude': 'Verificación de identidad y análisis de voz.',
          'Seguridad física': 'Protección y gestión de espacios.',
          'CRM y ventas': 'Relaciones comerciales y colaboración.',
          'Recursos humanos': 'Personas, asistencia y desarrollo.',
          'Inteligencia artificial': 'Conocimiento y atención interna.',
          'Soluciones especializadas': 'Seguros, educación y atención institucional.',
        } as Record<string, string>
      )[name],
      items: linked(partners.filter((x) => x.category === name)),
    })),
  },
  partners: {
    label: 'Partners',
    title: 'Un ecosistema de posibilidades.',
    href: '/partners',
    action: 'Ver el directorio de partners',
    groups: [
      {
        id: 'todos',
        name: 'Todos los partners',
        description: 'El portafolio completo, en un solo lugar.',
        items: linked(partners),
      },
      {
        id: 'negocio',
        name: 'Negocio y personas',
        description: 'CRM, recursos humanos y seguros.',
        items: select(['bitrix24', 'sesame', 'renova']),
      },
      {
        id: 'confianza',
        name: 'Identidad y seguridad',
        description: 'Biometría, validación y seguridad física.',
        items: select(['facetec', 'nubarium', 'phonexia', 'verkada']),
      },
      {
        id: 'inteligencia',
        name: 'IA y conocimiento',
        description: 'Asistencia, aprendizaje y automatización.',
        items: select(['harmony', 'claude', 'magnaverum']),
      },
    ],
  },
  resources: {
    label: 'Recursos',
    title: 'El siguiente paso, con criterio.',
    href: '/recursos',
    action: 'Explorar todos los recursos',
    groups: [
      {
        id: 'guias',
        name: 'Guías prácticas',
        description: 'Prepara tu proyecto y evalúa alternativas.',
        items: resources.map((item) => ({ ...item, href: `/recursos/${item.slug}` })),
      },
      {
        id: 'explorar',
        name: 'Explora un proceso',
        description: 'Aprende con un recorrido conceptual.',
        items: [
          {
            slug: 'demo',
            name: 'Demostración interactiva',
            category: 'Ejemplo ficticio',
            intro:
              'Recorre la recepción, atención y seguimiento de una solicitud con datos ficticios y controles accesibles.',
            features: ['Avance paso a paso', 'Vista estática disponible'],
            href: '/demo',
          },
          {
            slug: 'integraciones',
            name: 'Evaluar una integración',
            category: 'Integraciones',
            intro:
              'Conoce qué revisar antes de conectar tus herramientas: acceso técnico, datos y excepciones.',
            features: ['Evaluación de APIs', 'Alcance sujeto a revisión técnica'],
            href: '/integraciones',
          },
        ],
      },
      {
        id: 'experiencia',
        name: 'Casos y portafolio',
        description: 'Empresas, colaboraciones y presentación corporativa.',
        items: [
          {
            slug: 'casos-de-exito',
            name: 'Casos de éxito',
            category: 'Colaboraciones',
            intro:
              'Conoce las colaboraciones de Codifika con JDM International, Grupo AVG y Teconnect Communications.',
            features: ['Empresas y colaboraciones', 'Experiencias compartidas'],
            href: '/casos-de-exito',
          },
          {
            slug: 'portafolio',
            name: 'Portafolio de Codifika',
            category: 'Presentación corporativa',
            intro:
              'Consulta nuestra presentación de servicios, metodología y formas de implementación.',
            features: ['Documento PDF de 23 páginas', 'Apertura y descarga'],
            href: '/casos-de-exito#portafolio',
          },
        ],
      },
    ],
  },
};
export function navigationImage(
  item: Pick<Offering, 'category' | 'slug'>,
  variant: 'preview' | 'thumbnail' = 'preview',
) {
  if (item.slug === 'magnaverum')
    return variant === 'thumbnail' ? magnaverumMedia.thumbnail : magnaverumMedia.universe.src;
  const product = products.find((product) => product.slug === item.slug);
  if (product) return variant === 'thumbnail' ? productThumbnail(product) : productImage(product);
  const illustration = resourceNavigationImages[item.slug] || serviceNavigationImages[item.slug];
  if (illustration) return variant === 'thumbnail' ? illustration.thumbnail : illustration.src;
  if (item.category === 'Identidad y antifraude') return '/images/digital-identity.webp';
  if (['integraciones', 'nube', 'soporte', 'software-a-medida'].includes(item.slug))
    return '/images/digital-core.webp';
  return '/images/hero.webp';
}

export function navigationImageAlt(item: Pick<Offering, 'slug' | 'name'>) {
  if (item.slug === 'magnaverum') return magnaverumMedia.universe.alt;
  if (products.some((product) => product.slug === item.slug))
    return `Escena ilustrativa generada de ${item.name}.`;
  return (
    resourceNavigationImages[item.slug]?.alt ||
    serviceNavigationImages[item.slug]?.alt ||
    `Ilustración conceptual del recurso ${item.name}.`
  );
}
