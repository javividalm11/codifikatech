import { serviceImages } from './service-images';

export const resources = [
  {
    slug: 'preparar-proyecto',
    name: 'Prepara tu proyecto de software',
    category: 'Guía de proyecto',
    image: serviceImages['paginas-web'],
    intro: 'Las preguntas que ayudan a convertir una necesidad de negocio en un alcance revisable.',
    sections: [
      {
        title: 'Describe el proceso actual',
        text: 'Anota qué lo inicia, quién participa, qué herramientas utiliza y dónde termina. Identifica las tareas repetidas y los puntos en los que se pierde información.',
      },
      {
        title: 'Define un resultado observable',
        text: 'Explica qué debería poder hacer el equipo con la solución. Usa ejemplos concretos y evita comprometer una tecnología antes de entender el problema.',
      },
      {
        title: 'Reúne las dependencias',
        text: 'Lista los sistemas existentes, responsables de acceso, documentación disponible y restricciones de datos. No compartas contraseñas ni datos personales en el primer contacto.',
      },
      {
        title: 'Prioriza una primera etapa',
        text: 'Separa lo imprescindible de lo que puede evolucionar después. Acuerda entregables, responsables y criterios de aceptación antes de comenzar la construcción.',
      },
    ],
    features: ['Proceso actual', 'Resultado esperado', 'Dependencias', 'Primera etapa'],
  },
  {
    slug: 'evaluar-integracion',
    name: 'Antes de conectar dos plataformas',
    category: 'Guía de integración',
    image: serviceImages.integraciones,
    intro: 'Una lista de evaluación para conversar sobre APIs, permisos, datos y excepciones.',
    sections: [
      {
        title: 'Confirma el acceso técnico',
        text: 'Comprueba si cada plataforma ofrece una API o mecanismo autorizado. Revisa el plan contratado, los permisos, los límites de uso y la existencia de un entorno de pruebas.',
      },
      {
        title: 'Traza el recorrido de los datos',
        text: 'Define qué sistema es la fuente de cada dato, qué evento inicia el intercambio y qué campos se necesitan. Evita sincronizar información que el proceso no requiere.',
      },
      {
        title: 'Diseña las excepciones',
        text: 'Decide qué ocurre ante un duplicado, un dato incompleto, un permiso vencido o una plataforma no disponible. Asigna un responsable para revisar y recuperar cada caso.',
      },
      {
        title: 'Valida antes de ampliar',
        text: 'Prueba con datos ficticios, revisa resultados con quienes operan el proceso y documenta el criterio de éxito. La viabilidad de una conexión concreta se confirma en el análisis técnico.',
      },
    ],
    features: ['API y permisos', 'Mapa de datos', 'Errores y recuperación', 'Prueba controlada'],
  },
  {
    slug: 'elegir-plataforma',
    name: 'Cómo evaluar una plataforma',
    category: 'Guía de decisión',
    image: serviceImages['sistemas-erp'],
    intro:
      'Compara alcance, licencias y condiciones a partir de las necesidades reales de tu equipo.',
    sections: [
      {
        title: 'Empieza por el uso',
        text: 'Enumera los procesos, usuarios y volúmenes que necesita atender la plataforma. Distingue las funciones necesarias de las que resultan atractivas pero no forman parte del objetivo.',
      },
      {
        title: 'Revisa la edición y la licencia',
        text: 'Confirma qué funciones incluye cada plan y cómo se cobra: por usuario, empresa, consulta, dispositivo o proyecto. Solicita condiciones vigentes; un precio histórico no equivale a una cotización.',
      },
      {
        title: 'Evalúa datos y operación',
        text: 'Revisa ubicación y tratamiento de datos, permisos, exportación, requisitos de instalación y soporte disponible. Las capacidades de integración dependen de la plataforma y del plan.',
      },
      {
        title: 'Distingue licencia e implementación',
        text: 'Documenta qué contratas con el fabricante y qué incluye el proyecto de implementación. Aclara configuración, migración, capacitación, integraciones y mantenimiento según la propuesta acordada.',
      },
    ],
    features: ['Necesidades', 'Licenciamiento', 'Datos y operación', 'Implementación'],
  },
];
