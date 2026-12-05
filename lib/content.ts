import { talentOfferings } from './talent-services';

export type Offering = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  features: string[];
  audience: string;
  use: string;
  source: string;
  partner?: boolean;
  url?: string;
  licensing?: string;
};
export const services: Offering[] = [
  {
    slug: 'software-a-medida',
    name: 'Software a la medida',
    category: 'Desarrollo',
    intro:
      'Software diseñado alrededor de tu operación. Conecta procesos, personas y datos en una herramienta que responda a tu negocio.',
    features: [
      'Análisis de procesos y necesidades',
      'Arquitectura modular y escalable',
      'Desarrollo e implementación',
      'Integración con sistemas existentes',
    ],
    audience: 'Empresas que necesitan resolver procesos que las herramientas estándar no cubren.',
    use: 'Centralizar operaciones y transformar flujos manuales en aplicaciones conectadas.',
    source: 'codifika.net',
  },
  {
    slug: 'sistemas-erp',
    name: 'Sistemas ERP',
    category: 'Desarrollo',
    intro:
      'Conecta la información de tu empresa y da continuidad a tus procesos con una solución de gestión adaptada a tu operación.',
    features: [
      'Análisis de módulos y procesos',
      'Información centralizada',
      'Integración entre áreas',
      'Evolución por etapas',
    ],
    audience: 'Organizaciones que necesitan ordenar y conectar su gestión interna.',
    use: 'Relacionar información operativa y administrativa en un sistema coherente.',
    source: 'codifika.net',
  },
  {
    slug: 'paginas-web',
    name: 'Páginas web',
    category: 'Desarrollo',
    intro:
      'Una presencia digital que explica tu valor y facilita el siguiente paso. Diseño, desarrollo y contenido al servicio de tus objetivos.',
    features: [
      'Diseño de experiencia de usuario',
      'Desarrollo responsive',
      'SEO técnico',
      'Optimización de carga',
    ],
    audience: 'Empresas que quieren presentar su oferta y generar conversaciones comerciales.',
    use: 'Sitios corporativos, catálogos y páginas de captación.',
    source: 'codifika.net',
  },
  {
    slug: 'e-commerce',
    name: 'E-commerce',
    category: 'Desarrollo',
    intro:
      'Lleva tu catálogo a una experiencia de compra digital clara, conectada con la forma en que opera tu empresa.',
    features: [
      'Catálogo digital',
      'Experiencia de compra',
      'Integraciones comerciales',
      'Diseño para dispositivos móviles',
    ],
    audience: 'Negocios que buscan habilitar o mejorar su canal de venta digital.',
    use: 'Tiendas en línea y catálogos conectados a procesos comerciales.',
    source: 'codifika.net',
  },
  {
    slug: 'apps-moviles',
    name: 'Apps móviles',
    category: 'Desarrollo',
    intro: 'Acerca tus servicios y herramientas de trabajo a las personas, desde cualquier lugar.',
    features: [
      'Diseño de interfaces móviles',
      'Desarrollo de aplicaciones',
      'Conexión mediante APIs',
      'Mantenimiento evolutivo',
    ],
    audience: 'Empresas con usuarios o equipos que requieren acceso móvil.',
    use: 'Aplicaciones para clientes y herramientas para equipos en campo.',
    source: 'codifika.net',
  },
  {
    slug: 'soporte',
    name: 'Actualización y soporte',
    category: 'Infraestructura',
    intro:
      'Dale continuidad a tu software. Moderniza componentes y atiende las necesidades de una operación que sigue evolucionando.',
    features: [
      'Revisión del sistema existente',
      'Actualización de componentes',
      'Corrección de incidencias',
      'Mantenimiento evolutivo',
    ],
    audience: 'Empresas con aplicaciones existentes que necesitan acompañamiento técnico.',
    use: 'Modernización gradual y atención de incidencias de software.',
    source: 'codifika.net',
  },
  {
    slug: 'integraciones',
    name: 'Integraciones y automatización',
    category: 'Automatización',
    intro:
      'Haz que tus herramientas trabajen juntas. Conecta sistemas y automatiza los pasos que hoy consumen tiempo de tu equipo.',
    features: [
      'Integración de APIs',
      'Conexión entre plataformas',
      'Automatización de flujos',
      'Modernización de módulos',
    ],
    audience: 'Equipos que trabajan con datos dispersos y tareas repetitivas.',
    use: 'Conectar un CRM, ERP o plataforma de recursos humanos con el software de la empresa.',
    source: 'codifika.net',
  },
  {
    slug: 'nube',
    name: 'Servicios de nube',
    category: 'Infraestructura',
    intro:
      'Una base tecnológica preparada para acompañar tu crecimiento. Infraestructura y despliegue para tus aplicaciones.',
    features: [
      'Evaluación de infraestructura',
      'Despliegue de aplicaciones',
      'Contenedores y servidores',
      'Acompañamiento técnico',
    ],
    audience: 'Organizaciones que necesitan desplegar o evolucionar sus aplicaciones.',
    use: 'Entornos de aplicaciones y modernización de infraestructura.',
    source: 'codifika.net',
  },
  ...talentOfferings,
];
export const partners: Offering[] = [
  {
    slug: 'facetec',
    name: 'FaceTec',
    category: 'Identidad y antifraude',
    intro:
      'Biometría facial 3D y prueba de vida para procesos de verificación de identidad a distancia.',
    features: [
      'Prueba de vida facial 3D',
      'Comparación facial contra identificación',
      'OCR de identificaciones y UR Codes',
      'SDK para web, iOS y Android',
      'Despliegue en servidores del cliente',
    ],
    audience: 'Banca, fintech, aseguradoras, telecomunicaciones y gobierno.',
    use: 'Onboarding remoto y evaluación de identidad, con posible integración de validaciones documentales.',
    licensing:
      'Licenciamiento por uso o usuario, sujeto a cotización y condiciones del fabricante.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.facetec.com',
  },
  {
    slug: 'nubarium',
    name: 'Nubarium',
    category: 'Identidad y antifraude',
    intro:
      'Validación de identidad y KYC mediante APIs para procesos de registro y evaluación documental en México.',
    features: [
      'Validaciones INE, CURP y RFC',
      'OCR y reconocimiento facial',
      'Consultas de CLABE, CFDI e historial IMSS',
      'API, SDK y señales de riesgo API+',
      'Listas de riesgo y PEPs',
      'Comparación facial 1:1 y 1:N',
    ],
    audience: 'Fintech, bancos, aseguradoras, financieras y aplicaciones con registro de usuarios.',
    use: 'Originación de crédito y validación de datos durante el registro de clientes.',
    licensing: 'Paquetes de consultas. Alcance y disponibilidad sujetos a cotización.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.nubarium.com',
  },
  {
    slug: 'phonexia',
    name: 'Phonexia',
    category: 'Identidad y antifraude',
    intro: 'Tecnologías modulares para analizar voz y audio en servidores propios o nube privada.',
    features: [
      'Identificación de hablante',
      'Detección de deepfakes de voz',
      'Transcripción y palabras clave',
      'Speech Platform y Voice Inspector',
      'Análisis de emociones en voz',
      'Interfaz web, REST API y gRPC',
    ],
    audience: 'Centros de contacto, equipos de análisis de audio y peritaje.',
    use: 'Análisis de audio sensible y apoyo a procesos de antifraude por voz, sujetos a revisión del uso permitido.',
    licensing: 'Licencias modulares por tecnología. Cotización según implementación.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.phonexia.com',
  },
  {
    slug: 'verkada',
    name: 'Verkada',
    category: 'Seguridad física',
    intro:
      'Seguridad física conectada y administrada desde la plataforma en la nube Verkada Command.',
    features: [
      'Videoseguridad y control de acceso',
      'Alarmas e intercomunicadores',
      'Sensores de calidad del aire',
      'Gestión de visitas y sonido',
    ],
    audience: 'Organizaciones con múltiples sitios en retail, manufactura, educación y salud.',
    use: 'Administración centralizada de seguridad física para sucursales y edificios.',
    licensing: 'Hardware y licencia de nube por dispositivo. Confirmar disponibilidad por país.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.verkada.com',
  },
  {
    slug: 'bitrix24',
    name: 'Bitrix24',
    category: 'CRM y ventas',
    intro:
      'CRM, colaboración y automatización para conectar el seguimiento comercial con el trabajo de tu equipo.',
    features: [
      'CRM y centro de contacto',
      'Tareas, proyectos y colaboración',
      'Automatización comercial',
      'Opciones en nube y on-premise',
      'Sitios, tiendas y firma electrónica',
      'CoPilot y herramientas de IA según plan',
    ],
    audience: 'Pymes y empresas medianas que necesitan organizar ventas y colaboración.',
    use: 'Pasar de hojas de cálculo y conversaciones dispersas a un proceso comercial centralizado.',
    licensing:
      'Planes por empresa con límites y funciones según edición. Confirmar tarifa vigente.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.bitrix24.mx',
  },
  {
    slug: 'sesame',
    name: 'Sesame',
    category: 'Recursos humanos',
    intro:
      'Gestión de recursos humanos en la nube, desde asistencia y turnos hasta desarrollo de las personas.',
    features: [
      'Asistencia, turnos y vacaciones',
      'Reclutamiento y onboarding',
      'Desempeño y clima laboral',
      'People Analytics y aplicación móvil',
      'Comunicación interna y firma electrónica',
      'Fichaje por WhatsApp según plan',
    ],
    audience: 'Empresas con personal por turnos y equipos de recursos humanos.',
    use: 'Ordenar incidencias, solicitudes y procesos de personas; evaluar conexión con ERP o nómina según plan.',
    licensing: 'Suscripción por empleado activo. Mínimos, API y módulos dependen del plan.',
    source: 'PDF partners, p. 1',
    partner: true,
    url: 'https://www.sesamehr.mx',
  },
  {
    slug: 'harmony',
    name: 'Harmony',
    category: 'Inteligencia artificial',
    intro:
      'Mesa de servicio ITSM y ESM con IA para atender solicitudes internas en los canales de trabajo del equipo.',
    features: [
      'Solicitudes de TI y recursos humanos',
      'Integración con Slack y Teams',
      'Base de conocimiento',
      'Inventario y gobierno de IA',
      'Conectores de identidad y gestión de equipos',
    ],
    audience: 'Empresas que trabajan en Slack o Teams y necesitan estructurar su atención interna.',
    use: 'Organizar solicitudes recurrentes y conectar atención interna con conocimiento y herramientas.',
    licensing: 'Cotización según organización, departamentos, volumen y complejidad.',
    source: 'PDF partners, p. 2',
    partner: true,
    url: 'https://www.harmony.io',
  },
  {
    slug: 'claude',
    name: 'Claude',
    category: 'Inteligencia artificial',
    intro:
      'IA generativa de Anthropic para análisis, redacción, desarrollo y conexión con aplicaciones empresariales.',
    features: [
      'Asistencia para análisis y redacción',
      'Claude Code para desarrollo',
      'Integración mediante API',
      'Conectores a herramientas de trabajo',
    ],
    audience: 'Áreas de tecnología, atención, legal, finanzas y operaciones.',
    use: 'Evaluar asistentes e integraciones de IA dentro del software empresarial con controles de datos y revisión humana.',
    licensing:
      'Planes de usuario y equipos; API por consumo. Confirmar modelos, precios y disponibilidad vigentes.',
    source: 'PDF partners, p. 2',
    partner: true,
    url: 'https://www.claude.com',
  },
  {
    slug: 'renova',
    name: 'Renova',
    category: 'Soluciones especializadas',
    intro: 'CRM y gestión de pólizas para agentes, corredores y redes de agencias de seguros.',
    features: [
      'Pipeline de prospectos',
      'Bandeja de WhatsApp y correo',
      'Recordatorios de pago y renovación',
      'App para asegurados y portal corporativo',
    ],
    audience: 'Agentes, corredurías y redes de agencias de seguros.',
    use: 'Conectar el seguimiento de prospectos con la atención de asegurados y sus renovaciones.',
    licensing:
      'Sales Hub por usuario y Service Hub por asegurados. Confirmar planes y tarifa vigente.',
    source: 'PDF partners, p. 2',
    partner: true,
    url: 'https://www.renova.world',
  },
  {
    slug: 'magnaverum',
    name: 'Magnaverum',
    category: 'Soluciones especializadas',
    intro:
      'Plataformas educativas, contenidos y soluciones de IA para instituciones, empresas y sector público.',
    features: [
      'Magnaplus y Magnapedia',
      'Profesor Magna y cápsulas formativas',
      'Contenidos y capacitación',
      'Agentes de IA multicanal',
    ],
    audience: 'Instituciones educativas, municipios y empresas con capacitación interna.',
    use: 'Evaluar plataformas de aprendizaje y agentes de atención institucional.',
    licensing: 'Contratación por institución o proyecto, sujeta a cotización.',
    source: 'PDF partners, p. 2',
    partner: true,
    url: 'https://www.magnaverum.com',
  },
];
export const offerings = [...services, ...partners];
export const categories = [...new Set(offerings.map((x) => x.category))];
export const offeringPath = (x: Offering) => `/${x.partner ? 'partners' : 'servicios'}/${x.slug}`;
