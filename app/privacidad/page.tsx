import { Breadcrumb } from '@/components/Common';
export const metadata = {
  title: 'Información de privacidad',
  robots: { index: false, follow: false },
  alternates: { canonical: '/privacidad' },
};
export default function Page() {
  return (
    <>
      <Breadcrumb items={[{ name: 'Información de privacidad' }]} />
      <article className="container legal">
        <p className="eyebrow">INFORMACIÓN DEL SITIO</p>
        <h1>Información de privacidad</h1>
        <div className="notice">
          <p>
            Esta página es un borrador operativo pendiente de revisión y aprobación por Codifika. No
            constituye el aviso de privacidad integral requerido para producción.
          </p>
        </div>
        <h2>Datos de la solicitud</h2>
        <p>
          El formulario solicita nombre, correo, empresa opcional, solución de interés y un mensaje
          para atender una consulta comercial. Evita incluir datos sensibles o credenciales.
        </p>
        <h2>Finalidad</h2>
        <p>
          La finalidad prevista es responder la solicitud y dar seguimiento a la conversación
          comercial. No se cargan herramientas de publicidad ni de analítica de terceros en esta
          versión.
        </p>
        <h2>Cuenta de cliente y asistente</h2>
        <p>
          El acceso de clientes guarda nombre, correo, contraseña protegida mediante un hash y una
          sesión en una cookie de primera parte. Las solicitudes enviadas desde el asistente se
          guardan en el servidor con su tipo, mensaje, solución de interés, autorización de contacto
          y agente asignado cuando exista. Solo se vinculan a una cuenta si se envían con su sesión
          iniciada. El historial de conversación del asistente permanece en memoria del navegador
          y se descarta al cerrar el widget; no se envía a un proveedor de inteligencia artificial.
        </p>
        <p>
          Las agendas externas se abren únicamente al seleccionar su enlace y aplican sus propias
          condiciones. Una solicitud de llamada no equivale a una reserva confirmada. En desarrollo
          se deben usar datos de prueba; la verificación y recuperación por correo requieren un
          proveedor configurado antes de habilitar cuentas en un entorno público.
        </p>
        <h2>Canal de contacto</h2>
        <p>
          Puedes escribir a comercial@codifika.net para consultas sobre tu información. Antes de
          habilitar el formulario en producción deben confirmarse la razón social, domicilio,
          responsable, mecanismo de derechos ARCO, conservación, encargados y transferencias.
        </p>
        <h2>Estado de publicación</h2>
        <p>
          El formulario de contacto conserva su receptor configurable. El asistente guarda las
          solicitudes localmente, sin envío externo automático configurado. Antes de producción,
          Codifika debe definir la conservación y eliminación de cuentas y solicitudes, los accesos
          de operación y los proveedores de correo y agenda. La política definitiva debe describir
          estos tratamientos reales y quedar aprobada.
        </p>
      </article>
    </>
  );
}
