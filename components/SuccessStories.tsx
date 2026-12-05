import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { successStories, successStoryPath } from '@/lib/success-stories';
import styles from './SuccessStories.module.css';

export default function SuccessStories({
  preview = false,
  id = 'exito',
}: {
  preview?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.shell}>
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">CASOS DE ÉXITO</p>
            <h2 id={`${id}-title`}>
              {preview ? 'El valor de trabajar juntos.' : 'Empresas y colaboraciones.'}
            </h2>
          </div>
          <p>
            Conoce algunas de las empresas con las que hemos trabajado y la experiencia que
            comparten.
          </p>
        </div>
        <div className={styles.grid}>
          {successStories.map((story) => {
            const content = (
              <>
                <div className={styles.logo}>
                  <Image {...story.logo} alt="" sizes="(max-width: 760px) 240px, 280px" />
                </div>
                <div className={styles.body}>
                  <p className={styles.topic}>{story.topic}</p>
                  <h3>{story.name}</h3>
                  {!preview && <p className={styles.description}>{story.description}</p>}
                  {preview && (
                    <span className={styles.read}>
                      Conocer colaboración <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <article
                key={story.slug}
                id={preview ? undefined : story.slug}
                className={styles.card}
              >
                {preview ? (
                  <Link href={successStoryPath(story.slug)} className={styles.cardLink}>
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </article>
            );
          })}
        </div>
        {preview && (
          <div className={styles.action}>
            <Link className="text-link" href="/casos-de-exito">
              Ver casos y portafolio <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
