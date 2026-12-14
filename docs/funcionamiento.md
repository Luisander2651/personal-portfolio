# Cómo debe funcionar el sistema

Qué hace el sitio, sección por sección, con sus reglas. Describe el sistema **real**: cuando una decisión cambia cómo funciona algo, se actualiza aquí. Los specs citan estas secciones por número; no copian sus reglas.

El detalle de cada regla, con sus criterios de aceptación, está en las specs históricas `specs/001`–`specs/015`. Cuando un spec nuevo (016 en adelante) cambia una de esas reglas, manda el nuevo.

## 1. Qué es y para quién

Portafolio profesional de Luis Mario Gutiérrez Valdovinos. Lo visitan reclutadores y posibles clientes, sobre todo desde un enlace compartido, en móvil o en escritorio. Es una sola página, en español (`/`) y en inglés (`/en/`), más una página 404.

## 2. Usuarios, roles y permisos

Solo hay visitantes anónimos. El sitio no tiene cuentas, formularios, cookies ni servidor: no recibe ni guarda datos.

## 3. Flujo principal

1. El visitante abre `/` y ve el nombre, el rol, la ubicación y el stack destacado, también sin JavaScript.
2. Desde la navegación llega a cualquiera de las seis secciones: Sobre mí, Tecnologías, Proyectos, Experiencia, Formación e Idiomas.
3. Encuentra el contacto (correo, GitHub y LinkedIn) en el hero y en el footer.
4. Cambia de idioma y ve el mismo contenido en `/en/`.

**Prueba:** `tests/pages/home-en.test.ts` construye el sitio y recorre `/` y `/en/`: hero, seis secciones desde la navegación, trabajo actual, proyectos, contacto y enlace al otro idioma.

## 4. Contenido

- Todo dato profesional sale de `docs/cv.md`. `docs/cv.en.md` es su traducción fiel, sin datos nuevos.
- Cada entrada de `src/content/` existe en los dos idiomas con el mismo nombre de archivo y coincide palabra por palabra con su CV.
- No se traducen: nombre, correo, enlaces, nombres de empresas, de proyectos y de instituciones, stack, orden, estado y años.

## 5. Secciones de la home

| Sección | Ancla ES / EN | Qué muestra | Spec |
| ------- | ------------- | ----------- | ---- |
| Hero | `#top` | Nombre, rol, ubicación, stack destacado y enlaces; un bloque de código se transforma en la tarjeta | 003 |
| Sobre mí | `#sobre-mi` / `#about` | Resumen y dos listas (experiencia práctica y enfoque) cuyos puntos aparecen en el resumen | 004 |
| Tecnologías | `#tecnologias` / `#tech-stack` | Categorías con iconos, después las de etiquetas y al final las de texto, cada grupo en el orden del CV | 005 |
| Proyectos | `#proyectos` / `#projects` | Bloque destacado y resto, en orden, con número, estado ("Finalizado", "En curso" o "En producción"), logros y stack | 006, 016 |
| Experiencia | `#experiencia` / `#experience` | Periodo, duración (si ya terminó), empresa, puesto y logros, en el orden indicado | 007, 016 |
| Formación | `#formacion` / `#education` | Años, estado ("Finalizado", "En curso" o "Título en trámite"), titulación, especialidad (si la hay) e institución | 008, 016 |
| Idiomas | `#idiomas` / `#languages` | Idioma, nivel y etiqueta (MCER o lengua materna) | 009 |

- Un ítem de una categoría con iconos sin icono asignado detiene el build.
- Dos proyectos, categorías, experiencias o titulaciones con el mismo orden detienen el build.
- El estado se transmite siempre con texto, no solo con color.

## 6. Navegación e idioma

- Barra fija con las iniciales, enlaces a las seis secciones, selector ES / EN e indicación de la sección activa. Por debajo de 1120 px los enlaces van en un menú desplegable (specs 010 y 015).
- El selector lleva a la misma sección en el otro idioma (spec 015).

## 7. Footer y contacto

Correo, GitHub y LinkedIn con su dato visible, nombre, rol y copyright con el año del build (spec 011). No hay sección ni formulario de contacto.

## 8. Buscadores y redes

URL canónica, `hreflang`, sitemap, `robots.txt`, JSON-LD de persona y tarjeta Open Graph por idioma, todo derivado de `site` (`astro.config.mjs`) y del perfil (specs 012 y 015).

## 9. Página 404

Bilingüe, con el estilo del sitio, vuelta al inicio y contacto. No se indexa y responde con código 404 (specs 013 y 015).

## 10. Movimiento, accesibilidad y rendimiento

- Las secciones se revelan al entrar en pantalla y las cards siguen el puntero con una luz. Con `prefers-reduced-motion: reduce` o sin JavaScript todo el contenido es visible desde el principio.
- Contraste WCAG AA, foco visible y navegación por teclado. Lighthouse ≥ 90 en las cuatro categorías.

## 11. Lo que no hace (todavía)

- Páginas de detalle de proyecto, enlaces a repositorios o demos, descarga del CV, blog, formulario de contacto y analítica.
