// Only the separate public preview sets this flag at build time.
export const isSitePreview = process.env.NEXT_PUBLIC_SITE_PREVIEW === 'true';
export const previewFormNotice =
  'Versión de prueba: el envío está deshabilitado. Los datos no se guardan ni se envían.';
