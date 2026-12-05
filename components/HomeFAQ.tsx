import Link from 'next/link';
export default function HomeFAQ() {
  return (
    <section className="section container home-faq">
      <div>
        <h2>
          Una buena decisión
          <br />
          empieza con claridad.
        </h2>
        <Link href="/contacto" className="text-link">
          Hablemos de tu contexto
        </Link>
      </div>
      <div>
        <details>
          <summary>¿Necesito software propio o una plataforma existente?</summary>
          <p>
            Depende de tus procesos y del resultado que buscas. Revisamos si una plataforma cubre la
            necesidad, si requiere integraciones o si conviene desarrollar una solución a medida.
          </p>
        </details>
        <details>
          <summary>¿Pueden integrar las herramientas que ya utilizamos?</summary>
          <p>
            Evaluamos las APIs, permisos, licencias y restricciones de tus sistemas. Con ese
            análisis confirmamos qué conexiones son viables y cómo implementarlas.
          </p>
        </details>
        <details>
          <summary>¿Cómo se define una propuesta?</summary>
          <p>
            Primero entendemos la necesidad. Después documentamos alcance, entregables, dependencias
            y criterios de validación. El precio y los tiempos se establecen en la propuesta
            específica.
          </p>
        </details>
        <details>
          <summary>¿Las licencias están incluidas en el desarrollo?</summary>
          <p>
            Las licencias de fabricantes y el trabajo de implementación se detallan por separado
            según cada proyecto. Las condiciones y funciones se confirman con la versión y el plan
            seleccionado.
          </p>
        </details>
      </div>
    </section>
  );
}
