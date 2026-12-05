import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  ArrowRight,
  Boxes,
  Database,
  GraduationCap,
  MessagesSquare,
  Camera,
  Plane,
  ShieldCheck,
  Sun,
  Users,
  type LucideIcon,
} from 'lucide-react';
import {
  productCategories,
  products,
  productPath,
  productCategoryHref,
  productImage,
  productThumbnail,
  productBrand,
  type Product,
  type ProductCategory,
} from '@/lib/products';
import PartnerLogo from './PartnerLogo';
import { Breadcrumb, CTA } from './Common';
import ConceptFlow from './ConceptFlow';
import MagnaverumShowcase, { MagnaverumHero } from './MagnaverumShowcase';
import DroneApplications from './DroneApplications';
import styles from './ProductPages.module.css';

const categoryContexts: Record<string, { inputs: readonly [string, string]; icon: LucideIcon }> = {
  crm: { inputs: ['Tu equipo', 'Tus clientes'], icon: MessagesSquare },
  biometria: { inputs: ['Tu proceso', 'La identidad'], icon: ShieldCheck },
  scraping: { inputs: ['Tus fuentes', 'Tus validaciones'], icon: Database },
  'plataformas-educativas': { inputs: ['Tus contenidos', 'Tu comunidad'], icon: GraduationCap },
  'mundo-fisico': { inputs: ['Tus espacios', 'Tu operación'], icon: Camera },
  energia: { inputs: ['Tu consumo', 'Tu infraestructura'], icon: Sun },
  'recursos-humanos': { inputs: ['Tu equipo', 'Tus procesos'], icon: Users },
};

function ProductDiagram({ category, product }: { category: ProductCategory; product: Product }) {
  const context =
    product.slug === 'drones'
      ? { inputs: ['Tu proyecto', 'El entorno'] as const, icon: Plane }
      : categoryContexts[category.slug];
  const output = product.name;
  return (
    <ConceptFlow
      title={product.evaluation ? 'ALCANCE A EVALUAR' : 'EN EL CONTEXTO DE TU OPERACIÓN'}
      inputs={context?.inputs || ['Tu operación', 'El alcance']}
      output={output}
      icon={context?.icon || Boxes}
      outputIcon={Boxes}
      description={`Representación conceptual: ${context?.inputs.join(' y ') || 'tu operación y el alcance'} orientan la evaluación de ${output}.`}
    />
  );
}

function ProductRow({ product }: { product: Product }) {
  const brand = productBrand(product);
  return (
    <article
      id={product.slug === 'drones' ? 'drones' : undefined}
      className={styles.productArticle}
    >
      <Link href={productPath(product)} className={styles.productRow}>
        <div className={styles.rowImage}>
          <Image
            src={productThumbnail(product)}
            alt=""
            width={144}
            height={112}
            sizes="(max-width: 600px) 72px, 96px"
          />
        </div>
        <div className={styles.rowCopy}>
          <h3>{product.name}</h3>
          <p>{product.intro}</p>
        </div>
        <span className={styles.rowMeta}>
          {brand ? <PartnerLogo slug={brand.slug} name={brand.name} decorative /> : 'Por proyecto'}
        </span>
        <ArrowUpRight size={18} className={styles.rowArrow} aria-hidden="true" />
      </Link>
    </article>
  );
}

export function ProductDirectory() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Productos' }]} />
      <section className={`container ${styles.directoryHero}`}>
        <p className="eyebrow">PRODUCTOS CODIFIKA / PORTAFOLIO</p>
        <h1>
          La tecnología correcta.
          <br />
          <span>Para lo que sigue.</span>
        </h1>
        <div className={styles.directoryIntro}>
          <p>
            Explora productos, conoce sus beneficios y entiende cómo se contrata cada solución. Del
            software que conecta a tu equipo a la tecnología que acompaña tu operación.
          </p>
          <a className="text-link" href="#explorar-productos">
            Explorar productos <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
      <nav className={`container ${styles.categoryNav}`} aria-label="Categorías de productos">
        {productCategories.map((item) => (
          <Link key={item.slug} href={productCategoryHref(item)}>
            {item.name}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div id="explorar-productos" className={`container ${styles.groups}`}>
        {productCategories.map((group) => (
          <section
            key={group.slug}
            id={group.slug}
            className={`${styles.group} ${styles.editorial}`}
            aria-labelledby={`product-group-${group.slug}`}
          >
            <div className={styles.groupHeading}>
              <div className={styles.groupIntro}>
                <h2 id={`product-group-${group.slug}`}>{group.name}</h2>
                <p>{group.description}</p>
              </div>
            </div>
            <div className={styles.productList}>
              {products
                .filter((product) => product.category === group.slug)
                .map((product) => (
                  <ProductRow key={product.slug} product={product} />
                ))}
            </div>
          </section>
        ))}
      </div>
      <section className={`container ${styles.explanation}`}>
        <p className="eyebrow">UNA PROPUESTA CLARA</p>
        <h2>
          Entender el producto.
          <br />
          Definir su implementación.
        </h2>
        <p>
          Licencias, equipos e implementación responden a necesidades distintas. Revisamos contigo
          el alcance para identificar qué contratar y qué requiere tu operación.
        </p>
        <Link className="button" href="/contacto?solucion=Productos">
          Revisar mi proyecto
        </Link>
      </section>
      <CTA />
    </>
  );
}

export function ProductDetail({
  product,
  category,
}: {
  product: Product;
  category: ProductCategory;
}) {
  const brand = productBrand(product);
  const related = products.filter(
    (item) => item.category === category.slug && item.slug !== product.slug,
  );
  return (
    <>
      <Breadcrumb items={[{ name: 'Productos', href: '/productos' }, { name: product.name }]} />
      <section className={`container ${styles.productHero}`}>
        <div>
          <Link className="eyebrow" href={productCategoryHref(category)}>
            {category.name}
          </Link>
          {brand && (
            <div className={styles.brand}>
              <PartnerLogo slug={brand.slug} name={brand.name} />
            </div>
          )}
          <h1>{product.name}</h1>
          <h2>{product.headline}</h2>
          <p>{product.intro}</p>
          <div className={styles.actions}>
            <Link
              className="button"
              href={`/contacto?solucion=${encodeURIComponent(product.name)}`}
            >
              {product.evaluation ? 'Evaluar este proyecto' : 'Solicitar información'}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a className="text-link" href="#licenciamiento">
              {product.evaluation ? 'Ver contratación' : 'Ver licenciamiento'}
            </a>
          </div>
        </div>
        {product.slug === 'magnaverum' ? (
          <MagnaverumHero />
        ) : (
          <figure className={styles.heroImage}>
            <Image
              src={productImage(product)}
              alt={`Escena ilustrativa de ${product.name}`}
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 100vw, 50vw"
              preload
            />
            <figcaption>Imagen ilustrativa generada · No es una captura del producto</figcaption>
          </figure>
        )}
      </section>
      {product.slug === 'drones' && <DroneApplications />}
      <section
        className={`container ${styles.benefits} ${styles.editorial}`}
        aria-labelledby="product-benefits"
      >
        <div className={styles.sectionTitle}>
          <p className="eyebrow">EL VALOR EN TU OPERACIÓN</p>
          <h2 id="product-benefits">
            ¿Qué puede <br />
            <span>aportar?</span>
          </h2>
          <ProductDiagram category={category} product={product} />
        </div>
        <div className={styles.benefitList}>
          {product.benefits.map(([title, description], i) => (
            <article key={title} className={styles.benefitRow}>
              <span className={styles.number} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {product.slug === 'magnaverum' && <MagnaverumShowcase />}
      <section id="licenciamiento" className={styles.licensing} aria-labelledby="product-licensing">
        <div className={`container ${styles.editorial}`}>
          <div className={styles.sectionTitle}>
            <p className="eyebrow">ANTES DE CONTRATAR</p>
            <h2 id="product-licensing">
              {product.evaluation ? (
                <>
                  Cómo se define <br />
                  <span>la contratación.</span>
                </>
              ) : (
                <>
                  Licencias, <br />
                  <span>en pocas palabras.</span>
                </>
              )}
            </h2>
            <p>
              {product.evaluation
                ? 'El equipo, proveedor y servicios se precisan en la propuesta de cada proyecto.'
                : 'Un resumen de las modalidades para orientar la conversación. Confirmamos funciones y condiciones vigentes antes de cotizar.'}
            </p>
            <p className={styles.licenseNote}>
              La propuesta distinguirá licencias o equipamiento, implementación y servicios de
              acompañamiento. No se muestran tarifas estimadas.
            </p>
          </div>
          <div className={styles.licenseList}>
            {product.licenses.map(([name, text]) => (
              <article key={name}>
                <Check size={19} aria-hidden="true" />
                <div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`container ${styles.fit}`}>
        <div>
          <p className="eyebrow">EN TU CONTEXTO</p>
          <h2>¿Para quién es?</h2>
          <p>{product.audience}</p>
        </div>
        <aside>
          <p className="eyebrow">QUÉ DEFINIR JUNTOS</p>
          <h2>El alcance importa.</h2>
          <p>{product.consideration}</p>
          <Link
            className="text-link"
            href={`/contacto?solucion=${encodeURIComponent(product.name)}`}
          >
            Hablemos de tu caso
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </aside>
      </section>
      {related.length > 0 && (
        <section className={`container ${styles.related} ${styles.editorial}`}>
          <div className={styles.sectionTitle}>
            <p className="eyebrow">EN ESTA CATEGORÍA</p>
            <h2>Sigue explorando.</h2>
          </div>
          <div className={styles.productList}>
            {related.map((item) => (
              <ProductRow key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}
