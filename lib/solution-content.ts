export type SolutionContext = {
  challenge: string;
  checkpoints: string[];
  workflow: [string, string][];
  consideration: string;
};
export const solutionContexts: Record<string, SolutionContext> = {
  'software-a-medida': {
    challenge: 'El proceso existe. La herramienta todavía no se adapta a él.',
    checkpoints: [
      'Usuarios y tareas prioritarias',
      'Reglas de negocio y datos',
      'Primera versión y evolución',
    ],
    workflow: [
      ['Entender', 'Mapear el proceso con quienes lo operan.'],
      ['Diseñar', 'Definir experiencia, arquitectura y entregables.'],
      ['Validar', 'Construir por etapas y revisar criterios de aceptación.'],
    ],
    consideration:
      'El alcance, los plazos y el mantenimiento se definen para cada proyecto; no hay un producto estándar que sustituya el análisis.',
  },
  'sistemas-erp': {
    challenge: 'La información de cada área necesita formar parte del mismo proceso.',
    checkpoints: [
      'Módulos y áreas involucradas',
      'Origen y calidad de los datos',
      'Dependencias entre procesos',
    ],
    workflow: [
      ['Mapear', 'Relacionar los procesos administrativos y operativos.'],
      ['Priorizar', 'Definir módulos y datos de una primera etapa.'],
      ['Conectar', 'Validar la continuidad del proceso entre áreas.'],
    ],
    consideration:
      'Los módulos, migraciones e integraciones se especifican en la propuesta; no se presume compatibilidad con cualquier ERP.',
  },
  'paginas-web': {
    challenge: 'Tu oferta necesita entenderse antes de que comience la conversación.',
    checkpoints: [
      'Públicos y contenido disponible',
      'Recorridos y acciones importantes',
      'SEO, accesibilidad y carga',
    ],
    workflow: [
      ['Ordenar', 'Estructurar la oferta y sus contenidos.'],
      ['Diseñar', 'Traducirla en recorridos claros para cada dispositivo.'],
      ['Publicar', 'Validar contenido, navegación y configuración acordada.'],
    ],
    consideration:
      'El contenido, dominio, hosting y servicios externos deben acordarse; el sitio por sí solo no garantiza tráfico ni ventas.',
  },
  'e-commerce': {
    challenge: 'Un catálogo de productos necesita una experiencia de compra coherente.',
    checkpoints: [
      'Catálogo, variantes y contenido',
      'Proceso comercial y operación',
      'Sistemas y proveedores a conectar',
    ],
    workflow: [
      ['Definir', 'Revisar catálogo y proceso de compra.'],
      ['Construir', 'Diseñar las pantallas y conexiones acordadas.'],
      ['Comprobar', 'Validar el recorrido antes de habilitar operación real.'],
    ],
    consideration:
      'Pasarelas, logística, inventario y sus costos dependen de los proveedores y del alcance contratado.',
  },
  'apps-moviles': {
    challenge: 'Tus usuarios necesitan acceder a una herramienta desde donde trabajan.',
    checkpoints: [
      'Usuarios, dispositivos y contexto',
      'Datos y servicios existentes',
      'Distribución y mantenimiento',
    ],
    workflow: [
      ['Observar', 'Identificar las tareas que necesitan acceso móvil.'],
      ['Prototipar', 'Definir interacción y conexión con los sistemas.'],
      ['Validar', 'Probar los recorridos y la distribución acordada.'],
    ],
    consideration:
      'Plataformas, publicación en tiendas y funciones de dispositivo se acuerdan por proyecto; no se presumen incluidas.',
  },
  soporte: {
    challenge: 'El software sigue operando mientras sus necesidades cambian.',
    checkpoints: [
      'Estado del código y dependencias',
      'Incidencias y prioridades',
      'Accesos y entorno de pruebas',
    ],
    workflow: [
      ['Revisar', 'Conocer el sistema y reproducir las incidencias.'],
      ['Priorizar', 'Acordar correcciones y actualizaciones.'],
      ['Verificar', 'Validar cambios y continuidad del sistema.'],
    ],
    consideration:
      'La cobertura, los tiempos de atención y la viabilidad de cambios dependen del diagnóstico y del acuerdo de soporte.',
  },
  integraciones: {
    challenge: 'La misma información se captura varias veces entre herramientas.',
    checkpoints: [
      'APIs y permisos autorizados',
      'Mapa de datos y responsables',
      'Errores, duplicados y recuperación',
    ],
    workflow: [
      ['Trazar', 'Definir el evento y el recorrido de los datos.'],
      ['Evaluar', 'Comprobar APIs, planes y restricciones.'],
      ['Probar', 'Validar una conexión controlada antes de ampliarla.'],
    ],
    consideration:
      'Cada conexión requiere confirmar viabilidad técnica y permisos. El portafolio no implica que exista un conector listo para cada combinación.',
  },
  nube: {
    challenge: 'La aplicación necesita un entorno adecuado para su siguiente etapa.',
    checkpoints: [
      'Arquitectura y carga esperada',
      'Accesos, datos y dependencias',
      'Despliegue y operación',
    ],
    workflow: [
      ['Evaluar', 'Revisar el entorno y las necesidades de la aplicación.'],
      ['Preparar', 'Definir infraestructura y despliegue acordados.'],
      ['Comprobar', 'Validar la aplicación en el entorno previsto.'],
    ],
    consideration:
      'Proveedor, consumo, respaldos, disponibilidad y responsabilidades de operación se definen expresamente; no se promete un SLA genérico.',
  },
  facetec: {
    challenge: 'Un registro remoto necesita evaluar presencia e identidad facial.',
    checkpoints: [
      'Flujo de captura y dispositivos',
      'Tratamiento de datos biométricos',
      'Requisitos de SDK y servidores',
    ],
    workflow: [
      ['Definir', 'Delimitar el proceso de verificación.'],
      ['Evaluar', 'Revisar SDK, despliegue y condiciones del fabricante.'],
      ['Probar', 'Validar captura y manejo de resultados en un entorno controlado.'],
    ],
    consideration:
      'La biometría es un insumo del proceso de evaluación. No garantiza la ausencia de fraude; requiere revisar precisión, uso permitido y obligaciones sobre datos.',
  },
  nubarium: {
    challenge: 'Los datos del registro necesitan validaciones acordes al proceso.',
    checkpoints: [
      'Consultas necesarias y finalidad',
      'Consentimiento y acceso a datos',
      'Paquetes, SDK y disponibilidad',
    ],
    workflow: [
      ['Seleccionar', 'Identificar qué datos requieren validación.'],
      ['Evaluar', 'Revisar consultas, documentación y permisos.'],
      ['Probar', 'Comprobar la interpretación de respuestas y excepciones.'],
    ],
    consideration:
      'La disponibilidad de consultas y fuentes debe confirmarse. Una validación no sustituye las obligaciones del negocio ni una evaluación integral de riesgo.',
  },
  phonexia: {
    challenge: 'El audio necesita análisis especializado y un uso claramente delimitado.',
    checkpoints: [
      'Finalidad y uso permitido',
      'Calidad y condiciones del audio',
      'Tecnologías y entorno de despliegue',
    ],
    workflow: [
      ['Delimitar', 'Revisar el objetivo y las restricciones del análisis.'],
      ['Seleccionar', 'Evaluar módulos de voz necesarios.'],
      ['Validar', 'Realizar una prueba con criterios acordados.'],
    ],
    consideration:
      'Los resultados requieren interpretación competente. Deben revisarse el código ético del fabricante, la base legal y el tratamiento del audio.',
  },
  verkada: {
    challenge: 'Varios espacios necesitan una administración coherente de seguridad física.',
    checkpoints: [
      'Sitios, instalación y conectividad',
      'Dispositivos y licencias',
      'Disponibilidad por país',
    ],
    workflow: [
      ['Relevar', 'Identificar espacios y necesidades de seguridad.'],
      ['Dimensionar', 'Revisar hardware, licencias e instalación.'],
      ['Validar', 'Acordar el proyecto y la operación de los dispositivos.'],
    ],
    consideration:
      'El hardware y las licencias de nube se cotizan según el proyecto. Envío, instalación, disponibilidad y condiciones se confirman antes de contratar.',
  },
  bitrix24: {
    challenge: 'El seguimiento comercial queda disperso entre conversaciones y archivos.',
    checkpoints: [
      'Etapas y responsables comerciales',
      'Datos y permisos a configurar',
      'Edición y funciones del plan',
    ],
    workflow: [
      ['Mapear', 'Definir el proceso comercial y sus responsables.'],
      ['Configurar', 'Acordar etapas, permisos y datos a incorporar.'],
      ['Validar', 'Revisar un recorrido de seguimiento con el equipo.'],
    ],
    consideration:
      'Funciones, límites, IA e integraciones dependen de la edición y plan. Licencia y proyecto de implementación deben distinguirse en la propuesta.',
  },
  sesame: {
    challenge: 'Asistencia, solicitudes y turnos necesitan un contexto común.',
    checkpoints: [
      'Empleados y centros de trabajo',
      'Políticas y módulos necesarios',
      'API y condiciones del plan',
    ],
    workflow: [
      ['Revisar', 'Identificar procesos y políticas de personas.'],
      ['Definir', 'Seleccionar módulos y configuración necesarios.'],
      ['Validar', 'Probar los recorridos con responsables de recursos humanos.'],
    ],
    consideration:
      'Módulos, mínimos de contratación e integraciones dependen del plan. Las reglas laborales y los accesos a datos deben revisarse para cada organización.',
  },
  harmony: {
    challenge: 'Las solicitudes internas necesitan un recorrido claro hasta su resolución.',
    checkpoints: [
      'Departamentos y tipos de solicitud',
      'Canales y permisos existentes',
      'Conocimiento y gobierno de IA',
    ],
    workflow: [
      ['Ordenar', 'Identificar solicitudes recurrentes y responsables.'],
      ['Evaluar', 'Revisar canales, conocimiento y conectores necesarios.'],
      ['Validar', 'Probar atención y escalamiento con el equipo.'],
    ],
    consideration:
      'La disponibilidad de conectores y el alcance se confirman con el fabricante. Las respuestas de IA necesitan controles y rutas de revisión humana.',
  },
  claude: {
    challenge: 'Una tarea de conocimiento puede recibir apoyo de IA con controles adecuados.',
    checkpoints: [
      'Tarea y resultado esperado',
      'Información permitida y accesos',
      'Revisión humana y consumo',
    ],
    workflow: [
      ['Elegir', 'Delimitar una tarea concreta y evaluable.'],
      ['Probar', 'Usar datos permitidos y criterios de calidad.'],
      ['Revisar', 'Validar resultados, costo de uso y límites antes de ampliar.'],
    ],
    consideration:
      'La IA puede generar errores. Modelos, conectores, disponibilidad y condiciones cambian; deben confirmarse. No se presume un acuerdo de reventa o una certificación.',
  },
  renova: {
    challenge: 'Prospectos, pólizas y renovaciones necesitan continuidad de seguimiento.',
    checkpoints: [
      'Usuarios y proceso de seguros',
      'Datos y cartera a incorporar',
      'Sales Hub y Service Hub necesarios',
    ],
    workflow: [
      ['Organizar', 'Revisar el recorrido del prospecto y del asegurado.'],
      ['Definir', 'Delimitar módulos y datos necesarios.'],
      ['Validar', 'Probar seguimiento y atención según el alcance acordado.'],
    ],
    consideration:
      'La licencia varía por módulo y base de contratación. La carga de datos y las conexiones con terceros requieren un análisis independiente.',
  },
  magnaverum: {
    challenge: 'El aprendizaje y la atención necesitan contenido adecuado a su audiencia.',
    checkpoints: [
      'Institución y público destinatario',
      'Contenido y capacitación necesarios',
      'Alcance de plataforma o proyecto de IA',
    ],
    workflow: [
      ['Contextualizar', 'Definir el público y la necesidad institucional.'],
      ['Evaluar', 'Revisar plataformas, contenidos o agentes adecuados.'],
      ['Delimitar', 'Acordar implementación, capacitación y soporte.'],
    ],
    consideration:
      'La contratación se define por institución o proyecto. Contenidos, permisos y funciones deben confirmarse; no se presumen resultados educativos o de atención.',
  },
};
