'use client';
import { useRef, useState, KeyboardEvent } from 'react';
import Link from 'next/link';
import { Check, Code2, Workflow, ScanFace } from 'lucide-react';
import { useMediaQuery } from '@/lib/client-state';
import AnimatedSolutionScene from './AnimatedSolutionScene';

const paths = [
  {
    label: 'Software a medida',
    icon: Code2,
    eyebrow: 'DISEÑADO PARA TU EMPRESA',
    title: 'Tu forma de trabajar.\nTu propio software.',
    description:
      'Cuando la operación tiene necesidades particulares, el software debe adaptarse. Diseñamos aplicaciones alrededor de tus procesos y de las personas que las utilizan.',
    points: [
      'Aplicaciones y sistemas ERP',
      'Web, e-commerce y apps móviles',
      'Arquitectura preparada para evolucionar',
    ],
    image: '/images/solutions/software-a-medida.webp',
    animation: '/media/software-coding.webp?v=loop',
    width: 1800,
    height: 600,
    alt: 'Escena ilustrativa de un desarrollador trabajando con código y una aplicación empresarial',
    imagePosition: '50% 50%',
    link: '/servicios/software-a-medida',
    cta: 'Explorar desarrollo a medida',
  },
  {
    label: 'Operación conectada',
    icon: Workflow,
    eyebrow: 'TUS HERRAMIENTAS, EN SINTONÍA',
    title: 'Menos islas.\nMás continuidad.',
    description:
      'Conecta tus plataformas para que la información acompañe cada proceso. Evaluamos integraciones y automatizaciones a partir de tus herramientas actuales.',
    points: [
      'Conexión de APIs y sistemas',
      'CRM, procesos y recursos humanos',
      'Flujos definidos con tu equipo',
    ],
    image: '/images/solutions/operacion-conectada-poster.webp',
    animation: '/media/operacion-conectada.webp',
    width: 1152,
    height: 384,
    alt: 'Escena ilustrativa de dos personas coordinando pedidos e inventario desde una oficina de operaciones',
    imagePosition: '54% 45%',
    link: '/servicios/integraciones',
    cta: 'Conocer integraciones',
  },
  {
    label: 'Identidad digital',
    icon: ScanFace,
    eyebrow: 'CONFIANZA DESDE EL PRIMER CONTACTO',
    title: 'Una identidad.\nMás puntos de verificación.',
    description:
      'Explora tecnologías de biometría y validación documental para tus procesos de registro. Definimos contigo qué verificaciones necesita cada recorrido.',
    points: [
      'Biometría facial y prueba de vida',
      'Validación de datos y documentos',
      'Evaluación de integración con tus sistemas',
    ],
    image: '/images/solutions/identidad-digital-poster.webp',
    animation: '/media/identidad-digital.webp',
    width: 720,
    height: 358,
    alt: 'Escena ilustrativa de una mujer utilizando la cámara del móvil para verificar su identidad',
    imagePosition: '57% 45%',
    link: '/soluciones?categoria=Identidad%20y%20antifraude',
    cta: 'Explorar identidad y antifraude',
  },
];
export default function SolutionExplorer() {
  const [active, setActive] = useState(0);
  const vertical = useMediaQuery('(min-width: 761px)');
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = paths[active];
  function navigate(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === (vertical ? 'ArrowDown' : 'ArrowRight')) next = (index + 1) % paths.length;
    else if (e.key === (vertical ? 'ArrowUp' : 'ArrowLeft'))
      next = (index + paths.length - 1) % paths.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = paths.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <section className="section container explorer-section">
      <div className="section-heading">
        <div>
          <h2>
            La solución empieza
            <br />
            con el reto correcto.
          </h2>
        </div>
        <p>
          Explora cómo combinamos desarrollo y tecnología especializada para distintas necesidades
          de tu operación.
        </p>
      </div>
      <div
        className="solution-tabs"
        role="tablist"
        aria-label="Explorar soluciones"
        aria-orientation={vertical ? 'vertical' : 'horizontal'}
      >
        {paths.map((x, i) => {
          const Icon = x.icon;
          return (
            <button
              key={x.label}
              role="tab"
              id={`solution-tab-${i}`}
              aria-controls="solution-panel"
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              onClick={() => setActive(i)}
              onKeyDown={(e) => navigate(e, i)}
            >
              <Icon size={20} aria-hidden="true" />
              {x.label}
            </button>
          );
        })}
      </div>
      <div
        className="explorer-panel"
        role="tabpanel"
        id="solution-panel"
        aria-labelledby={`solution-tab-${active}`}
        tabIndex={0}
        key={active}
      >
        <div className="explorer-image">
          <AnimatedSolutionScene
            image={item.image}
            animation={item.animation}
            alt={item.alt}
            position={item.imagePosition}
            width={item.width}
            height={item.height}
          />
        </div>
        <div className="explorer-copy">
          <p className="eyebrow">{item.eyebrow}</p>
          <h3>
            {item.title.split('\n').map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h3>
          <p>{item.description}</p>
          <ul>
            {item.points.map((p) => (
              <li key={p}>
                <Check size={17} />
                {p}
              </li>
            ))}
          </ul>
          <Link className="text-link" href={item.link}>
            {item.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
