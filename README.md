# Sopetrán Stereo

### Nuestra tierra. Nuestra gente. Nuestra radio.

Una experiencia digital para **Sopetrán Stereo 105.4 FM**, emisora comunitaria de Sopetrán, Antioquia. El proyecto reúne la señal en vivo, las noticias y las historias de la región en una plataforma inspirada en la identidad, los colores y la vida del municipio.

[Escuchar la emisora](https://sopetranstereo.stereoface.online/) · [Documentación técnica](PROYECTO.md)

---

## Una radio que nos conecta

- **Radio en vivo:** reproducción, pausa y control de volumen. La señal continúa al navegar entre las páginas del sitio.
- **Programación:** una ventana interactiva para explorar la parrilla con vistas de día, semana y mes.
- **Sopetrán al día:** noticias con búsqueda, filtros y páginas para leer cada historia.
- **Nuestra tierra:** un recorrido por lugares y paisajes del municipio.
- **Nuestra gente:** perfiles e historias de personas vinculadas a Sopetrán.
- **Servicios y comunidad:** cultura, servicio social, propuestas comerciales y la historia de la Corporación Ecológica La Sopetrana.
- **Panel de administración:** gestión de noticias, contenidos, programación, imágenes mediante URL y datos de contacto.

La interfaz se adapta a móviles y escritorio, incluye detalles animados y respeta la preferencia de movimiento reducido del dispositivo.

## Construido con

| Tecnología | Uso |
| --- | --- |
| **Next.js y React** | Aplicación web y navegación |
| **TypeScript y CSS** | Componentes, estilos y animaciones |
| **PostgreSQL** | Noticias, configuración y contenido administrable |
| **Docker Compose** | Empaquetado y ejecución de la aplicación |

## Primeros pasos

Se requiere Node.js y npm. Para iniciar el proyecto en desarrollo:

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Sin una base de datos configurada, el sitio muestra contenido de ejemplo; la programación ficticia y los personajes ilustrativos están identificados como tales.

Para habilitar el panel en `/admin/ingresar`, configurar PostgreSQL y preparar el entorno, consulta [PROYECTO.md](PROYECTO.md). Las credenciales y los archivos de entorno son privados y no deben incluirse en el repositorio.

## Estructura del proyecto

```text
app/       Páginas, componentes, reproductor y administración
lib/       Acceso a datos, autenticación y contenidos
public/    Imágenes y recursos visuales
data/      Noticias de ejemplo
db/        Esquema PostgreSQL de la aplicación
scripts/   Preparación de base de datos y utilidades
deploy/    Herramientas de actualización en servidor
```

## Contenido y créditos

Las noticias de ejemplo enlazan a sus fuentes y sirven como punto de partida editorial. Los horarios de ejemplo no representan la parrilla confirmada de la emisora. Las fotografías y otros materiales de terceros deben contar con la autorización correspondiente antes de su publicación definitiva.

**Desarrollado por Steven Jocz.**
