'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Send, X } from 'lucide-react';
import { assistantReply, type AssistantReply } from '@/lib/assistant';
import { requestLabels, type RequestKind } from '@/lib/sales-request';
import { offerings } from '@/lib/content';
import styles from './AssistantWidget.module.css';
import { useRouter } from 'next/navigation';
import { isSitePreview, previewFormNotice } from '@/lib/site-mode';
type Message = AssistantReply & { user?: boolean; id: number };
type Receipt = { id: string; message: string; agentName: string | null; bookingUrl: string | null };
export default function AssistantPanel({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  function close() {
    dialog.current?.close();
    onClose();
  }
  const scroll = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: 'Hola, soy el asistente virtual de Codifika. Puedo orientarte sobre nuestras soluciones, preparar una llamada o ayudarte a solicitar una propuesta.',
    },
  ]);
  const [kind, setKind] = useState<RequestKind | null>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      element?.close();
    };
  }, []);
  useEffect(() => {
    scroll.current?.scrollTo({ top: kind ? 0 : scroll.current.scrollHeight, behavior: 'instant' });
  }, [messages, kind]);
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get('message') || '').trim();
    if (!text) return;
    setMessages((previous) => [
      ...previous.slice(-18),
      { id: Date.now(), text, user: true },
      { id: Date.now() + 1, ...assistantReply(text) },
    ]);
    form.reset();
  }
  return (
    <dialog
      ref={dialog}
      className={styles.panel}
      aria-labelledby="assistant-title"
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]',
          ),
        ).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) {
          const rect = dialog.current.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            close();
        }
      }}
    >
      <div className={styles.shell}>
        <div className={styles.header}>
          <Image src="/images/codifika-symbol.webp" alt="" width={38} height={38} unoptimized />
          <div>
            <h2 id="assistant-title">Conversemos</h2>
            <p>Codifika · Asistente virtual</p>
          </div>
          <button
            type="button"
            className={styles.iconButton}
            onClick={close}
            aria-label="Cerrar asistente"
          >
            <X size={20} />
          </button>
        </div>
        <div className={styles.scroll} ref={scroll}>
          {kind ? (
            isSitePreview ? (
              <div className={styles.requestForm}>
                <button className={styles.back} type="button" onClick={() => setKind(null)}>
                  <ArrowLeft size={16} />
                  Volver a la conversación
                </button>
                <h3>{requestLabels[kind]}</h3>
                <p>{previewFormNotice}</p>
                <Link href="/contacto" onClick={close}>
                  Ver el formulario de contacto
                </Link>
              </div>
            ) : (
              <RequestForm key={kind} kind={kind} onBack={() => setKind(null)} />
            )
          ) : (
            <>
              <div
                role="log"
                aria-label="Conversación"
                aria-live="polite"
                aria-relevant="additions"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`${styles.message} ${message.user ? styles.user : ''}`}
                  >
                    <span className="sr-only">{message.user ? 'Tú: ' : 'Asistente: '}</span>
                    <p>{message.text}</p>
                    {message.search && (
                      <Link
                        href={`/soluciones?q=${encodeURIComponent(message.search)}`}
                        onClick={close}
                      >
                        Explorar en el catálogo
                      </Link>
                    )}
                    {message.action && (
                      <div className={styles.actions}>
                        <button type="button" onClick={() => setKind(message.action!)}>
                          {message.action === 'call'
                            ? 'Preparar llamada'
                            : `Solicitar ${requestLabels[message.action].toLowerCase()}`}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className={styles.actions} aria-label="Opciones del asistente">
                <button type="button" onClick={() => setKind('call')}>
                  Agendar llamada
                </button>
                <button type="button" onClick={() => setKind('proposal')}>
                  Solicitar propuesta
                </button>
                <button type="button" onClick={() => setKind('information')}>
                  Solicitar información
                </button>
              </div>
              {!isSitePreview && <p className={styles.note}>
                ¿Ya tienes cuenta?{' '}
                <Link href="/clientes/iniciar-sesion" onClick={close}>
                  Inicia sesión
                </Link>{' '}
                para consultar tus solicitudes.
              </p>}
            </>
          )}
        </div>
        {!kind && (
          <>
            <form className={styles.composer} onSubmit={send}>
              <label className="sr-only" htmlFor="assistant-message">
                Escribe tu consulta
              </label>
              <input
                id="assistant-message"
                name="message"
                placeholder="¿Qué necesitas resolver?"
                maxLength={1000}
                required
                autoComplete="off"
              />
              <button className={styles.iconButton} aria-label="Enviar consulta">
                <Send size={18} />
              </button>
            </form>
            <p className={styles.note}>
              Orientación automática. El equipo confirma alcance y disponibilidad.
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}

function RequestForm({ kind, onBack }: { kind: RequestKind; onBack: () => void }) {
  const router = useRouter();
  const [agents, setAgents] = useState<{ id: string; name: string }[]>([]);
  const [agentsLoaded, setAgentsLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const submission = useRef<string>('');
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    const controller = new AbortController();
    fetch('/api/agentes', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : { agents: [] }))
      .then((data) => {
        setAgents(data.agents);
        setAgentsLoaded(true);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    submission.current ||= crypto.randomUUID();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch('/api/solicitudes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, kind, submissionId: submission.current }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'No pudimos guardar la solicitud.');
        if (response.status === 409) submission.current = '';
      } else {
        setReceipt(data);
        router.refresh();
      }
    } catch {
      setError('No pudimos conectar. Inténtalo de nuevo o escribe a comercial@codifika.net.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button className={styles.back} type="button" onClick={onBack}>
        <ArrowLeft size={16} />
        Volver a la conversación
      </button>
      {receipt ? (
        <div className={styles.receipt} role="status">
          <h3>Solicitud recibida</h3>
          <p>{receipt.message}</p>
          {receipt.agentName && (
            <p>
              Agente: <strong>{receipt.agentName}</strong>
            </p>
          )}
          <p className={styles.reference}>Referencia: {receipt.id}</p>
          {kind === 'call' && receipt.bookingUrl && (
            <>
              <a href={receipt.bookingUrl} target="_blank" rel="noopener noreferrer">
                Elegir horario en la agenda ↗
              </a>
              <p>
                La reserva se confirma en la agenda del agente. Abrir el enlace no confirma la
                llamada.
              </p>
            </>
          )}
          <p>
            Si enviaste esta solicitud con tu sesión iniciada, aparecerá en{' '}
            <Link href="/cuenta">tu cuenta</Link>.
          </p>
        </div>
      ) : (
        <form className={styles.requestForm} onSubmit={submit}>
          <h3 ref={heading} tabIndex={-1}>
            {kind === 'call'
              ? 'Preparemos tu llamada'
              : `Solicitar ${requestLabels[kind].toLowerCase()}`}
          </h3>
          <p>
            {kind === 'call'
              ? 'Cuéntanos qué quieres conversar. El horario quedará pendiente de reserva o confirmación.'
              : 'Comparte tu contexto para que el equipo pueda dar seguimiento.'}
          </p>
          <label>
            Nombre
            <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
          </label>
          <label>
            Correo de contacto
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Empresa (opcional)
            <input name="company" autoComplete="organization" maxLength={120} />
          </label>
          <label>
            Solución de interés
            <select name="solution">
              <option value="">Quiero orientación</option>
              {offerings.map((item) => (
                <option key={item.slug}>{item.name}</option>
              ))}
            </select>
          </label>
          <label>
            Agente
            <select name="agentId">
              <option value="">Asignación automática</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>
          </label>
          <p>
            {agents.length
              ? 'La opción automática elige un agente habilitado con menor carga. Si tiene una agenda configurada, podrás elegir horario después.'
              : agentsLoaded
                ? 'Aún no hay agentes habilitados. Guardaremos tu solicitud pendiente de asignación.'
                : 'Puedes enviar la solicitud aunque no se haya podido consultar la lista de agentes.'}
          </p>
          <label>
            {kind === 'call' ? '¿Qué te gustaría conversar?' : 'Cuéntanos qué necesitas'}
            <textarea name="message" rows={3} required minLength={15} maxLength={3000} />
          </label>
          <div className="honeypot" aria-hidden="true">
            <label>
              Sitio web
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className={styles.consent}>
            <input type="checkbox" name="consent" value="yes" required />
            <span>
              Autorizo el contacto para atender esta solicitud. He leído la{' '}
              <Link href="/privacidad">información de privacidad</Link>.
            </span>
          </label>
          <button className="button" disabled={busy}>
            {busy ? 'Guardando…' : 'Enviar solicitud'}
          </button>
          <p role="status" className={styles.status}>
            {error}
          </p>
        </form>
      )}
    </>
  );
}
