'use client';
import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Inbox, ClipboardCheck, CircleAlert, Check } from 'lucide-react';
import { demoSteps } from '@/lib/demo';
export default function ProcessDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [staticView, setStaticView] = useState(false);
  const current = demoSteps[step];
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === demoSteps.length - 1) setPlaying(false);
      else setStep(step + 1);
    }, 6000);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      if (reduced.matches) setPlaying(false);
    };
    reduced.addEventListener('change', stop);
    return () => {
      window.clearTimeout(timer);
      reduced.removeEventListener('change', stop);
    };
  }, [playing, step]);
  function goTo(index: number) {
    setPlaying(false);
    setStep(index);
  }
  return (
    <div className="process-demo">
      <div className="demo-toolbar">
        <span className="demo-badge">DEMOSTRACIÓN FICTICIA</span>
        <button
          className="text-link"
          aria-pressed={staticView}
          onClick={() => {
            setStaticView(!staticView);
            setPlaying(false);
          }}
        >
          {staticView ? 'Volver a la vista interactiva' : 'Ver alternativa estática'}
        </button>
      </div>
      {staticView ? (
        <ol className="demo-static">
          {demoSteps.map((item) => (
            <li key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <strong>{item.status}</strong>
            </li>
          ))}
        </ol>
      ) : (
        <>
          <div role="group" aria-label="Etapas de la demostración" className="demo-stages">
            {demoSteps.map((item, index) => (
              <button key={item.title} aria-pressed={step === index} onClick={() => goTo(index)}>
                <span aria-hidden="true">{index < step ? <Check size={16} /> : index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>
          <div className="demo-workspace">
            <aside className="demo-queue">
              <p className="eyebrow">BANDEJA DE EJEMPLO</p>
              <div className="demo-request">
                <Inbox size={20} />
                <strong>Conectar herramientas</strong>
                <span>Solicitud ficticia · DEMO-001</span>
              </div>
              <p>Los datos y estados de esta vista son ilustrativos.</p>
            </aside>
            <section
              className="demo-ticket"
              aria-live={playing ? 'off' : 'polite'}
              aria-atomic="true"
            >
              <div className="demo-ticket-meta">
                <span>DEMO-001 / INTEGRACIONES</span>
                <span className={'demo-status ' + (step === 2 ? 'needs-review' : '')}>
                  {current.status}
                </span>
              </div>
              <h2>{current.label}</h2>
              <p>{current.description}</p>
              <div className="demo-message">
                <span>Contexto de la solicitud</span>
                <p>{current.message}</p>
              </div>
              <div className="demo-owner">
                <ClipboardCheck size={20} />
                <div>
                  <span>Responsable del siguiente paso</span>
                  <strong>{current.owner}</strong>
                </div>
              </div>
              <div className="demo-event">
                {step === 2 ? <CircleAlert size={18} /> : <Check size={18} />}
                <p>{current.event}</p>
              </div>
            </section>
          </div>
          <div className="demo-controls">
            <div>
              <button
                className="button demo-secondary"
                disabled={step === 0}
                onClick={() => goTo(step - 1)}
              >
                Anterior
              </button>
              <button
                className="button"
                disabled={step === demoSteps.length - 1}
                onClick={() => goTo(step + 1)}
              >
                Siguiente
              </button>
            </div>
            <p>
              Paso {step + 1} de {demoSteps.length}
            </p>
            <div>
              <button
                className="demo-icon-button"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? 'Pausar demostración' : 'Reproducir demostración'}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
                <span>{playing ? 'Pausar' : 'Reproducir'}</span>
              </button>
              <button className="demo-icon-button" onClick={() => goTo(0)}>
                <RotateCcw size={18} />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>
        </>
      )}
      <p className="demo-disclosure">
        Este recorrido explica una idea de proceso. No representa un producto propio, una
        integración disponible ni un CRM activo. No envía ni guarda datos.
      </p>
    </div>
  );
}
