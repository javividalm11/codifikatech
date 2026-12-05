export type AssistantReply = {
  text: string;
  action?: 'call' | 'proposal' | 'information';
  search?: string;
};
function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
export function assistantReply(message: string): AssistantReply {
  const value = normalize(message);
  if (/\b(agendar|agenda|llamada|reunion|cita|calendly|booking)\b/.test(value))
    return {
      text: 'Podemos preparar una llamada. Elige un agente habilitado o deja que el sistema lo asigne según su carga. El horario se confirma en su agenda.',
      action: 'call',
    };
  if (/\b(propuesta|cotiza\w*|presupuesto|precio\w*|costo\w*)\b/.test(value))
    return {
      text: 'El alcance y el precio se definen según tu proyecto. Cuéntanos qué necesitas para solicitar una propuesta.',
      action: 'proposal',
    };
  if (/\b(hola|buenas|saludos|gracias)\b/.test(value))
    return {
      text: 'Hola. Puedo orientarte sobre servicios y partners de Codifika, preparar una llamada o registrar una solicitud. ¿Qué quieres resolver?',
    };
  const offering = offerings.find(
    (item) => value.includes(normalize(item.name)) || value.includes(item.slug),
  );
  if (offering) return { text: offering.intro, search: offering.name };
  const matches = [
    [/\b(erp|gestion empresarial)\b/, 'Sistemas ERP'],
    [/\b(tienda|ecommerce|e-commerce|comercio)\b/, 'E-commerce'],
    [/\b(web|pagina\w*|sitio)\b/, 'Páginas web'],
    [/\b(app\w*|movil\w*)\b/, 'Apps móviles'],
    [/\b(software|desarrollo|medida)\b/, 'Software a la medida'],
  ] as const;
  for (const [pattern, search] of matches)
    if (pattern.test(value))
      return {
        text: `Puedes explorar ${search} en el catálogo o solicitar información para revisar tu contexto con el equipo.`,
        search,
      };
  return {
    text: 'Puedo ayudarte a encontrar una solución en el catálogo o registrar tu consulta para el equipo. También puedes solicitar una propuesta o preparar una llamada.',
    action: 'information',
  };
}
import { offerings } from './content';
