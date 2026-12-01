# Sopetrán Stereo

Sitio Next.js con noticias, programación y ajustes de portada administrables desde `/admin`. La señal predeterminada es la publicada por [Sopetrán Stereo](https://www.sopetranstereo.com/); también se puede cambiar desde el panel. El navegador requiere una interacción del usuario para comenzar la reproducción.

Sin `DATABASE_URL` se muestran noticias de ejemplo con fuentes, una programación ficticia y personajes e historias ilustrativos. Con base de datos configurada, las noticias se consultan exclusivamente en ella. Los ejemplos se pueden cargar explícitamente con el comando de semilla descrito abajo. Las imágenes generadas y los contenidos de ejemplo deben revisarse antes de publicar.

## Desarrollo local

1. `npm ci` y `npm run dev` para ver la página en http://localhost:3000.
2. Para habilitar administración, copia `.env.example` a `.env.local`; configura `DATABASE_URL`, `ADMIN_USERNAME` y `ADMIN_SESSION_SECRET` (mínimo 32 caracteres aleatorios). Genera el secreto con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
3. Ejecuta `node scripts/hash-password.mjs` y copia la línea que muestra a `.env.local`, conservando las barras invertidas para los signos `$`.
4. Ejecuta `node --env-file=.env.local scripts/init-db.mjs`, reinicia el servidor y entra en `/admin/ingresar`. Opcionalmente, carga ejemplos con `node --env-file=.env.local scripts/seed-demo.mjs`.

## Docker con PostgreSQL existente

Se requiere Docker Compose 2.30 o posterior por el formato `raw` del archivo de entorno. No se crea un contenedor PostgreSQL ni se inicia ninguna migración automáticamente. La aplicación usa exclusivamente el esquema `sopetran_stereo`; el usuario de PostgreSQL necesita permisos para crear y usar ese esquema. Hacer copia de seguridad y probar primero en una base no productiva.

1. Copia `.env.docker.example` a `.env.docker`. Configura las credenciales, el secreto y la URL de PostgreSQL. En el host utiliza el nombre del servicio o contenedor accesible desde la red Docker, no `localhost`; codifica los caracteres especiales de usuario y contraseña en la URL.
2. Ejecuta `node scripts/hash-password.mjs --docker` y copia la línea sin modificar a `.env.docker`. El formato `raw` conserva los signos `$`. Mantén el archivo privado y fuera de Git.
3. Define en la terminal `SOPETRAN_DB_NETWORK` con el nombre de la red Docker existente compartida con PostgreSQL. Opcionalmente define `SOPETRAN_PORT` (por defecto 3010). Por ejemplo, en Linux: `export SOPETRAN_DB_NETWORK=nombre_de_red`.
4. Construye con `docker compose build`, prepara el esquema con `docker compose run --rm sopetran-web node scripts/init-db.mjs` y, si quieres los ejemplos, ejecuta `docker compose run --rm sopetran-web node scripts/seed-demo.mjs`. La semilla no reemplaza noticias con el mismo slug.
5. Inicia con `docker compose up -d`. El puerto se vincula a `127.0.0.1`; configura un proxy inverso con HTTPS para acceso público. Si el proxy está en una red Docker compartida, puede usar `sopetran-web:3000`.

El panel usa una cuenta configurada en el servidor, una sesión HttpOnly y límite de intentos. El menú y algunos detalles gráficos no son administrables; las imágenes se indican por URL HTTPS o mediante las ilustraciones locales de ejemplo, sin carga de archivos. No hay credenciales ni servicios de producción configurados en el repositorio.

## Actualización continua con systemd

La carpeta `deploy/` contiene un servicio y un temporizador para un servidor Linux con systemd y Docker Compose. El servidor consulta `main` cada dos minutos, construye la imagen antes de reemplazar el contenedor y guarda la revisión desplegada solo después de completar el proceso. Se usa un checkout dedicado en `/opt/sopetran-stereo/app`; nunca se sobrescriben cambios locales de archivos versionados. Si falla la construcción, el contenedor anterior sigue en ejecución. El usuario de PostgreSQL debe tener permiso para aplicar cambios no destructivos al esquema de la aplicación.

La instalación requiere configurar `.env` con `SOPETRAN_DB_NETWORK` y `.env.docker` con las credenciales, verificar el proxy y la red existentes y ejecutar una primera actualización manual. Solo entonces se copian las unidades a `/etc/systemd/system/`, se ejecuta `systemctl daemon-reload` y se activa `sopetran-stereo-deploy.timer`. El temporizador no inserta automáticamente las noticias de ejemplo. Revisa registros con `journalctl -u sopetran-stereo-deploy.service` y el estado con `systemctl status sopetran-stereo-deploy.timer`.

## SEO e indexación

El sitio publica `robots.txt`, un sitemap dinámico (`/sitemap.xml`), metadatos canónicos y de redes sociales, y datos estructurados de la emisora y de las noticias publicadas. Las noticias marcadas como ejemplo llevan `noindex` y no se incluyen en el sitemap; el panel de administración también lleva `noindex`. El sitemap contiene las historias y páginas públicas y no incluye borradores. Si la base de datos configurada no responde, el sitemap devuelve un error en lugar de anunciar una lista incompleta de noticias.

`SITE_URL` define el origen canónico y por defecto es `https://sopetranstereo.stereoface.online`. Si cambia el dominio público, actualiza esta variable en el entorno de ejecución y reinicia la aplicación. `GOOGLE_SITE_VERIFICATION` es opcional para una etiqueta de verificación de Search Console. Después de verificar la propiedad del dominio en Google Search Console, envía el sitemap. Su inclusión no garantiza indexación ni posiciones en resultados.
