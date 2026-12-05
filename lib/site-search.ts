import { offerings, offeringPath } from './content';
import { solutionCategories, normalizeSearch } from './catalog';
import { resources } from './resources';
import { successStories, successStoryPath } from './success-stories';
import { products, productCategories, productPath, productCategoryHref } from './products';
import { companyIdentity } from './company';

type SearchDocument = {
  href: string;
  title: string;
  type: 'Servicio' | 'Partner' | 'Producto' | 'Categoría' | 'Guía' | 'Página';
  description: string;
  text?: string;
  aliases?: string;
};
export type SearchResult = Omit<SearchDocument, 'text' | 'aliases'> & {
  match: 'direct' | 'related' | 'similar';
};

// Navigation synonyms only; the linked pages remain the source of commercial capabilities.
const aliases: Record<string, string> = {
  staffing: 'recursos humanos talento refuerzo equipos personal',
  hunting: 'recursos humanos reclutamiento seleccion busqueda talento perfiles headhunting',
  'software-a-medida': 'software personalizado desarrollo a medida aplicaciones personalizadas',
  'sistemas-erp': 'erp gestion empresarial administracion procesos',
  'paginas-web': 'sitio web sitios paginas website diseno web',
  'e-commerce': 'ecommerce tienda online tiendas en linea comercio electronico',
  'apps-moviles': 'app movil aplicaciones moviles celular smartphone',
  integraciones: 'api apis conexion conectar sistemas automatizar automatizacion',
  nube: 'cloud hosting servidores infraestructura despliegue',
  soporte: 'mantenimiento actualizacion ayuda tecnica incidencias',
  bitrix24: 'crm gestion comercial oportunidades leads seguimiento ventas',
  sesame: 'rrhh rr hh recursos humanos empleados personal asistencia turnos',
  facetec: 'biometria reconocimiento facial prueba de vida identidad',
  nubarium: 'verificacion identidad documentos validacion documental',
  phonexia: 'biometria voz reconocimiento voz',
  verkada: 'camaras videovigilancia seguridad fisica acceso',
  harmony: 'ia inteligencia artificial asistentes conocimiento',
  claude: 'ia inteligencia artificial asistente',
  renova: 'crm seguros aseguradoras',
  magnaverum: 'educacion aprendizaje capacitacion ia inteligencia artificial',
};

export const siteSearchDocuments: readonly SearchDocument[] = [
  {
    href: '/productos',
    title: 'Productos y licencias',
    type: 'Página',
    description: 'Explora productos, beneficios y modalidades de contratación.',
    aliases: 'catalogo licencias licenciamiento',
  },
  ...productCategories.map((category): SearchDocument => ({
    href: productCategoryHref(category),
    title: category.name,
    type: 'Categoría',
    description: category.description,
    text: category.headline,
  })),
  ...products.map((product): SearchDocument => ({
    href: productPath(product),
    title: `${product.name}: beneficios y licencias`,
    type: 'Producto',
    description: product.intro,
    text: `${product.benefits.flat().join(' ')} ${product.licenses.flat().join(' ')}`,
    aliases:
      product.slug === 'drones'
        ? 'dron drones combate diversion recreativo institucional mundo fisico'
        : product.slug === 'scraping'
          ? 'scrapping'
          : product.category,
  })),
  {
    href: '/casos-de-exito',
    title: 'Casos de éxito y colaboraciones',
    type: 'Página',
    description: 'Conoce algunas de las empresas con las que ha colaborado Codifika.',
    aliases: 'clientes experiencia empresas colaboraciones casos exito',
  },
  ...successStories.map((story): SearchDocument => ({
    href: successStoryPath(story.slug),
    title: story.name,
    type: 'Página',
    description: story.description,
    text: story.topic,
    aliases: 'empresa colaboracion caso exito',
  })),
  {
    href: '/casos-de-exito#portafolio',
    title: 'Portafolio de Codifika',
    type: 'Página',
    description: 'Consulta y descarga nuestra presentación corporativa en PDF.',
    aliases: 'portfolio brochure pdf presentacion dossier descargar',
  },
  ...offerings.map((item): SearchDocument => ({
    href: offeringPath(item),
    title: item.name,
    type: item.partner ? 'Partner' : 'Servicio',
    description: item.intro,
    text: `${item.category} ${item.features.join(' ')} ${item.audience} ${item.use}`,
    aliases: aliases[item.slug],
  })),
  ...solutionCategories.map((category): SearchDocument => ({
    href: `/soluciones/${category.slug}`,
    title: category.name,
    type: 'Categoría',
    description: category.description,
    text: `${category.headline} ${category.question} ${category.criteria.join(' ')}`,
  })),
  ...resources.map((resource): SearchDocument => ({
    href: `/recursos/${resource.slug}`,
    title: resource.name,
    type: 'Guía',
    description: resource.intro,
    text: `${resource.category} ${resource.sections.map((section) => `${section.title} ${section.text}`).join(' ')}`,
  })),
  {
    href: '/',
    title: 'Codifika Technologies',
    type: 'Página',
    description: 'Software a medida, integraciones y soluciones tecnológicas para tu empresa.',
    aliases: 'inicio libertad digital',
  },
  {
    href: '/#presencia-internacional',
    title: 'Presencia internacional',
    type: 'Página',
    description: 'Presencia de Codifika en México, USA, Canadá, LATAM, España y más.',
    aliases: 'paises regiones estados unidos internacional mundo',
  },
  {
    href: '/nosotros',
    title: 'Nosotros',
    type: 'Página',
    description: 'Conoce a Codifika y nuestra forma de diseñar e implementar software.',
    aliases: 'empresa equipo quienes somos mexico mision vision',
    text: `${companyIdentity.about} ${companyIdentity.mission} ${companyIdentity.vision}`,
  },
  {
    href: '/servicios',
    title: 'Servicios',
    type: 'Página',
    description: 'Explora nuestros servicios de desarrollo, integración, nube y soporte.',
  },
  {
    href: '/soluciones',
    title: 'Soluciones',
    type: 'Página',
    description: 'Encuentra una solución por categoría, necesidad o partner.',
    aliases: 'catalogo portafolio productos',
  },
  {
    href: '/partners',
    title: 'Partners tecnológicos',
    type: 'Página',
    description: 'Conoce las plataformas y los partners del portafolio de Codifika.',
  },
  {
    href: '/recursos',
    title: 'Recursos y guías',
    type: 'Página',
    description: 'Prepara tu proyecto y evalúa integraciones y plataformas con nuestras guías.',
  },
  {
    href: '/integraciones',
    title: 'Evaluar una integración',
    type: 'Página',
    description: 'Revisa APIs, datos, permisos y excepciones antes de conectar tus herramientas.',
  },
  {
    href: '/demo',
    title: 'Demostración interactiva',
    type: 'Página',
    description: 'Explora paso a paso un proceso de atención con datos ficticios.',
    aliases: 'demo demostraciones ejemplo recorrido',
  },
  {
    href: '/contacto',
    title: 'Hablemos de tu proyecto',
    type: 'Página',
    description: 'Contacta con el equipo de Codifika para conversar sobre tu proyecto.',
    aliases: 'contacto cotizacion presupuesto llamada agendar asesor',
  },
  {
    href: '/iniciar-sesion',
    title: 'Marketplace · Iniciar sesión',
    type: 'Página',
    description: 'Accede al portal Marketplace de Codifika.',
    aliases: 'acceso login iniciar sesion marketplace',
  },
  {
    href: '/privacidad',
    title: 'Aviso de privacidad',
    type: 'Página',
    description: 'Consulta la información de privacidad del sitio.',
    aliases: 'datos personales politica privacidad',
  },
  {
    href: '/aviso-legal',
    title: 'Aviso legal',
    type: 'Página',
    description: 'Consulta la información legal del sitio.',
    aliases: 'terminos condiciones',
  },
  {
    href: '/cookies',
    title: 'Cookies',
    type: 'Página',
    description: 'Consulta la información sobre cookies del sitio.',
  },
];

const normalize = (value: string) =>
  normalizeSearch(value)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
const words = (value: string) => normalize(value).split(/\s+/).filter(Boolean);
const stopWords = new Set([
  'de',
  'del',
  'la',
  'las',
  'el',
  'los',
  'en',
  'un',
  'una',
  'y',
  'o',
  'para',
  'por',
  'con',
  'que',
  'como',
]);
const index = siteSearchDocuments.map((document) => ({
  document,
  title: normalize(document.title),
  titleWords: words(document.title),
  bodyWords: [...new Set(words(`${document.description} ${document.text || ''}`))],
  aliasWords: words(document.aliases || ''),
}));
const popular = [
  '/servicios/software-a-medida',
  '/servicios/integraciones',
  '/partners/bitrix24',
  '/soluciones/identidad-y-antifraude',
  '/recursos/preparar-proyecto',
  '/contacto',
];

function distance(left: string, right: string) {
  // Bounded query/word sizes and a small local index keep edit-distance work predictable.
  let previousPrevious: number[] = [];
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + Number(left[i - 1] !== right[j - 1]),
      );
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1])
        current[j] = Math.min(current[j], previousPrevious[j - 2] + 1);
    }
    previousPrevious = previous;
    previous = current;
  }
  return previous[right.length];
}
const prefix = (term: string, word: string) =>
  term.length >= 3 &&
  (word.startsWith(term) || (word.length >= 4 && (term === `${word}s` || term === `${word}es`)));

export function searchSite(query: string): SearchResult[] {
  const normalized = normalize(query.slice(0, 120));
  if (!normalized && query.trim()) return [];
  if (!normalized)
    return popular.flatMap((href) => {
      const item = index.find((entry) => entry.document.href === href);
      return item ? [{ ...resultDocument(item.document), match: 'direct' as const }] : [];
    });
  const terms = [
    ...new Set(normalized.split(' ').filter((term) => term && !stopWords.has(term))),
  ].slice(0, 8);
  if (!terms.length) return [];
  return index
    .flatMap((entry) => {
      let score =
        entry.title === normalized
          ? 100
          : normalized.length > 2 && entry.title.includes(normalized)
            ? 30
            : 0;
      let match: SearchResult['match'] = 'direct';
      for (const term of terms) {
        if (entry.titleWords.includes(term)) {
          score += 10;
          continue;
        }
        if (entry.titleWords.some((word) => prefix(term, word))) {
          score += 7;
          continue;
        }
        if (entry.bodyWords.includes(term)) {
          score += 4;
          continue;
        }
        if (entry.bodyWords.some((word) => prefix(term, word))) {
          score += 3;
          continue;
        }
        if (entry.aliasWords.some((word) => word === term || prefix(term, word))) {
          score += 3;
          if (match !== 'similar') match = 'related';
          continue;
        }
        const maximum = term.length >= 7 ? 2 : term.length >= 4 ? 1 : 0;
        if (!maximum) return [];
        const candidate = (word: string) =>
          Math.abs(word.length - term.length) <= maximum && distance(term, word) <= maximum;
        if (entry.titleWords.some(candidate)) score += 2;
        else if (entry.bodyWords.some(candidate) || entry.aliasWords.some(candidate)) score += 1;
        else return [];
        match = 'similar';
      }
      return [{ ...resultDocument(entry.document), match, score }];
    })
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'es'))
    .slice(0, 8)
    .map((result) => ({ ...resultDocument(result), match: result.match }));
}

function resultDocument(document: SearchDocument): Omit<SearchResult, 'match'> {
  return {
    href: document.href,
    title: document.title,
    type: document.type,
    description: document.description,
  };
}
