import Image from 'next/image';
import PresenceFilm from './PresenceFilm';
import CompanyPrinciples from './CompanyPrinciples';
import { companyIdentity } from '@/lib/company';
import styles from './InternationalPresence.module.css';

const regions = [
  { name: 'México', flag: 'mx' },
  { name: 'Estados Unidos', flag: 'us' },
  { name: 'Canadá', flag: 'ca' },
  { name: 'LATAM', flag: null },
  { name: 'España', flag: 'es' },
];

export default function InternationalPresence() {
  return (
    <section
      id="presencia-internacional"
      className={styles.section}
      aria-labelledby="international-presence-title"
    >
      <div className={`container ${styles.heading}`}>
        <div>
          <h2 id="company-about-title">¿Quiénes somos?</h2>
          <p className={styles.about} data-company-copy="about">
            {companyIdentity.about}
          </p>
        </div>
        <div className={styles.description}>
          <h2 id="international-presence-title">
            Presencia
            <br />
            <span>internacional.</span>
          </h2>
          <p>Tenemos presencia en México, USA, Canadá, LATAM, España... y más.</p>
          <ul aria-label="Países y regiones donde tenemos presencia">
            {regions.map((region) => (
              <li key={region.name} title={region.name}>
                <span className="sr-only">{region.name}</span>
                {region.flag ? (
                  <Image
                    src={`/images/flags/${region.flag}.svg`}
                    alt=""
                    width={56}
                    height={42}
                    unoptimized
                  />
                ) : (
                  <span className={styles.latinAmerica} aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`container ${styles.principles}`}>
        <CompanyPrinciples dark headingLevel="h3" />
      </div>
      <PresenceFilm />
      <div className={`container ${styles.messageStrip}`}>
        <p className={styles.message} data-presence-caption>
          <strong>En todo el mundo,</strong>
          <br />
          <span>para apoyar tu crecimiento.</span>
        </p>
      </div>
    </section>
  );
}
