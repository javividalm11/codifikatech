import Image from 'next/image';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { companyPortfolio } from '@/lib/success-stories';
import styles from './CompanyPortfolio.module.css';

export default function CompanyPortfolio() {
  const size = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(
    companyPortfolio.bytes / 1_000_000,
  );
  return (
    <section className={styles.section} id="portafolio" aria-labelledby="portfolio-title">
      <div className={styles.shell}>
        <a
          className={styles.cover}
          href={companyPortfolio.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={companyPortfolio.cover}
            width={1080}
            height={608}
            alt="Portafolio de Codifika"
            sizes="(max-width: 900px) 100vw, 600px"
          />
          <span className={styles.coverCaption}>
            <FileText size={18} aria-hidden="true" /> Presentación corporativa{' '}
            <span className="sr-only">, abrir PDF en nueva pestaña</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>
        <div className={styles.copy}>
          <p className="eyebrow">PORTAFOLIO CODIFIKA</p>
          <h2 id="portfolio-title">Más sobre lo que podemos construir.</h2>
          <p>
            Consulta nuestra presentación de servicios, metodología y formas de implementación.
            Explórala a tu ritmo o descárgala para compartirla con tu equipo.
          </p>
          <p className={styles.meta}>
            PDF <span aria-hidden="true">·</span> {companyPortfolio.pages} páginas{' '}
            <span aria-hidden="true">·</span> {size} MB
          </p>
          <div className={styles.actions}>
            <a
              className="button"
              href={companyPortfolio.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver portafolio <ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only"> (PDF, nueva pestaña)</span>
            </a>
            <a
              className={styles.download}
              href={companyPortfolio.href}
              download="Codifika-Portfolio.pdf"
            >
              <Download size={17} aria-hidden="true" /> Descargar PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
