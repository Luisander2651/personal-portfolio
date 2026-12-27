# Specs

Un **spec** es una unidad de trabajo con criterios de aceptación verificables, que Luisander aprueba antes de programarla. Cada spec se implementa en su propia rama y llega a la rama principal con un PR.

- `funcionamiento.md` dice **qué** hace el sistema; `guia-tecnica.md`, **cómo** en general; `decisiones.md`, **por qué**.
- Un spec dice **qué se construye ahora, cómo se sabe que está terminado y qué queda fuera**. Cita esos documentos; no copia sus reglas.
- Hay dos tamaños (lo decide `/odd:cambio`):
  - **Mini-spec (M):** [plantilla-mini.md](plantilla-mini.md). Objetivo, de 3 a 6 criterios y fuera de alcance. Sin plan de tareas.
  - **Spec completo (L):** [plantilla.md](plantilla.md). Con datos, API, seguridad, plan de tareas y delegación.
- El procedimiento está en la skill `odd:spec` (`/odd:spec`).

## Estados

| Estado           | Significa                                                   |
| ---------------- | ----------------------------------------------------------- |
| **Por redactar** | Solo existe en este índice                                  |
| **Borrador**     | Redactado; espera revisión                                  |
| **Aprobado**     | Se aprobó; se puede programar                               |
| **En progreso**  | Hay una rama `spec/NNN-nombre` con trabajo                  |
| **Terminado**    | El PR se fusionó y cada criterio está comprobado: con su prueba, o a mano si el spec lo dice (o E-09 está en pausa). Si falta alguno, sigue En progreso |
| **Bloqueado**    | Una pregunta abierta lo bloquea: su número va en "Preguntas" |

## Reglas

- **Se redacta justo antes de programarlo**, no todo de una vez: un spec redactado meses antes se desactualiza.
- **Tamaño:** un spec cabe en un PR que se revisa en menos de una hora (unos 12 criterios). Si sale más grande, se divide **antes** de aprobarlo.
- **El número no decide el orden.** Un spec nuevo, o la parte nueva al dividir, toma el siguiente número libre, pero se coloca en la fase y la posición donde se necesita, aunque quede antes de números menores. La posición en esta lista es el orden de construcción. Nunca se renumera.
- **Si al programar algo no cuadra**, se corrige el spec (y `decisiones.md` si es una decisión) antes de seguir, nunca solo en el código.
- **Dos specs en paralelo** solo si ninguno depende del otro y solo uno agrega migración.
- Los números de spec son independientes de los de decisiones y fixes.
- **El índice es el mapa completo:** todo lo que falta construir está aquí desde el principio, como **Por redactar**, aunque el spec se redacte después. Lo arma y lo revisa `/odd:spec mapa`.
- **Preguntas:** en esa columna van los números de `preguntas-abiertas.md` que tocan al spec. Las que lo **bloquean** van en negritas (**P-01**) y el estado es **Bloqueado**; las demás solo lo afectan, y al redactarlo se anota el supuesto. La pregunta cita los mismos specs en sus columnas "Bloquea" y "Afecta con supuesto".
- **Al responder una pregunta**, los specs que bloqueaba pasan a **Por redactar** (si no los bloquea otra), y los que afectaba se revisan contra la respuesta.

## Índice

El nombre de archivo de cada spec va en inglés. Las dependencias de las specs 001–015 están en su propio archivo.

### Fase 1 — Sitio publicado (historial, antes de odd)

Viven en `specs/`, con su plan en `plans/`. No se editan.

| Spec | Nombre | Tamaño | Estado | Depende de | Preguntas | Notas |
| ---- | ------ | ------ | ------ | ---------- | --------- | ----- |
| [001](../../specs/001-foundation/spec.md) | Base del proyecto | L | Terminado | — | — | — |
| [002](../../specs/002-design-tokens/spec.md) | Tokens de diseño y estilos base | L | Terminado | — | — | — |
| [003](../../specs/003-home-hero/spec.md) | Hero de la home | L | Terminado | — | — | — |
| [004](../../specs/004-about/spec.md) | Sobre mí | L | Terminado | — | — | Cambia en parte con 016 |
| [005](../../specs/005-tech-stack/spec.md) | Tecnologías | L | Terminado | — | — | Cambia en parte con 016 |
| [006](../../specs/006-projects/spec.md) | Proyectos | L | Terminado | — | — | Cambia en parte con 016 |
| [007](../../specs/007-experience/spec.md) | Experiencia profesional | L | Terminado | — | — | Cambia en parte con 016 |
| [008](../../specs/008-education/spec.md) | Formación | L | Terminado | — | — | Cambia en parte con 016 |
| [009](../../specs/009-languages/spec.md) | Idiomas | L | Terminado | — | — | — |
| [010](../../specs/010-navigation/spec.md) | Navegación | L | Terminado | — | — | — |
| [011](../../specs/011-footer/spec.md) | Footer | L | Terminado | — | — | — |
| [012](../../specs/012-seo-metadata/spec.md) | SEO y metadatos | L | Terminado | — | — | Cambia en parte con 017 |
| [013](../../specs/013-not-found-page/spec.md) | Página 404 | L | Terminado | — | — | — |
| [014](../../specs/014-deployment/spec.md) | Despliegue | L | Terminado | — | — | — |
| [015](../../specs/015-i18n/spec.md) | Versión en inglés | L | Terminado | — | — | — |

### Fase 2 — Perfil al día

| Spec | Nombre | Tamaño | Estado | Depende de | Preguntas | Notas |
| ---- | ------ | ------ | ------ | ---------- | --------- | ----- |
| [016](016-cv-update.md) | Actualización del CV | L | Terminado | — | P-01 | Absorbe el pendiente `skills-update`. Completa la prueba del flujo principal en español |
| [017](017-official-url.md) | URL oficial del sitio | M | Terminado | — | — | Unificar la URL oficial con la del CV (`personal-portfolio-sander18.vercel.app`). Toca riesgo alto (SEO): `site`, pruebas, `deployment.md` y specs 012 y 014 como referencia |

### Fase 3 — Rediseño "Backend en vivo" (decisión 005)

Cada spec con pantalla nueva pasa por `/design-spec NNN` antes de aprobarse. Referencia: `designs/000-design-system/design-v2.md` y la propuesta B. **Rama de integración `redesign`** (decisión 010): cada spec sale de ella y se fusiona en ella; al final, un PR de `redesign` a `main`.

**Pixel perfect contra la propuesta B.** Cada spec de esta fase reproduce su pantalla de la referencia (`C:\Users\luisa\proyectos\portfolio-propuesta-b`: `Architecture`, `ChatDemo`, `ProjectVideo`, `StackTable`, `Timeline`, `Nav`, `CommandPalette`, `StatusBar`, `Toast`, `404.astro`, `proyectos/[slug].astro` y `cv.astro`) con las mismas medidas, tamaños de letra, alturas de controles, colores, separaciones y composición. Al redactarla se leen los componentes de la referencia y se anotan sus valores (los que falten como token se agregan al sistema). Antes del PR se comparan capturas lado a lado con la referencia a 390, 1024 y 1440 px, con las cajas medidas, y cada diferencia que quede se dice en el spec con su motivo (accesibilidad, tokens del sistema o decisión). El contenido sale del CV, no de la referencia.

**Texto centrado en una columna** (Luisander, 2026-12-27). Cuando una composición de texto junto a un visual pasa a una sola columna, el texto y sus acciones se centran, aunque la propuesta B los deje a la izquierda. El contenido de código sigue a la izquierda.

| Spec | Nombre | Tamaño | Estado | Depende de | Preguntas | Notas |
| ---- | ------ | ------ | ------ | ---------- | --------- | ----- |
| [018](018-design-system-v2.md) | Sistema de diseño v2 | L | Terminado | — | — | `design-v2.md` pasa a `design.md` con tokens de transición, `tokens.css`, fuentes, estilos base, badge y encabezado de sección. No cambia contenido |
| [019](019-hero.md) | Hero con consola de API | L | En progreso | 018 | — | Nombre animado, foto (decisión 008), consola con rutas y "Disponible para nuevos proyectos" en el CV y el contenido (decisión 007). Cambia la spec 003 |
| 020 | Proyectos destacados | L | Por redactar | 018 | — | Arquitectura 3D con Three.js (decisión 006), demo de chat MCP, videos (decisión 008) y lista del resto. Cambia la spec 006 |
| 021 | Stack, experiencia y formación | L | Por redactar | 018 | — | Tabla de uso, línea de tiempo, banda de formación e idiomas. Cambia las specs 004, 005, 007, 008 y 009 |
| 022 | Navegación, contacto y 404 v2 | L | Por redactar | 019, 020, 021 | — | Cuatro anclas, paleta de comandos, barra de estado, copiar correo, contacto (sustituye al footer) y 404 con estilo de API. Quita los últimos tokens de transición. Cambia el flujo principal (M-3) y las specs 010, 011 y 013. Puede necesitar dividirse al redactarlo |
| 023 | Casos de estudio | L | Por redactar | 017, 020 | — | `/proyectos/<slug>/` y `/en/projects/<slug>/` con View Transition del título. Riesgo alto: SEO, sitemap y `hreflang` |
| 024 | CV imprimible | M | Por redactar | 022 | — | `/cv/` y `/en/cv/` desde las colecciones. Cambia `funcionamiento.md` §11 |
