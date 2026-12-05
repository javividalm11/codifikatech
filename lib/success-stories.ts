// Public references provided by the client: https://codifika.net/sobre-nosotros#exito.
// Descriptions paraphrase published feedback; no project scope or numeric results are inferred.
export const successStories = [
  {
    slug: 'jdm-international',
    name: 'JDM International',
    topic: 'Productividad',
    description: 'El equipo destaca la contribución del acompañamiento a su productividad.',
    logo: { src: '/images/case-studies/jdm.webp', width: 240, height: 240 },
  },
  {
    slug: 'grupo-avg',
    name: 'Grupo AVG',
    topic: 'Atención y procesos',
    description:
      'Su experiencia pone el foco en la atención personalizada y la mejora de procesos.',
    logo: { src: '/images/case-studies/grupo-avg.webp', width: 278, height: 240 },
  },
  {
    slug: 'teconnect-communications',
    name: 'Teconnect Communications',
    topic: 'Organización y colaboración',
    description: 'La colaboración es valorada por aportar organización y eficiencia al equipo.',
    logo: { src: '/images/case-studies/teconnect.webp', width: 480, height: 239 },
  },
] as const;

export const companyPortfolio = {
  href: '/documentos/Codifika-Portfolio.pdf',
  cover: '/images/case-studies/portfolio-cover.webp',
  pages: 23,
  bytes: 1472478,
  source: 'https://codifika.net/archivos/Codifika-Portfolio.pdf',
} as const;

export function successStoryPath(slug: string) {
  return `/casos-de-exito#${slug}`;
}
