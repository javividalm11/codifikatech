import { partners } from './content';
import { magnaverumMedia } from './magnaverum-media';

export type ProductCategory = { slug: string; name: string; description: string; headline: string };
export type Product = {
  slug: string;
  category: string;
  name: string;
  headline: string;
  intro: string;
  brand?: string;
  benefits: [string, string][];
  licenses: [string, string][];
  audience: string;
  consideration: string;
  source?: string;
  evaluation?: boolean;
};
export const productCategories: ProductCategory[] = [
  {
    slug: 'crm',
    name: 'CRM',
    description: 'Relaciones comerciales, ventas y seguimiento.',
    headline: 'Cada relación, con un siguiente paso.',
  },
  {
    slug: 'biometria',
    name: 'Biometría',
    description: 'Verificación facial y tecnologías de voz.',
    headline: 'Más confianza en cada interacción.',
  },
  {
    slug: 'scraping',
    name: 'Scraping y datos',
    description: 'APIs gubernamentales e identidad con datos.',
    headline: 'Datos que dan contexto a tus decisiones.',
  },
  {
    slug: 'plataformas-educativas',
    name: 'Plataformas educativas',
    description: 'Aprendizaje y contenidos con Magnaverum.',
    headline: 'Conocimiento que encuentra nuevas formas.',
  },
  {
    slug: 'mundo-fisico',
    name: 'Mundo físico',
    description: 'Cámaras, detección, análisis de eventos y drones.',
    headline: 'Una visión más clara de tus espacios.',
  },
  {
    slug: 'energia',
    name: 'Energía',
    description: 'Paneles, instalaciones e infraestructura.',
    headline: 'La energía también forma parte de tu operación.',
  },
  {
    slug: 'recursos-humanos',
    name: 'Recursos humanos',
    description: 'Personas, tiempo y talento con Sesame.',
    headline: 'Más tiempo para las personas.',
  },
];
const cameraLicense: [string, string][] = [
  [
    'Hardware',
    'Selección de cámara, lente y almacenamiento según el espacio que necesitas cubrir.',
  ],
  [
    'Licencia de nube',
    'Licencia por dispositivo para operar en Verkada Command. La vigencia se define en la propuesta.',
  ],
  [
    'Implementación',
    'Instalación, red y configuración se definen por sitio y se cotizan por separado.',
  ],
];
const cameraSource =
  'https://help.verkada.com/verkada-cameras/analytics/people-and-vehicle-motion-search';
export const products: Product[] = [
  {
    slug: 'renova',
    category: 'crm',
    name: 'Renova',
    brand: 'renova',
    headline: 'Tu cartera de seguros. Con seguimiento.',
    intro:
      'CRM y gestión de pólizas para conectar prospectos, asegurados, cobranza y renovaciones.',
    benefits: [
      ['Seguimiento comercial', 'Reúne oportunidades y tareas en un proceso compartido.'],
      [
        'Continuidad de la cartera',
        'Da seguimiento a los vencimientos y la atención de asegurados.',
      ],
      ['Conversaciones en contexto', 'Relaciona la comunicación con el historial de cada cliente.'],
    ],
    licenses: [
      [
        'Sales Hub',
        'Suscripción por usuario para organizar el embudo comercial, tareas y conversaciones.',
      ],
      [
        'Service Hub',
        'Contratación según el número de asegurados para gestionar pólizas, cobros y renovaciones.',
      ],
    ],
    audience: 'Agentes de seguros, corredurías y redes de agencias.',
    consideration:
      'La propuesta especificará los módulos, usuarios, asegurados e implementación necesarios para tu cartera.',
    source: 'https://renova.world/',
  },
  {
    slug: 'bitrix24',
    category: 'crm',
    name: 'Bitrix24',
    brand: 'bitrix24',
    headline: 'Ventas y colaboración. En un mismo lugar.',
    intro:
      'Una plataforma de CRM, tareas y comunicación para dar continuidad al trabajo comercial.',
    benefits: [
      ['Información compartida', 'Consulta contactos y oportunidades en un espacio de trabajo.'],
      ['Trabajo coordinado', 'Relaciona actividades comerciales con tareas y proyectos.'],
      ['Procesos que evolucionan', 'Evalúa automatizaciones y funciones según la edición elegida.'],
    ],
    licenses: [
      [
        'Free',
        'Punto de entrada para explorar las herramientas básicas, sujeto a los límites vigentes.',
      ],
      ['Basic', 'Edición para equipos pequeños que necesitan organizar su trabajo y clientes.'],
      ['Standard', 'Una opción para ampliar la colaboración y las herramientas del equipo.'],
      ['Professional', 'Edición orientada a procesos y automatización más avanzados.'],
      ['Enterprise', 'Para organizaciones de mayor escala y necesidades de administración.'],
      [
        'On-premise',
        'Edición instalable en infraestructura propia; licencia y operación se revisan por separado.',
      ],
    ],
    audience: 'Empresas que quieren conectar ventas, comunicación y trabajo diario.',
    consideration:
      'Usuarios, almacenamiento, automatizaciones e IA dependen de la edición. Licencia e implementación se presentan por separado.',
    source: 'https://www.bitrix24.mx/prices/',
  },
  {
    slug: 'facetec',
    category: 'biometria',
    name: 'FaceTec',
    brand: 'facetec',
    headline: 'Verifica a la persona detrás de la pantalla.',
    intro:
      'Verificación facial 3D y prueba de vida para procesos de registro y autenticación remota.',
    benefits: [
      [
        'Registro a distancia (onboarding)',
        'Incorpora verificación facial al recorrido digital del usuario.',
      ],
      [
        'Comprobación de presencia - autenticación',
        'La prueba de vida aporta una señal adicional frente a intentos de suplantación.',
      ],
      [
        'Integración en tu aplicación',
        'SDK para experiencias web y móviles, con procesamiento en servidores del cliente.',
      ],
    ],
    licenses: [
      [
        'Por verificación o usuario',
        'Facturación de uso de 3D Liveness; mínimos y condiciones se acuerdan con el proveedor.',
      ],
      [
        'Pruebas de concepto',
        'Aplicaciones de demostración y recursos de desarrollo para evaluar la integración antes del despliegue.',
      ],
    ],
    audience: 'Organizaciones con registro remoto, autenticación o verificación de identidad.',
    consideration:
      'Se requiere definir infraestructura, volumen y tratamiento de datos biométricos. La contratación productiva es distinta de una prueba de concepto.',
    source: 'https://www.facetec.com/pricing',
  },
  {
    slug: 'phonexia',
    category: 'biometria',
    name: 'Phonexia',
    brand: 'phonexia',
    headline: 'La voz también aporta información.',
    intro: 'Tecnologías modulares de voz y audio para integrar análisis en entornos empresariales.',
    benefits: [
      ['Audio con contexto', 'Evalúa transcripción y búsqueda para consultar grabaciones.'],
      ['Identificación de hablante', 'Incorpora comparación de voz en casos de uso autorizados.'],
      ['Despliegue controlado', 'Opciones de instalación en servidores propios o nube privada.'],
    ],
    licenses: [
      [
        'Tecnologías modulares',
        'Se seleccionan las tecnologías de voz necesarias para el proyecto.',
      ],
      [
        'Capacidad y despliegue',
        'La licencia contempla capacidad contratada y condiciones del entorno de instalación.',
      ],
    ],
    audience: 'Centros de contacto y equipos que necesitan analizar audio con acceso autorizado.',
    consideration:
      'Idiomas, capacidad, retención y tecnologías incluidas se revisan con el fabricante para cada implementación.',
    source: 'https://docs.phonexia.com/products/speech-platform-3/',
  },
  {
    slug: 'apis-gubernamentales',
    category: 'scraping',
    name: 'APIs gubernamentales',
    brand: 'nubarium',
    headline: 'Conecta validaciones con tus procesos.',
    intro:
      'Servicios de Nubarium para consultar y validar datos mediante APIs, según las fuentes y servicios disponibles.',
    benefits: [
      ['Menos captura manual', 'Lleva respuestas estructuradas a tus aplicaciones.'],
      [
        'Validaciones en contexto',
        'Evalúa consultas de CURP, RFC y otros datos según el servicio.',
      ],
      [
        'Procesos conectados',
        'Relaciona las validaciones con tu flujo de alta o revisión de información.',
      ],
    ],
    licenses: [
      ['Paquetes de consultas', 'Contratación por servicios y volumen de consultas.'],
      [
        'Integración API',
        'Configuración y desarrollo de la conexión se especifican por separado del consumo.',
      ],
    ],
    audience: 'Empresas con validación documental, alta de clientes o revisión de información.',
    consideration:
      'Son servicios de un proveedor tecnológico, no una representación gubernamental. El acceso depende de la fuente, finalidad permitida y disponibilidad del servicio.',
    source: 'https://www.nubarium.com/productos/',
  },
  {
    slug: 'identidad-con-datos',
    category: 'scraping',
    name: 'Identidad con datos',
    brand: 'nubarium',
    headline: 'Una identidad, con más contexto.',
    intro:
      'Combina validación de datos y documentos con servicios de identidad del portafolio Nubarium.',
    benefits: [
      [
        'Información consistente',
        'Contrasta los datos de registro con las validaciones contratadas.',
      ],
      [
        'Captura documental',
        'Evalúa OCR y captura de identificaciones dentro del recorrido de alta.',
      ],
      [
        'Señales complementarias',
        'Considera servicios API+ de riesgo de correo o teléfono según el caso de uso.',
      ],
    ],
    licenses: [
      ['Nubarium API', 'Paquetes de consultas para los servicios de validación seleccionados.'],
      ['SDK', 'Componentes para incorporar captura y verificación en la aplicación.'],
      [
        'API+',
        'Servicios adicionales de validación y señales de riesgo; alcance sujeto a contratación.',
      ],
    ],
    audience: 'Equipos con onboarding y revisión de identidad de clientes.',
    consideration:
      'El alcance de cada consulta, consentimiento y tratamiento de datos deben definirse antes de integrar.',
    source: 'https://www.nubarium.com/productos/',
  },
  {
    slug: 'magnaverum',
    category: 'plataformas-educativas',
    name: 'Magnaverum',
    brand: 'magnaverum',
    headline: 'Abre nuevas formas de aprender.',
    intro:
      'Plataformas y contenidos educativos para acompañar el aprendizaje institucional y la capacitación.',
    benefits: [
      ['Contenidos organizados', 'Acerca recursos de consulta y aprendizaje a una comunidad.'],
      [
        'Experiencias de formación',
        'Evalúa una combinación de plataforma, contenidos y acompañamiento.',
      ],
      ['Alcance institucional', 'Define el proyecto alrededor de tus estudiantes o participantes.'],
    ],
    licenses: [
      [
        'Plataformas y contenidos',
        'Contratación por institución, con plataforma y colección definidas en la propuesta.',
      ],
      ['Capacitación y soporte', 'Acompañamiento técnico y de adopción según el alcance acordado.'],
    ],
    audience: 'Instituciones educativas y organizaciones con programas de formación.',
    consideration:
      'Magnaplus, Magnapedia y los demás recursos se seleccionan según el proyecto; confirmar cobertura, usuarios y condiciones vigentes.',
    source: 'https://magnaverum.com/',
  },
  {
    slug: 'camaras-verkada',
    category: 'mundo-fisico',
    name: 'Cámaras Verkada',
    brand: 'verkada',
    headline: 'Tus espacios, desde una visión compartida.',
    intro:
      'Videoseguridad administrada desde Verkada Command para consultar y gestionar cámaras en distintos sitios.',
    benefits: [
      ['Gestión centralizada', 'Consulta tus dispositivos desde una plataforma de administración.'],
      ['Revisión de eventos', 'Accede a herramientas de búsqueda y video según la cámara.'],
      ['Crecimiento por sitio', 'Define cobertura y dispositivos para cada instalación.'],
    ],
    licenses: cameraLicense,
    audience: 'Empresas, edificios y organizaciones con una o varias ubicaciones.',
    consideration:
      'Modelo, retención y conectividad determinan el alcance. Hardware, licencia e instalación se definen expresamente.',
    source: 'https://www.verkada.com/pricing/',
  },
  {
    slug: 'deteccion-de-objetos',
    category: 'mundo-fisico',
    name: 'Detección de objetos',
    brand: 'verkada',
    headline: 'Encuentra el evento que necesitas revisar.',
    intro:
      'Analítica de personas y vehículos en cámaras compatibles de Verkada para buscar eventos dentro del video.',
    benefits: [
      ['Búsqueda contextual', 'Localiza eventos relacionados con personas y vehículos.'],
      ['Cruces de línea', 'Revisa movimientos a través de zonas delimitadas en la imagen.'],
      ['Revisión enfocada', 'Filtra el video para concentrarte en los eventos relevantes.'],
    ],
    licenses: cameraLicense,
    audience: 'Equipos de seguridad que revisan accesos, estacionamientos y espacios operativos.',
    consideration:
      'No implica detección universal de cualquier objeto. Las funciones disponibles y su alcance dependen del modelo y la configuración.',
    source: cameraSource,
  },
  {
    slug: 'comportamiento-humano',
    category: 'mundo-fisico',
    name: 'Comportamiento humano',
    brand: 'verkada',
    headline: 'Comprende el movimiento de tus espacios.',
    intro:
      'Analítica de eventos observables, como permanencia y cruces de línea, en cámaras compatibles.',
    benefits: [
      [
        'Permanencia en zonas',
        'Revisa cuánto tiempo permanecen personas o vehículos en el campo de visión.',
      ],
      ['Flujo de personas', 'Consulta eventos y presencia para entender el uso del espacio.'],
      ['Revisión humana', 'Utiliza el video como contexto para valorar una situación.'],
    ],
    licenses: cameraLicense,
    audience: 'Organizaciones que necesitan revisar eventos en zonas de acceso o circulación.',
    consideration:
      'La analítica describe eventos visibles; no determina emociones ni intenciones. Disponibilidad según cámara y configuración.',
    source: cameraSource,
  },
  {
    slug: 'drones',
    category: 'mundo-fisico',
    name: 'Drones',
    evaluation: true,
    headline: 'Otra perspectiva para cada proyecto.',
    intro:
      'Opciones para proyectos institucionales, actividades recreativas y aprendizaje de vuelo, con plataforma y alcance definidos para cada solicitud.',
    benefits: [
      [
        'Proyectos institucionales',
        'Define la necesidad y el alcance antes de seleccionar una plataforma.',
      ],
      [
        'Uso recreativo y aprendizaje',
        'Elige un equipo acorde con la experiencia y la actividad prevista.',
      ],
      [
        'Evaluación por proyecto',
        'Separa equipamiento, accesorios y acompañamiento en la propuesta.',
      ],
    ],
    licenses: [
      [
        'Equipo y accesorios',
        'Modelo, fabricante y accesorios se identifican en la propuesta de cada proyecto.',
      ],
      [
        'Software y acompañamiento',
        'Licencias, garantía y soporte dependen del fabricante y del alcance acordado.',
      ],
    ],
    audience: 'Instituciones, personas y organizaciones con un proyecto definido de uso de drones.',
    consideration:
      'Fabricante, modelos, disponibilidad y condiciones de uso se confirman para el proyecto. No se atribuyen prestaciones ni licencias a un equipo sin definir.',
  },
  {
    slug: 'paneles',
    category: 'energia',
    name: 'Paneles solares',
    evaluation: true,
    headline: 'Empieza por el potencial de tu espacio.',
    intro:
      'Evaluación de equipamiento fotovoltaico para un proyecto definido alrededor del consumo y las condiciones del sitio.',
    benefits: [
      [
        'Diseño según consumo',
        'Relaciona la selección de equipos con el perfil de uso energético.',
      ],
      [
        'Aprovechamiento del sitio',
        'Considera superficie, orientación y condiciones del inmueble.',
      ],
      ['Visión de conjunto', 'Evalúa paneles, inversores y mantenimiento como un sistema.'],
    ],
    licenses: [
      ['Equipamiento', 'Paneles y componentes se seleccionan en la propuesta técnica.'],
      ['Garantías y software', 'Cobertura y monitoreo dependen del fabricante y el contrato.'],
    ],
    audience: 'Empresas con interés en evaluar un proyecto fotovoltaico.',
    consideration:
      'No se prometen ahorros ni generación sin un estudio. Marcas, potencia y condiciones comerciales se confirman en la propuesta.',
  },
  {
    slug: 'instalaciones',
    category: 'energia',
    name: 'Instalaciones solares',
    evaluation: true,
    headline: 'Del diseño al sitio. Con un alcance definido.',
    intro: 'Evaluación del montaje, la conexión y la puesta en marcha de un proyecto energético.',
    benefits: [
      ['Alcance por inmueble', 'Identifica condiciones físicas y de conexión antes del montaje.'],
      ['Etapas coordinadas', 'Ordena ingeniería, suministro, instalación y revisión.'],
      ['Continuidad prevista', 'Incluye necesidades de mantenimiento dentro de la evaluación.'],
    ],
    licenses: [
      ['Proyecto de instalación', 'Servicios, materiales y entregables se definen por sitio.'],
      [
        'Operación y mantenimiento',
        'La cobertura posterior se acuerda expresamente en el contrato.',
      ],
    ],
    audience: 'Organizaciones que necesitan definir cómo implementar su proyecto energético.',
    consideration:
      'No es una suscripción de software. El proveedor instalador, las condiciones técnicas y las garantías se confirman antes de contratar.',
  },
  {
    slug: 'infraestructura',
    category: 'energia',
    name: 'Infraestructura · ElanEnergy',
    evaluation: true,
    headline: 'Una base para tu proyecto energético.',
    intro:
      'Evaluación de infraestructura energética y su relación con las necesidades operativas del sitio.',
    benefits: [
      [
        'Contexto operativo',
        'Relaciona el proyecto con la infraestructura y el consumo existentes.',
      ],
      ['Proyecto por etapas', 'Organiza las necesidades técnicas y de implementación.'],
      [
        'Responsabilidades definidas',
        'Delimita equipamiento, instalación y operación en la propuesta.',
      ],
    ],
    licenses: [
      ['Infraestructura', 'Alcance técnico, proveedor y equipos sujetos a confirmación.'],
      ['Operación', 'Servicios posteriores y condiciones de contratación se definen por proyecto.'],
    ],
    audience: 'Empresas que necesitan evaluar infraestructura para un proyecto energético.',
    consideration:
      'Proveedor, equipos, garantías y condiciones comerciales se confirman al definir la propuesta del proyecto.',
  },
  {
    slug: 'sesame',
    category: 'recursos-humanos',
    name: 'Sesame',
    brand: 'sesame',
    headline: 'Gestiona el tiempo. Acompaña al talento.',
    intro:
      'Recursos humanos en la nube para organizar jornadas, ausencias y procesos de las personas.',
    benefits: [
      ['Tiempo organizado', 'Reúne asistencia, vacaciones y turnos en un mismo entorno.'],
      ['Menos pasos dispersos', 'Centraliza solicitudes y procesos de recursos humanos.'],
      ['Desarrollo de personas', 'Evalúa módulos de talento, cultura y desempeño según el plan.'],
    ],
    licenses: [
      ['Essential', 'Gestión del tiempo, vacaciones, ausencias y turnos.'],
      ['Connect', 'Añade herramientas de reclutamiento, tareas y comunicación interna.'],
      ['Growth', 'Amplía la gestión del ciclo del empleado, cultura y desempeño.'],
      [
        'Scale',
        'Plan con más administración y opciones de integración, incluida API y SSO según condiciones vigentes.',
      ],
      ['A medida', 'Configuración de módulos y alcance con un especialista.'],
    ],
    audience: 'Equipos de recursos humanos y empresas con personal por turnos.',
    consideration:
      'Suscripción según empleados activos. Mínimos, módulos, condiciones de API y configuración se confirman al cotizar.',
    source: 'https://www.sesamehr.mx/precios/',
  },
];
export const productCategoryHref = (category: Pick<ProductCategory, 'slug'>) =>
  `/productos#${category.slug}`;
export const productPath = (product: Pick<Product, 'category' | 'slug'>) =>
  `/productos/${product.category}/${product.slug}`;
export const productImage = (product: Pick<Product, 'category' | 'slug'>) =>
  product.slug === 'magnaverum'
    ? magnaverumMedia.universe.src
    : product.slug === 'drones'
      ? '/images/products/drones-combate.webp'
      : `/images/products/${product.category === 'drones' ? `drones-${product.slug}` : product.slug === 'paneles' ? 'paneles-solares' : product.slug === 'instalaciones' ? 'instalaciones-solares' : product.slug === 'infraestructura' ? 'infraestructura-energetica' : product.slug}.webp`;
export const productThumbnail = (product: Pick<Product, 'category' | 'slug'>) =>
  product.slug === 'magnaverum'
    ? magnaverumMedia.thumbnail
    : productImage(product).replace('.webp', '-thumb.webp');
export const productBrand = (product: Product) =>
  partners.find((partner) => partner.slug === product.brand);

export const legacyProductRedirects = [
  { segments: ['drones'], href: '/productos#mundo-fisico' },
  { segments: ['drones', 'combate'], href: '/productos/mundo-fisico/drones#combate' },
  { segments: ['drones', 'diversion'], href: '/productos/mundo-fisico/drones#diversion' },
] as const;
export function findProductRedirect(segments: readonly string[]) {
  return legacyProductRedirects.find(
    (route) =>
      route.segments.length === segments.length &&
      route.segments.every((segment, index) => segment === segments[index]),
  )?.href;
}
export function findProductPage(segments: string[]) {
  const category = productCategories.find((item) => item.slug === segments[0]);
  if (!category || segments.length < 1 || segments.length > 2) return null;
  const product =
    segments.length === 2
      ? products.find((item) => item.category === category.slug && item.slug === segments[1])
      : undefined;
  return segments.length === 2 && !product ? null : { category, product };
}
