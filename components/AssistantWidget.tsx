'use client';
import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageSquare, X } from 'lucide-react';
import styles from './AssistantWidget.module.css';
const AssistantPanel = dynamic(() => import('./AssistantPanel'), { ssr: false });
export default function AssistantWidget() {
  const path = usePathname();
  return <Widget key={path} />;
}
function Widget() {
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={styles.launcher}
        onClick={() => setOpen(!open)}
        aria-label={
          open
            ? '¿Conversamos? Cerrar asistente de Codifika'
            : '¿Conversamos? Abrir asistente de Codifika'
        }
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
        <span>¿Conversamos?</span>
      </button>
      {open && <AssistantPanel onClose={close} />}
    </>
  );
}
