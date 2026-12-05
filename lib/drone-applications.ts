import type { Product } from './products';

/** Existing drone content, retained inside the unified Mundo físico product. */
export const droneApplications: readonly Product[] = [
  {
    slug: 'combate',
    category: 'drones',
    name: 'Drones de combate',
    evaluation: true,
    headline: 'Cada proyecto institucional empieza por su alcance.',
    intro:
      'Línea de evaluación para necesidades institucionales. Plataforma, fabricante y disponibilidad se determinan con la entidad solicitante.',
    benefits: [
      [
        'Necesidad definida',
        'Identifica el objetivo institucional antes de seleccionar una plataforma.',
      ],
      ['Alcance documentado', 'Separa equipamiento, operación y acompañamiento en la evaluación.'],
      ['Condiciones claras', 'Revisa disponibilidad y usos autorizados con el proveedor.'],
    ],
    licenses: [
      [
        'Plataforma y equipamiento',
        'Modelo y fabricante pendientes de definir para cada solicitud.',
      ],
      [
        'Condiciones de contratación',
        'Licencias, soporte y requisitos se confirman con el proveedor y la entidad solicitante.',
      ],
    ],
    audience: 'Entidades institucionales con una necesidad y un uso autorizados.',
    consideration:
      'Esta ficha no confirma inventario, fabricante, prestaciones ni una licencia específica. La disponibilidad requiere evaluación del proyecto.',
  },
  {
    slug: 'diversion',
    category: 'drones',
    name: 'Drones para diversión',
    evaluation: true,
    headline: 'Descubre una nueva perspectiva.',
    intro:
      'Explora opciones de drones para actividades recreativas y aprendizaje de vuelo, según el equipo seleccionado.',
    benefits: [
      ['Aprendizaje progresivo', 'Elige un equipo acorde con la experiencia de quien lo usará.'],
      ['Uso recreativo', 'Define si buscas vuelo recreativo, fotografía u otra experiencia.'],
      ['Elección informada', 'Compara autonomía, accesorios y soporte del fabricante elegido.'],
    ],
    licenses: [
      ['Equipo y accesorios', 'La propuesta identifica el modelo y los accesorios incluidos.'],
      [
        'Aplicaciones y soporte',
        'Las condiciones de software, garantía y soporte dependen del fabricante.',
      ],
    ],
    audience: 'Personas y organizaciones interesadas en actividades recreativas con drones.',
    consideration:
      'Fabricante y modelos por confirmar. Características y condiciones de uso se revisan para el equipo elegido.',
  },
];
