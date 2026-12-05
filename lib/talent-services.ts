import type { Offering } from './content';

export type TalentService = {
  slug: 'staffing' | 'hunting';
  name: string;
  headline: string;
  intro: string;
  audience: string;
  use: string;
  approachTitle: string;
  workflowTitle: string;
  features: readonly (readonly [string, string])[];
  workflow: readonly (readonly [string, string])[];
  questions: readonly string[];
  imageAlt: string;
};

export const talentServices: readonly TalentService[] = [
  {
    slug: 'staffing',
    name: 'Staffing',
    headline: 'Refuerza tu equipo.\nDa continuidad a tu proyecto.',
    intro:
      'Suma perfiles alineados con las necesidades de tu equipo. Definimos contigo los roles, la dedicación y la forma de colaboración que requiere tu proyecto.',
    audience: 'Empresas que necesitan reforzar un equipo o conformarlo alrededor de un proyecto.',
    use: 'Incorporar perfiles a una dinámica de trabajo con funciones y responsabilidades claras.',
    approachTitle: 'Roles claros.\nTrabajo coordinado.',
    workflowTitle: 'Definamos cómo\nsumar al equipo.',
    features: [
      [
        'Roles y necesidades',
        'Partimos de los objetivos del proyecto y de las funciones que necesitas cubrir.',
      ],
      [
        'Perfiles en contexto',
        'Revisamos competencias, responsabilidades y la forma de trabajar de tu equipo.',
      ],
      [
        'Marco de colaboración',
        'La modalidad, dedicación y duración se definen según el alcance de cada caso.',
      ],
      [
        'Coordinación y seguimiento',
        'Acordamos responsables y puntos de revisión para acompañar la colaboración.',
      ],
    ],
    workflow: [
      [
        'Entender el proyecto',
        'Conocer el objetivo, el equipo actual y las necesidades que quieres atender.',
      ],
      ['Definir los roles', 'Precisar funciones, competencias y dedicación para cada perfil.'],
      [
        'Revisar los perfiles',
        'Contrastar las necesidades con los perfiles a considerar y su encaje en el equipo.',
      ],
      ['Acordar la colaboración', 'Definir modalidad, duración y seguimiento antes de iniciar.'],
    ],
    questions: [
      '¿Qué roles necesita tu equipo?',
      '¿Qué dedicación y duración tienes previstas?',
      '¿Cómo se integrarán a tu forma de trabajar?',
    ],
    imageAlt:
      'Ilustración conceptual de cinco perfiles sobre módulos conectados que representan la integración de un equipo.',
  },
  {
    slug: 'hunting',
    name: 'Hunting',
    headline: 'Define el perfil.\nEncuentra a quién sumar.',
    intro:
      'Búsqueda dirigida de talento para una posición concreta. Partimos de lo que necesita el rol y de los criterios de selección de tu organización.',
    audience: 'Organizaciones que buscan cubrir una posición definida o un perfil especializado.',
    use: 'Orientar la búsqueda y la revisión de candidaturas hacia las necesidades de una posición.',
    approachTitle: 'Una posición.\nUna búsqueda enfocada.',
    workflowTitle: 'Del perfil\na la decisión.',
    features: [
      [
        'Perfil de la posición',
        'Definimos funciones, competencias y contexto antes de orientar la búsqueda.',
      ],
      ['Búsqueda dirigida', 'El perfil acordado da dirección a la identificación de candidatos.'],
      [
        'Criterios compartidos',
        'Revisamos las candidaturas con criterios claros y con la participación de tu equipo.',
      ],
      [
        'Decisión en contexto',
        'Las entrevistas y los siguientes pasos se coordinan con los responsables de la posición.',
      ],
    ],
    workflow: [
      ['Definir la posición', 'Precisar las responsabilidades y competencias que requiere el rol.'],
      ['Orientar la búsqueda', 'Acordar el perfil y los criterios para identificar candidaturas.'],
      [
        'Revisar candidaturas',
        'Contrastar experiencia y competencias con las necesidades de la posición.',
      ],
      ['Acompañar la decisión', 'Coordinar entrevistas y próximos pasos con tu organización.'],
    ],
    questions: [
      '¿Qué posición necesitas cubrir?',
      '¿Qué competencias son necesarias?',
      '¿Quiénes participarán en las entrevistas?',
    ],
    imageAlt:
      'Ilustración conceptual de una lupa sobre tarjetas de perfiles que representa una búsqueda dirigida de talento.',
  },
];

export const talentOfferings: Offering[] = talentServices.map((service) => ({
  slug: service.slug,
  name: service.name,
  category: 'Recursos humanos',
  intro: service.intro,
  features: service.features.map(([title]) => title),
  audience: service.audience,
  use: service.use,
  source: 'Solicitud del cliente, 04/12/2026',
}));

export const getTalentService = (slug: string) =>
  talentServices.find((service) => service.slug === slug);
