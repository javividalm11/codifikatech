export type Contact = {
  name: string;
  company: string;
  email: string;
  solution: string;
  message: string;
  consent: string;
  website: string;
};
export function validateContact(
  body: unknown,
): { ok: true; data: Contact } | { ok: false; message: string } {
  if (!body || typeof body !== 'object') return { ok: false, message: 'Solicitud inválida.' };
  const raw = body as Record<string, unknown>;
  const keys = ['name', 'company', 'email', 'solution', 'message', 'consent', 'website'] as const;
  const data = {} as Contact;
  for (const key of keys) {
    if (raw[key] !== undefined && typeof raw[key] !== 'string')
      return { ok: false, message: 'Formato de campos inválido.' };
    data[key] = ((raw[key] as string) || '').trim();
  }
  if (
    data.name.length < 2 ||
    data.name.length > 100 ||
    data.company.length > 120 ||
    data.email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(data.email) ||
    /[\r\n]/.test(data.email) ||
    data.message.length < 15 ||
    data.message.length > 3000 ||
    data.solution.length > 150 ||
    data.website.length > 200 ||
    data.consent !== 'yes'
  )
    return {
      ok: false,
      message:
        'Revisa los campos y autoriza el contacto. El mensaje debe tener entre 15 y 3,000 caracteres.',
    };
  return { ok: true, data };
}
