/** Client-supplied assets. Provenance and original hashes: docs/MAGNAVERUM_IMAGES.md. */
const directory = '/images/magnaverum/web';
export const magnaverumMedia = {
  universe: {
    src: `${directory}/universo.webp`,
    width: 1536,
    height: 858,
    alt: 'Profesor Magna con la colección Magnapedia, contenidos en video y vistas de la app.',
  },
  cover: {
    src: `${directory}/portada-profesor-magna.webp`,
    width: 1536,
    height: 864,
    alt: 'Portada de Profesor Magna con su personaje sobre un fondo turquesa.',
  },
  portrait: {
    src: `${directory}/profesor-magna.webp`,
    width: 360,
    height: 476,
    alt: 'El personaje Profesor Magna saluda con los brazos abiertos.',
  },
  thumbnail: `${directory}/profesor-magna-phone-thumb.webp`,
} as const;

export const magnaverumScreens = [
  {
    slug: 'perfiles',
    title: 'Perfiles',
    alt: 'Pantalla de selección de perfiles de Profesor Magna.',
  },
  {
    slug: 'temas',
    title: 'Temas',
    alt: 'Profesor Magna ofrece ciencias, historia, matemáticas y arte.',
  },
  {
    slug: 'preguntas',
    title: 'Preguntas',
    alt: 'Pregunta de ciencias y naturaleza con cuatro opciones de respuesta.',
  },
  {
    slug: 'conversacion',
    title: 'Conversación',
    alt: 'Pantalla de conversación con Profesor Magna y campo para preguntas.',
  },
  {
    slug: 'logros',
    title: 'Logros',
    alt: 'Ejemplo de pantalla de Profesor Magna celebrando las respuestas acertadas.',
  },
].map((screen) => ({
  ...screen,
  src: `${directory}/app-${screen.slug}.webp`,
  width: 500,
  height: 843,
}));

export const magnaverumStories = [
  {
    title: 'Una visita inesperada',
    alt: 'Profesor Magna y Timo aparecen en el taller donde se pinta la Mona Lisa.',
  },
  {
    title: 'La curiosidad de Timo',
    alt: 'Timo y Profesor Magna observan la Mona Lisa en un museo.',
  },
  {
    title: 'Un viaje en el tiempo',
    alt: 'Profesor Magna y Timo se encuentran con un pintor trabajando en la Mona Lisa.',
  },
  {
    title: 'La aventura continúa',
    alt: 'Timo y Profesor Magna invitan a descubrir la historia de la Mona Lisa.',
  },
].map((story, index) => ({
  ...story,
  src: `${directory}/historia-0${index + 1}.webp`,
  width: 720,
  height: 900,
}));
