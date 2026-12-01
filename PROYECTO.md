# Sopetrán Stereo

Propuesta inicial de portada en Next.js.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. La portada utiliza la imagen proporcionada como referencia visual temporal; debe sustituirse por una composición con fotografías autorizadas antes de publicar. Para activar la radio, define `NEXT_PUBLIC_RADIO_STREAM_URL` en `.env.local` con una URL HTTPS de transmisión compatible con el navegador y reinicia el servidor. Sin ella, el reproductor indica que está pendiente. Los contenidos editoriales y enlaces de contacto requieren información real antes de publicar.

`public/hero-iglesia.png` es una ilustración generada a partir de la maqueta y las referencias fotográficas aportadas para representar la fachada de la iglesia; no es una fotografía documental.

Las imágenes `portada-collage.png`, `cultura-ilustracion.png` y `mangos-ilustracion.png` son ilustraciones generadas para esta propuesta; el texto y los controles de la portada y las tarjetas se representan como elementos HTML independientes. Sustituir las ilustraciones y las noticias de ejemplo por materiales y contenidos autorizados antes de publicar.

`montanas-recorte.png` y `persona-artesana.png` son ilustraciones generadas para la franja de personas. Rosa es un personaje de ejemplo, no un testimonio real.

`montanas-continuas.png` es una silueta ilustrativa generada con fondo transparente y acento rojo para integrar el borde de la franja con su fondo oscuro.

## Noticias y administración

El panel `/admin` permite crear, editar, publicar y eliminar noticias; cambiar textos e imágenes principales de portada; configurar la URL de transmisión, la programación y el número de WhatsApp; y editar hasta cinco personas destacadas. Las noticias solo aparecen públicamente cuando están publicadas. Las fotografías se proporcionan mediante una URL HTTPS autorizada; todavía no hay carga de archivos. Los enlaces del menú y algunos detalles gráficos aún no son administrables desde el panel.

1. Crea una base PostgreSQL para este proyecto y copia `.env.example` a `.env.local`.
2. Configura `DATABASE_URL` con la conexión PostgreSQL, `ADMIN_USERNAME` con el usuario deseado y `ADMIN_SESSION_SECRET` con un secreto aleatorio de al menos 32 caracteres. Puedes generar el secreto localmente con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. No compartas estos valores ni subas `.env.local` al repositorio.
3. Ejecuta `node scripts/hash-password.mjs`, introduce una contraseña larga y copia la línea que muestra a `.env.local`. Conserva las barras invertidas: Next.js las necesita para los signos `$` del hash. No compartas la contraseña ni el hash.
4. Ejecuta `node --env-file=.env.local scripts/init-db.mjs` para crear las tablas sin borrar datos existentes. Reinicia `npm run dev` y entra a `/admin/ingresar`.

El panel utiliza una sola cuenta configurada en el servidor, sesión HttpOnly de ocho horas y un límite global de cinco intentos por ventana de 15 minutos. Para despliegue público se necesita HTTPS, copias de seguridad, protección adicional de acceso/rate limiting en la infraestructura y revisión de seguridad. Cambiar el secreto invalida las sesiones. No se ha configurado ningún servicio de base de datos ni credenciales de producción en este repositorio.
