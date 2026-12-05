import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { droneApplications } from '@/lib/drone-applications';
import { productImage } from '@/lib/products';
import styles from './DroneApplications.module.css';

export default function DroneApplications() {
  return (
    <section className={`container ${styles.section}`} aria-labelledby="drone-applications-title">
      <div>
        <p className="eyebrow">SEGÚN EL USO</p>
        <h2 id="drone-applications-title">Opciones para tu proyecto.</h2>
        <p className={styles.intro}>Revisa las modalidades y define el alcance que necesitas.</p>
      </div>
      <div className={styles.applications}>
        {droneApplications.map((application) => (
          <details key={application.slug} id={application.slug}>
            <summary>
              <span>{application.name}</span>
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <div className={styles.content}>
              <figure>
                <Image
                  src={productImage(application)}
                  alt={`Escena ilustrativa de ${application.name}`}
                  width={1536}
                  height={1024}
                  sizes="(max-width: 900px) 100vw, 360px"
                />
                <figcaption>Imagen ilustrativa generada</figcaption>
              </figure>
              <div>
                <h3>{application.headline}</h3>
                <p>{application.intro}</p>
                <h4>¿Para quién es?</h4>
                <p>{application.audience}</p>
                <h4>Beneficios a evaluar</h4>
                <ul>
                  {application.benefits.map(([title, text]) => (
                    <li key={title}>
                      <strong>{title}.</strong> {text}
                    </li>
                  ))}
                </ul>
                <h4>Contratación</h4>
                <dl>
                  {application.licenses.map(([title, text]) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                <p className={styles.note}>{application.consideration}</p>
                <Link
                  className="text-link"
                  href={`/contacto?solucion=${encodeURIComponent(application.name)}`}
                >
                  Consultar esta modalidad <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
