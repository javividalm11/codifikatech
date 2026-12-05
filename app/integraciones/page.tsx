import Link from 'next/link';
import { Breadcrumb, CTA } from '@/components/Common';
import ConnectionDemo from '@/components/ConnectionDemo';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(
  'Evaluación de integraciones',
  'Qué revisar antes de conectar APIs, sistemas y procesos: accesos, datos, excepciones y validación técnica.',
  '/integraciones',
);
export default function IntegrationsPage() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Integraciones' }]} />
      <section className="container page-intro">
        <p className="eyebrow">SISTEMAS QUE COMPARTEN CONTEXTO</p>
        <h1>
          Una conexión empieza
          <br />
          por una buena pregunta.
        </h1>
        <p>
          ¿Qué necesita pasar entre tus herramientas? Antes de proponer una integración, revisamos
          el proceso, la información y los mecanismos autorizados de cada plataforma.
        </p>
        <Link className="text-link" href="/servicios/integraciones">
          Ver el servicio de integraciones y automatización
        </Link>
      </section>
      <ConnectionDemo />
      <section className="section container integration-criteria">
        <div>
          <p className="eyebrow">VIABILIDAD ANTES DE IMPLEMENTACIÓN</p>
          <h2>Lo que necesitamos revisar.</h2>
          <p>
            No todas las plataformas ofrecen las mismas posibilidades. Una conexión concreta depende
            de sus APIs, permisos, planes y restricciones.
          </p>
        </div>
        <dl>
          {[
            [
              'Acceso técnico',
              'Documentación, mecanismos de autenticación y entornos de prueba disponibles.',
            ],
            [
              'Recorrido de datos',
              'Campos necesarios, sistema de origen, frecuencia y responsables.',
            ],
            ['Excepciones', 'Duplicados, datos incompletos, límites y recuperación ante errores.'],
            ['Validación', 'Prueba controlada con datos ficticios y criterios acordados.'],
          ].map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="container resource-demo">
        <div>
          <h2>Lleva una lista clara a la conversación.</h2>
          <p>Consulta nuestra guía editorial antes de evaluar una conexión.</p>
        </div>
        <Link className="button" href="/recursos/evaluar-integracion">
          Leer la guía
        </Link>
      </div>
      <CTA />
    </>
  );
}
