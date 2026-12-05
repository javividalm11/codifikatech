'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ConnectionDemo.module.css';
export default function ConnectionDemo() {
  const [connected, setConnected] = useState(true);
  return (
    <section className="connection-section">
      <div className="container connection-layout">
        <div>
          <h2>
            Las herramientas suman.
            <br />
            <span className="blue-text">Conectadas, hacen más.</span>
          </h2>
          <p className="connection-lead">
            Una venta, una operación y un equipo comparten información. La integración puede dar
            continuidad a ese recorrido.
          </p>
          <div
            className="connection-toggle"
            role="group"
            aria-label="Comparar escenarios de operación"
          >
            <button aria-pressed={!connected} onClick={() => setConnected(false)}>
              Procesos aislados
            </button>
            <button aria-pressed={connected} onClick={() => setConnected(true)}>
              Operación conectada
            </button>
          </div>
          <p className="connection-description" role="status">
            {connected
              ? 'Las plataformas intercambian información a través de integraciones definidas según tus procesos.'
              : 'La información permanece en herramientas separadas y requiere pasos manuales entre equipos.'}
          </p>
          <Link href="/servicios/integraciones" className="text-link">
            Diseñemos tus conexiones
          </Link>
          <Link href="/demo" className="connection-demo-link">
            Explorar un proceso paso a paso
          </Link>
        </div>
        <div
          className={`connection-diagram ${connected ? 'is-connected' : 'is-isolated'}`}
          aria-label={
            connected ? 'Ejemplo de plataformas conectadas' : 'Ejemplo de herramientas aisladas'
          }
        >
          <p className="diagram-caption">EJEMPLO CONCEPTUAL DE OPERACIÓN</p>
          <div className="diagram-hub">
            <Image
              className={styles.hubIcon}
              src={`/images/connection-icons/${connected ? 'integraciones' : 'sin-conexion'}.webp`}
              alt=""
              width={64}
              height={64}
              sizes="(max-width:760px) 58px, 64px"
            />
            <span>{connected ? 'Integraciones' : 'Sin conexión'}</span>
          </div>
          <div className="diagram-spokes" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="diagram-nodes">
            {[
              { name: 'Ventas', system: connected ? 'CRM' : 'Hoja de cálculo', image: 'ventas' },
              {
                name: 'Operación',
                system: connected ? 'ERP' : 'Registro manual',
                image: 'operacion',
              },
              {
                name: 'Personas',
                system: connected ? 'RR. HH.' : 'Datos dispersos',
                image: 'personas',
              },
            ].map((x) => (
              <div className="diagram-node" key={x.name}>
                <Image
                  className={styles.nodeIcon}
                  src={`/images/connection-icons/${x.image}.webp`}
                  alt=""
                  width={60}
                  height={60}
                  sizes="(max-width:760px) 52px, 60px"
                />
                <strong>{x.name}</strong>
                <span>{x.system}</span>
                {connected && <Check className="node-check" size={14} aria-hidden="true" />}
              </div>
            ))}
          </div>
          <p className="diagram-note">
            {connected
              ? 'Personas, procesos y datos en un mismo recorrido.'
              : 'Herramientas que funcionan por separado.'}
          </p>
        </div>
      </div>
    </section>
  );
}
