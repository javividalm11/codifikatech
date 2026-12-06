import { ArrowUpRight, Download } from 'lucide-react';
import { companyPortfolio } from '@/lib/success-stories';
import styles from './CompanyPortfolio.module.css';

export default function CompanyPortfolio() {
  const size = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(
    companyPortfolio.bytes / 1_000_000,
  );
  return (
    <section className={styles.section} id="portafolio" aria-labelledby="portfolio-title">
      <div className={styles.shell}>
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
              Abrir PDF aparte <ArrowUpRight size={17} aria-hidden="true" />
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
        <div className={styles.viewer}>
          <iframe
            src={`${companyPortfolio.href}#view=FitH&toolbar=1&navpanes=1`}
            title="Portafolio corporativo de Codifika, PDF de 23 páginas"
            loading="lazy"
            referrerPolicy="same-origin"
            aria-describedby="portfolio-viewer-help"
          />
        </div>
        <p className={styles.help} id="portfolio-viewer-help">
          Si tu navegador no muestra el documento, utiliza «Abrir PDF aparte» o «Descargar PDF».
        </p>
      </div>
    </section>
  );
}
