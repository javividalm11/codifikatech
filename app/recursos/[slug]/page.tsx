import { notFound } from 'next/navigation';
import Link from 'next/link';
import { resources } from '@/lib/resources';
import { Breadcrumb, CTA } from '@/components/Common';
import { pageMetadata } from '@/lib/metadata';
export const dynamicParams = false;
export const generateStaticParams = () => resources.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = resources.find((item) => item.slug === slug);
  return resource ? pageMetadata(resource.name, resource.intro, `/recursos/${slug}`) : {};
}
export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = resources.find((item) => item.slug === slug);
  if (!resource) notFound();
  return (
    <>
      <Breadcrumb items={[{ name: 'Recursos', href: '/recursos' }, { name: resource.name }]} />
      <article className="container guide">
        <header>
          <p className="eyebrow">{resource.category} · CODIFIKA</p>
          <h1>{resource.name}</h1>
          <p className="detail-intro">{resource.intro}</p>
          <p className="guide-credit">
            Guía editorial original. Orientación para preparar una conversación; el alcance se
            define en cada proyecto.
          </p>
        </header>
        <div className="guide-layout">
          <nav aria-label="Contenido de la guía">
            <strong>En esta guía</strong>
            {resource.sections.map((section, index) => (
              <a href={`#punto-${index}`} key={section.title}>
                {section.title}
              </a>
            ))}
          </nav>
          <div>
            {resource.sections.map((section, index) => (
              <section id={`punto-${index}`} key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
            <div className="guide-next">
              <h2>Convirtamos el contexto en un siguiente paso.</h2>
              <Link href="/contacto" className="text-link">
                Hablar sobre tu proyecto
              </Link>
            </div>
          </div>
        </div>
      </article>
      <CTA />
    </>
  );
}
