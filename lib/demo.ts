export const demoSteps = [
  {
    title: 'Recibir',
    label: 'Solicitud recibida',
    description:
      'Una solicitud ficticia entra al recorrido con un objetivo: conectar dos herramientas de trabajo.',
    status: 'Por revisar',
    owner: 'Sin asignar',
    event: 'Se registra el contexto inicial.',
    message: 'Necesitamos evitar la captura repetida de información entre ventas y operación.',
  },
  {
    title: 'Atender',
    label: 'Revisión del contexto',
    description: 'Un responsable revisa el proceso y solicita la información técnica que falta.',
    status: 'En revisión',
    owner: 'Equipo de proyecto',
    event: 'Se identifica la documentación necesaria.',
    message: '¿Qué plataformas intervienen y qué accesos de prueba están disponibles?',
  },
  {
    title: 'Resolver',
    label: 'Dependencia pendiente',
    description:
      'El acceso de prueba aún no está disponible. El ejemplo muestra una excepción que requiere intervención humana.',
    status: 'Requiere atención',
    owner: 'Responsable técnico',
    event: 'El recorrido se detiene para revisar permisos.',
    message: 'Falta confirmar el permiso de acceso a la API. No se intercambian datos.',
  },
  {
    title: 'Validar',
    label: 'Retomar con el contexto completo',
    description:
      'En este ejemplo ficticio se confirma el permiso y se acuerda una prueba controlada.',
    status: 'Listo para evaluar',
    owner: 'Equipo de proyecto',
    event: 'Se documenta la confirmación y el siguiente paso.',
    message:
      'Acceso de prueba confirmado en el ejemplo. Revisemos campos y criterios de validación.',
  },
  {
    title: 'Dar seguimiento',
    label: 'Siguiente paso definido',
    description:
      'La solicitud conserva su contexto, un responsable y un criterio para continuar la evaluación.',
    status: 'Seguimiento acordado',
    owner: 'Equipo de proyecto',
    event: 'La prueba técnica queda como siguiente actividad.',
    message: 'Preparar una prueba con datos ficticios y revisar el resultado con el equipo.',
  },
] as const;
