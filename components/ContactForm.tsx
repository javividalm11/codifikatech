'use client';
import { useState, type FormEvent } from 'react';
import { useLocationSearch } from '@/lib/client-state';
import Link from 'next/link';
import { contactSolutions, isContactSolution } from '@/lib/commercial-topics';
import { isSitePreview, previewFormNotice } from '@/lib/site-mode';
export default function ContactForm() {
  const [selection, setSolution] = useState<string | null>(null);
  const search = useLocationSearch();
  const requested = new URLSearchParams(search).get('solucion');
  const solution = selection ?? (requested && isContactSolution(requested) ? requested : '');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSitePreview) {
      setStatus(previewFormNotice);
      return;
    }
    setBusy(true);
    setSuccess(false);
    setStatus('');
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      setStatus(data.message);
      if (response.ok) {
        form.reset();
        setSolution('');
        setSuccess(true);
      }
    } catch {
      setStatus('No pudimos conectar. Inténtalo de nuevo o escribe a comercial@codifika.net.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="contact-form">
      <h2>Cuéntanos qué quieres resolver.</h2>
      {isSitePreview && <p className="form-help">{previewFormNotice}</p>}
      <div className="form-row">
        <label>
          Nombre
          <input name="name" autoComplete="name" required minLength={2} maxLength={100} />
        </label>
        <label>
          <span className="field-label">
            Empresa <small>(opcional)</small>
          </span>
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
      </div>
      <label>
        Correo de contacto
        <input name="email" type="email" autoComplete="email" required maxLength={254} />
      </label>
      <label>
        ¿Qué solución te interesa?
        <select name="solution" value={solution} onChange={(e) => setSolution(e.target.value)}>
          <option value="">Quiero orientación</option>
          {contactSolutions.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label>
        Tu proyecto
        <textarea
          name="message"
          required
          minLength={15}
          maxLength={3000}
          rows={4}
          placeholder="Cuéntanos sobre tu operación, el reto y lo que te gustaría lograr."
        />
      </label>
      <div className="honeypot" aria-hidden="true">
        <label>
          Sitio web
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required value="yes" />
        <span>
          Autorizo el contacto para atender esta solicitud. He leído la{' '}
          <Link href="/privacidad">información de privacidad</Link>.
        </span>
      </label>
      <button className="button" disabled={busy || isSitePreview}>
        {isSitePreview ? 'Envío deshabilitado en la prueba' : busy ? 'Enviando…' : 'Enviar solicitud'}
      </button>
      <p
        className={success ? 'form-status success' : 'form-status'}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
      <p className="form-help">
        También puedes <a href="mailto:comercial@codifika.net">escribir directamente por correo</a>.
      </p>
    </form>
  );
}
