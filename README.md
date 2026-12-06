# Codifika · Web de prueba

Web corporativa independiente para revisión del cliente. Next.js, React y TypeScript; exportación estática para Cloudflare Pages.

Incluye Inicio, Nosotros, catálogo y fichas de productos, servicios, partners, recursos, demostración y contacto. Conserva imágenes, animaciones y navegación. Los formularios indican que el envío está deshabilitado. El asistente orienta localmente; no reserva llamadas ni registra solicitudes. No incluye portal de asesores, cuentas, APIs de negocio, bases de datos ni credenciales. La indexación está desactivada.

## Desarrollo y validación

Node.js 22.18 o superior.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run security:scan
```

En Windows usar `npm.cmd`. `out/` contiene el sitio compilado y no se guarda en Git. Las pruebas y el escaneo no necesitan datos privados. Los originales y variantes optimizadas de los recursos públicos se conservan; su procedencia está en `ASSETS.md` y las licencias dentro de `public/`.

## Cloudflare Pages desde GitHub

El proyecto de revisión existente es **stagecodifika**, conectado a `main` de este repositorio. Su dirección es **https://stagecodifika.pages.dev**. Cuando la integración automática esté activa, cada push a `main` inicia un build; consulta su resultado en Workers & Pages → stagecodifika → Deployments. Para actualizar esta prueba no hace falta crear otra aplicación ni cargar la carpeta manualmente.

1. Workers & Pages → crear aplicación → Pages → importar repositorio Git.
2. Repositorio `javividalm11/codifikatech`, rama `main`, raíz `/`.
3. Preset Next.js (Static HTML Export), comando **`npm run build`**, salida **`out`**.
4. Node.js 22.18 o superior. No configurar credenciales de correo, autenticación o bases de datos.

Cloudflare proporciona `CF_PAGES_URL` durante el build; se utiliza para las URLs de metadata y sitemap. Para otro host definir `NEXT_PUBLIC_SITE_URL` antes de compilar. El proyecto genera un subdominio `*.pages.dev`; no requiere modificar el DNS del sitio productivo.

`public/_headers` añade los encabezados de seguridad y `X-Robots-Tag: noindex, nofollow`. `public/_redirects` conserva alias de productos, soluciones y URLs anteriores. Los componentes de redirección también cubren la navegación interna de Next.js y muestran un enlace si JavaScript está desactivado.

El build normaliza los nombres de los archivos de navegación que Next.js puede exportar incorrectamente en Windows ([incidencia del framework](https://github.com/vercel/next.js/issues/92339)). En Linux conserva los archivos que ya tienen el nombre correcto.

Esta copia es para revisión visual y de navegación. Para activar envíos, cuentas o seguimiento se requiere una integración de backend independiente; no basta con quitar los avisos de prueba.

## Revisión del 05/12/2026

Navbar en una sola fila, menú «Productos» unificado con Partners independiente, apertura y cambio de contenido animados; logos del portafolio de mayor calidad e imágenes proporcionadas en las filas. Las fichas de servicios usan imágenes distintas por servicio. Nosotros incorpora partículas que forman la marca y el nombre, y tarjetas de servicios con desplazamiento lateral. Las referencias incluyen sus descripciones y el PDF corporativo se puede leer dentro de la web, conservando la apertura independiente y descarga. El visor nativo depende de las capacidades del navegador.

Documentación: [Cloudflare Pages para Next.js estático](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
