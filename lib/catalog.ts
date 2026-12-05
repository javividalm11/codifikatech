import { offerings, type Offering } from './content';

export const solutionCategories = [
  {
    slug: 'desarrollo',
    name: 'Desarrollo',
    headline: 'Software que parte de tu operación.',
    description:
      'Aplicaciones, sistemas ERP, web y comercio electrónico para procesos que necesitan una solución propia.',
    question: '¿Qué parte de tu operación necesita una herramienta diferente?',
    criteria: [
      'Procesos y usuarios que intervienen',
      'Sistemas y datos existentes',
      'Entregables y criterios de aceptación',
    ],
  },
  {
    slug: 'infraestructura',
    name: 'Infraestructura',
    headline: 'Continuidad para lo que ya construiste.',
    description:
      'Nube, despliegue, actualización y soporte para acompañar el ciclo de vida de tus aplicaciones.',
    question: '¿Qué necesita tu aplicación para seguir evolucionando?',
    criteria: [
      'Estado y dependencias del sistema',
      'Entorno de despliegue y accesos',
      'Prioridad de incidencias y mantenimiento',
    ],
  },
  {
    slug: 'automatizacion',
    name: 'Automatización',
    headline: 'Conecta los pasos entre tus herramientas.',
    description:
      'Integraciones de APIs y automatización de flujos definidos alrededor de tus procesos.',
    question: '¿Dónde se vuelve a capturar la misma información?',
    criteria: [
      'APIs y permisos disponibles',
      'Origen y destino de los datos',
      'Excepciones, validaciones y responsables',
    ],
  },
  {
    slug: 'identidad-y-antifraude',
    name: 'Identidad y antifraude',
    headline: 'Más contexto para evaluar la identidad.',
    description:
      'Biometría facial, validación documental y análisis de voz con plataformas especializadas del portafolio.',
    question: '¿Qué evidencia necesita tu proceso de verificación?',
    criteria: [
      'Datos y documentos necesarios',
      'Consentimiento, conservación y uso permitido',
      'Prueba técnica y condiciones del fabricante',
    ],
  },
  {
    slug: 'seguridad-fisica',
    name: 'Seguridad física',
    headline: 'Una visión conectada de tus espacios.',
    description:
      'Explora las capacidades de seguridad física de Verkada y las condiciones que requiere una implementación.',
    question: '¿Qué espacios y dispositivos necesitas administrar?',
    criteria: [
      'Sitios y condiciones de instalación',
      'Dispositivos y licencias requeridas',
      'Disponibilidad y soporte por país',
    ],
  },
  {
    slug: 'crm-y-ventas',
    name: 'CRM y ventas',
    headline: 'Dale continuidad a cada oportunidad.',
    description:
      'CRM, tareas y colaboración con Bitrix24 para organizar el proceso comercial y el trabajo del equipo.',
    question: '¿Qué ocurre entre el primer contacto y el seguimiento?',
    criteria: [
      'Etapas, responsables y permisos',
      'Datos que se necesitan migrar',
      'Edición, plan e integraciones disponibles',
    ],
  },
  {
    slug: 'recursos-humanos',
    name: 'Recursos humanos',
    headline: 'Talento y gestión para tu equipo.',
    description:
      'Staffing y búsqueda dirigida de talento, junto con herramientas de gestión de personas como Sesame.',
    question: '¿Qué necesita tu equipo para avanzar?',
    criteria: [
      'Necesidades del equipo y perfiles requeridos',
      'Alcance del servicio o módulos de la plataforma',
      'Modalidad, implementación y condiciones de la propuesta',
    ],
  },
  {
    slug: 'inteligencia-artificial',
    name: 'Inteligencia artificial',
    headline: 'Inteligencia con un propósito definido.',
    description:
      'Asistencia, conocimiento y atención interna con Harmony y Claude. La evaluación comienza por el uso y los datos.',
    question: '¿Qué tarea puede recibir apoyo de IA con revisión humana?',
    criteria: [
      'Información permitida y controles de acceso',
      'Calidad esperada y revisión humana',
      'Plan, consumo y restricciones del proveedor',
    ],
  },
  {
    slug: 'soluciones-especializadas',
    name: 'Soluciones especializadas',
    headline: 'Tecnología para contextos específicos.',
    description: 'CRM para seguros con Renova y plataformas educativas y de IA con Magnaverum.',
    question: '¿Qué necesita resolver tu sector?',
    criteria: [
      'Proceso y usuarios destinatarios',
      'Contenido, datos y sistemas existentes',
      'Licenciamiento y alcance de implementación',
    ],
  },
] as const;

export const categoryPath = (name: string) =>
  `/soluciones/${solutionCategories.find((category) => category.name === name)?.slug || ''}`;
export const normalizeSearch = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();
export type CatalogFilters = { query: string; category: string; partner: string };
export function filterOfferings(base: Offering[], filters: CatalogFilters) {
  const query = normalizeSearch(filters.query);
  return base.filter(
    (item) =>
      (!filters.category || filters.category === 'Todas' || item.category === filters.category) &&
      (!filters.partner ||
        filters.partner === 'Todos' ||
        (filters.partner === 'codifika' ? !item.partner : item.slug === filters.partner)) &&
      normalizeSearch(
        `${item.name} ${item.category} ${item.intro} ${item.features.join(' ')}`,
      ).includes(query),
  );
}
export const catalogPartners = offerings.filter((item) => item.partner);
