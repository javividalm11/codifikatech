import Image from 'next/image';
import { magnaverumMedia, magnaverumScreens, magnaverumStories } from '@/lib/magnaverum-media';
import MagnaverumImageRail from './MagnaverumImageRail';
import styles from './MagnaverumShowcase.module.css';

export function MagnaverumHero({ partner = false }: { partner?: boolean }) {
  const image = partner ? magnaverumMedia.cover : magnaverumMedia.universe;
  return (
    <figure className={styles.hero} data-magnaverum-hero>
      <Image {...image} alt={image.alt} sizes="(max-width: 900px) 100vw, 50vw" preload />
      <figcaption>{partner ? 'Profesor Magna' : 'El universo Magnaverum'}</figcaption>
    </figure>
  );
}

export default function MagnaverumShowcase() {
  return (
    <div data-magnaverum-showcase>
      <section className={`container ${styles.app}`} aria-labelledby="magna-app-title">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">PROFESOR MAGNA / EXPERIENCIA EN LA APP</p>
            <h2 id="magna-app-title">La curiosidad tiene un compañero.</h2>
            <p>Una mirada a los temas, las preguntas y las conversaciones con Profesor Magna.</p>
            <p className={styles.hint}>
              Selecciona una captura para verla completa en otra pestaña.
            </p>
          </div>
          <Image {...magnaverumMedia.portrait} alt="" sizes="140px" className={styles.portrait} />
        </div>
        <MagnaverumImageRail images={magnaverumScreens} variant="screens" />
      </section>
      <section className={styles.stories} aria-labelledby="magna-stories-title">
        <div className="container">
          <div className={styles.storyHeading}>
            <div>
              <p className="eyebrow">CONTENIDOS DE PROFESOR MAGNA</p>
              <h2 id="magna-stories-title">Historias para explorar.</h2>
            </div>
            <p>Una aventura ilustrada con Timo y Profesor Magna alrededor de la Mona Lisa.</p>
          </div>
          <MagnaverumImageRail images={magnaverumStories} variant="stories" />
        </div>
      </section>
    </div>
  );
}
