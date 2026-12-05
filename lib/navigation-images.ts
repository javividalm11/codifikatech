/** Local menu visuals. Sources: docs/NAVIGATION_IMAGES.md, RESOURCE_MENU_IMAGES.md and TALENT_SERVICES.md. */
type NavigationIllustration = { src: string; thumbnail: string; alt: string };

const directory = '/images/navigation/services';
const illustration = (slug: string, alt: string): NavigationIllustration => ({
  src: `${directory}/${slug}.webp`,
  thumbnail: `${directory}/${slug}-thumb.webp`,
  alt,
});

const resourceIllustration = (slug: string, alt: string): NavigationIllustration => ({
  src: `/images/navigation/resources/${slug}.webp`,
  thumbnail: `/images/navigation/resources/${slug}-thumb.webp`,
  alt,
});

export const resourceNavigationImages: Record<string, NavigationIllustration> = {
  'casos-de-exito': {
    src: '/images/case-studies/collaborations.webp',
    thumbnail: '/images/case-studies/collaborations.webp',
    alt: 'Logos de JDM International, Grupo AVG y Teconnect Communications.',
  },
  portafolio: {
    src: '/images/case-studies/portfolio-cover.webp',
    thumbnail: '/images/case-studies/portfolio-cover.webp',
    alt: 'Portada original de la presentación corporativa de Codifika.',
  },
  'preparar-proyecto': resourceIllustration(
    'preparar-proyecto',
    'Bocetos de interfaces para definir y preparar un proyecto de software.',
  ),
  'evaluar-integracion': resourceIllustration(
    'evaluar-integracion',
    'Planificación de procesos y dependencias en una pizarra antes de integrar plataformas.',
  ),
  'elegir-plataforma': resourceIllustration(
    'elegir-plataforma',
    'Pantallas con indicadores para comparar necesidades y evaluar una plataforma.',
  ),
  demo: {
    ...resourceIllustration(
      'demo',
      'Captura de la demostración local: recepción y seguimiento de una solicitud ficticia.',
    ),
    thumbnail: '/images/navigation/resources/demo-thumb.svg',
  },
};

export const serviceNavigationImages: Record<string, NavigationIllustration> = {
  'software-a-medida': illustration(
    'software-a-medida',
    'Ilustración conceptual: portátil con editor de código y una aplicación a medida.',
  ),
  'sistemas-erp': illustration(
    'sistemas-erp',
    'Ilustración conceptual de gestión empresarial e inventario en un sistema ERP.',
  ),
  'paginas-web': illustration(
    'paginas-web',
    'Ilustración conceptual de una página web adaptada a portátil y tableta.',
  ),
  'e-commerce': illustration(
    'e-commerce',
    'Ilustración conceptual de una tienda en línea con productos y paquetes.',
  ),
  'apps-moviles': illustration(
    'apps-moviles',
    'Ilustración conceptual de dos teléfonos con interfaces de aplicaciones móviles.',
  ),
  integraciones: illustration(
    'integraciones',
    'Ilustración conceptual de dos sistemas conectados mediante una red.',
  ),
  nube: illustration('nube', 'Ilustración conceptual de servidores en un centro de datos.'),
  soporte: illustration(
    'soporte',
    'Ilustración conceptual de un equipo de soporte con auriculares y panel de diagnóstico.',
  ),
  staffing: {
    src: '/images/services/staffing.webp',
    thumbnail: `${directory}/staffing-thumb.webp`,
    alt: 'Ilustración conceptual de perfiles sobre módulos conectados que representan un equipo.',
  },
  hunting: {
    src: '/images/services/hunting.webp',
    thumbnail: `${directory}/hunting-thumb.webp`,
    alt: 'Ilustración conceptual de una lupa sobre tarjetas de perfiles para una búsqueda de talento.',
  },
};
