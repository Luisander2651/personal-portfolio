# Guía técnica

Cómo está hecho el sistema en general. Los specs citan sus secciones.

## 1. Stack

- **Astro 7** en modo estático (`output: 'static'`), con componentes `.astro`. Es la única dependencia de producción.
- **TypeScript** en modo `strict` y **Bun** como gestor de paquetes y runtime.
- **Vitest** y `astro check` para pruebas y tipos.
- **CSS nativo** con tokens propios; fuentes Geist y Geist Mono autoalojadas por Astro.
- **Vercel** para publicar y **GitHub Actions** para la integración continua.

## 2. Estructura del código

| Carpeta | Qué va |
| ------- | ------ |
| `src/pages/` | Rutas: `/`, `/en/`, 404, `robots.txt` y `sitemap.xml` |
| `src/layouts/` | Documento HTML, cabecera y fuentes |
| `src/components/` | Secciones y piezas de interfaz, con estilos y scripts propios |
| `src/lib/` | Funciones puras y textos de interfaz (`i18n.ts`) |
| `src/content/` | Entradas en español y, en `en/`, en inglés; esquemas en `schemas.ts` |
| `src/styles/` | `tokens.css` y `base.css` |
| `public/` | Iconos del sitio e imágenes Open Graph |
| `tests/` | Pruebas, con las mismas carpetas que `src/` |
| `designs/` | Sistema de diseño y diseño de cada pantalla |
| `specs/`, `plans/` | Historial: specs y planes 001–015 |

## 3. Reglas técnicas

Las fija `docs/constitution.md`, que manda sobre este documento. En resumen:

- Bun siempre; nunca npm, yarn ni pnpm. Una dependencia nueva se justifica en el spec.
- Cero JavaScript por defecto. El de cada home no pasa del presupuesto que fija su prueba (`tests/components/site-nav-script.test.ts`).
- Ningún dato personal ni profesional dentro de componentes: sale de las colecciones.
- Los estilos usan solo tokens; `tokens.css` es igual a las tablas de `designs/000-design-system/design.md`.
- Animaciones: CSS → View Transitions → Web Animations API → Motion, siempre con versión `prefers-reduced-motion`.
- Código, identificadores y commits en inglés; documentación en español.

## 4. Modelo de datos

Colecciones validadas con `src/content/schemas.ts`; cada una existe en español y en inglés.

| Colección | Campos principales |
| --------- | ------------------ |
| `profile` | Nombre, rol, ubicación, contacto, resumen, idiomas, stack destacado, experiencia práctica y enfoque |
| `skills` | Categoría, orden, presentación (`icons`, `tags`, `text`) e ítems |
| `projects` | Nombre, orden, estado, destacado y stack; el cuerpo son los logros |
| `experience` | Empresa, puesto, orden, periodo y duración opcional; el cuerpo son los logros |
| `education` | Titulación, especialidad (opcional), institución, estado, orden y años |

## 5. Pruebas

`bun run test` corre Vitest una vez; `bun run build` revisa tipos y genera el sitio. Hay pruebas de funciones, esquemas, HTML de componentes, estilos, documentos y sitio generado. `tests/content/` exige que el contenido coincida con los dos CV. Lo visual se revisa a mano en Chrome.

## 6. Entornos y límites

Local, vista previa de Vercel por PR y producción. Detalle en [deployment.md](deployment.md) y [deploy.md](deploy.md). No hay variables de entorno.

## 7. Cómo documentar mientras se programa

- `docs/decisiones.md`: toda decisión de negocio o arquitectura, con número y fecha.
- `docs/progreso.md`: qué se hizo y qué sigue, al cerrar cada sesión.
- `docs/specs/` y `docs/fixes/`: un documento por spec o fix, con su índice en `LEEME.md`.
- `docs/arquitectura.md`: se actualiza en el mismo PR que mueve un límite o agrega un componente.
- `docs/seguridad.md`: amenazas, herramientas, riesgos aceptados y pendientes.
- `docs/deploy.md` y `docs/versiones.md`: cómo se publica y qué trae cada versión.
