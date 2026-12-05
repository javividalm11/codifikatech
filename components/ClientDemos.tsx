'use client';
import { useState } from 'react';
import styles from './ClientDemos.module.css';
import ProcessDemo from './ProcessDemo';
const demos = [
  {
    id: 'software',
    name: 'Software a la medida',
    description: 'Recorre una solicitud desde su recepción hasta el seguimiento.',
  },
  {
    id: 'erp',
    name: 'Sistemas ERP',
    description: 'Explora información centralizada con una muestra de operaciones.',
  },
  {
    id: 'integraciones',
    name: 'Integraciones',
    description: 'Simula la conexión de datos entre dos herramientas.',
  },
];
const sampleRows = [
  { id: 'DEMO-001', area: 'Ventas', status: 'Por revisar' },
  { id: 'DEMO-002', area: 'Operación', status: 'En proceso' },
  { id: 'DEMO-003', area: 'Ventas', status: 'Completada' },
];
export default function ClientDemos() {
  const [active, setActive] = useState('software');
  const [area, setArea] = useState('Todas');
  const [ran, setRan] = useState(false);
  return (
    <section className={styles.section} aria-labelledby="client-demos-title">
      <div className={styles.heading}>
        <div>
          <p>ESPACIO DE CLIENTES</p>
          <h2 id="client-demos-title">Descubre lo que podemos construir.</h2>
        </div>
        <a href="#solicitudes">Ver mis solicitudes</a>
      </div>
      <div className={styles.tabs} role="tablist" aria-label="Demostraciones disponibles">
        {demos.map((d) => (
          <button
            key={d.id}
            role="tab"
            id={`demo-tab-${d.id}`}
            aria-selected={active === d.id}
            aria-controls="client-demo-panel"
            tabIndex={active === d.id ? 0 : -1}
            onKeyDown={(event) => {
              const index = demos.findIndex((item) => item.id === active);
              const next =
                event.key === 'ArrowRight'
                  ? (index + 1) % demos.length
                  : event.key === 'ArrowLeft'
                    ? (index - 1 + demos.length) % demos.length
                    : event.key === 'Home'
                      ? 0
                      : event.key === 'End'
                        ? demos.length - 1
                        : -1;
              if (next < 0) return;
              event.preventDefault();
              setActive(demos[next].id);
              setRan(false);
              document.getElementById(`demo-tab-${demos[next].id}`)?.focus();
            }}
            onClick={() => {
              setActive(d.id);
              setRan(false);
            }}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div
        id="client-demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${active}`}
        className={styles.panel}
      >
        <span className={styles.badge}>DEMOSTRACIÓN CON DATOS FICTICIOS</span>
        <p>{demos.find((d) => d.id === active)?.description}</p>
        {active === 'software' ? (
          <ProcessDemo />
        ) : active === 'erp' ? (
          <>
            <label>
              Área
              <select value={area} onChange={(e) => setArea(e.target.value)}>
                <option>Todas</option>
                <option>Ventas</option>
                <option>Operación</option>
              </select>
            </label>
            <div className={styles.table}>
              <table>
                <caption>Operaciones de ejemplo</caption>
                <thead>
                  <tr>
                    <th>Referencia</th>
                    <th>Área</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleRows
                    .filter((r) => area === 'Todas' || r.area === area)
                    .map((r) => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.area}</td>
                        <td>{r.status}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className={styles.integration}>
            <div>
              <strong>Herramienta A</strong>
              <p>Solicitud de ejemplo</p>
            </div>
            <div>
              <strong>Herramienta B</strong>
              <p>{ran ? 'Registro de ejemplo recibido' : 'Pendiente de simular'}</p>
            </div>
            <button type="button" className="button" onClick={() => setRan(!ran)}>
              {ran ? 'Reiniciar simulación' : 'Simular conexión'}
            </button>
            <p role="status">
              {ran
                ? 'Simulación completada localmente. No se intercambiaron datos con plataformas externas.'
                : 'Explora el recorrido sin conectar cuentas ni sistemas reales.'}
            </p>
          </div>
        )}
      </div>
      <p className={styles.note}>
        Estas demostraciones ilustran posibles recorridos; no son accesos a productos contratados ni
        conectores activos de partners.
      </p>
    </section>
  );
}
