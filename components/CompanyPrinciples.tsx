import { Target, Eye } from 'lucide-react';
import { companyIdentity } from '@/lib/company';
import styles from './CompanyPrinciples.module.css';

export default function CompanyPrinciples({
  dark = false,
  headingLevel = 'h2',
}: {
  dark?: boolean;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  return (
    <div className={`${styles.grid} ${dark ? styles.dark : ''}`} data-company-principles>
      <article>
        <Heading className={styles.title}>
          <Target size={22} aria-hidden="true" />
          Misión
        </Heading>
        <p data-company-copy="mission">{companyIdentity.mission}</p>
      </article>
      <article>
        <Heading className={styles.title}>
          <Eye size={22} aria-hidden="true" />
          Visión
        </Heading>
        <p data-company-copy="vision">{companyIdentity.vision}</p>
      </article>
    </div>
  );
}
