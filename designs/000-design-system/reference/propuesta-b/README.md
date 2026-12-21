# Portafolio · Propuesta B

Versión navegable de la Propuesta B del lienzo de diseño: el portafolio se comporta como un sistema backend funcionando.

## Ejecutar

```bash
bun install      # o npm install
bun run dev      # http://localhost:4321
bun run build    # genera dist/
bun run preview  # sirve dist/
```

## Qué incluye

- **Hero** con secuencia de carga (el nombre sube palabra por palabra, la foto se revela) y una **consola de API interactiva**: pestañas `GET /perfil`, `/stack`, `/proyectos` o escribe una ruta (`/experiencia`, `/contacto`, cualquier otra da 404). La foto se inclina en 3D al mover el cursor.
- **Arquitectura 3D de DentissaApp** con Three.js: los servicios se levantan al entrar en pantalla, las conexiones se dibujan y por ellas viajan peticiones. Pasa el cursor o toca un servicio para ver qué hace. Se carga solo cuando te acercas (no pesa en la carga inicial), gira a vertical en teléfonos y cae a un diagrama plano sin WebGL.
- **Demo de Refacciones Tortilleras**: el chat se reproduce al verlo (escritura, llamadas a las herramientas MCP, propuesta de precios) y los botones Aprobar / Rechazar funcionan. Productos y precios son de ejemplo.
- **Tabla de stack interactiva**: pasar por una tecnología ilumina los proyectos donde se usó, y viceversa.
- **Línea de tiempo** que se "carga" con el scroll.
- **Paleta de comandos** con `Ctrl K` / `⌘K`, **barra de estado** fija con hora local, **copiar correo** con aviso.
- **Casos de estudio** en `/proyectos/dentissaapp/` y `/proyectos/refacciones/`, con transición animada del título (View Transitions).
- **CV** imprimible en `/cv/` (botón "Guardar como PDF") y **404** con estilo de respuesta de API.
- **Carga diferida**: al abrir solo se descargan unos 200 KB (HTML, CSS, fuentes, foto y scripts pequeños). La escena 3D (Three.js, ~537 KB) se descarga al acercarte a Proyectos, con un aviso de carga; las secciones de abajo no se dibujan hasta acercarte (`content-visibility`); el chat, la línea de tiempo y el 3D arrancan solo al verlos y el 3D se pausa fuera de pantalla; los casos de estudio se precargan al pasar el cursor por su enlace.
- Respeta `prefers-reduced-motion`, navegable con teclado y adaptable a teléfono.

- **Videos reales** de DentissaApp (en Docker) y de Refacciones (producción) en `public/media/`, dentro de un marco de navegador (`src/components/ProjectVideo.astro`). Se descargan al acercarte y se pausan fuera de pantalla.

## Dónde cambiar cosas

- Textos y datos: `src/data/profile.ts` (sale de `docs/cv.md` del proyecto original).
- Colores y tipografía: `src/styles/global.css`.
- Nodos y conexiones del 3D: `src/components/Architecture.astro`; la escena: `src/scripts/architecture3d.ts`.
- Respuestas de la consola: script de `src/components/Hero.astro`.
- Capturas de los casos de estudio: reemplaza los espacios marcados en `src/pages/proyectos/[slug].astro` con imágenes en `public/`.

## Pendiente

- Versión en inglés (el sitio original tiene `/en/`).
- Foto en mayor resolución (la actual es de 400×400).
