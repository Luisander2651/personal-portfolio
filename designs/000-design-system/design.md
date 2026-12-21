---
id: "000"
title: Sistema de diseño
status: approved
version: 2
canvas: — (referencia navegable: propuesta B, ver "Referencia")
created: 2026-09-13
updated: 2026-12-21
---

# Sistema de diseño · versión 2


## Dirección elegida

**Propuesta B · "Backend en vivo"**: el portafolio se comporta como un sistema backend
funcionando. Sustituye a la dirección A · "Luz en la oscuridad" (versión 1, en el historial de git).

- **Material**: azul tinta de pantalla de noche (`--color-bg`) y luz **ámbar** de lámpara de
  escritorio (`--color-accent`). El verde (`--color-success`) solo marca "en producción",
  "Finalizado" y "200 OK". El azul claro (`--color-info`) es para claves y conexiones técnicas.
- **Voz técnica**: rutas `GET /seccion`, respuestas tipo API, consola, barra de estado y paleta
  de comandos. La sans es expresiva (Bricolage Grotesque); la mono (JetBrains Mono) lleva todo lo
  técnico.
- **Un momento protagonista por página**: en la home, la entrada del hero (P-5); en Proyectos,
  la arquitectura 3D (P-8) queda como segundo plano interactivo y solo arranca al verse.
- **Solo tema oscuro.**
- **Decisiones**: 005 (paleta ámbar), 006 (Three.js en la isla de arquitectura), 007
  (disponibilidad), 008 (foto y videos) en `docs/decisiones.md`.

### Referencia

No hay canvas de `/design` para esta versión: la referencia visual es la propuesta B navegable,
copiada en `designs/000-design-system/reference/propuesta-b/` (código fuente, sin `node_modules` ni `package-lock.json`; `tsconfig.json` la excluye del build).
Se ve con `bun install && bun run dev` dentro de esa carpeta. Lo que manda es este documento:
la propuesta usa valores sueltos y breakpoints propios; aquí están normalizados a tokens
(ver "Normalización").

**Lo que la referencia simplifica y no se copia**: `site: luismario.dev` y el host
`api.luismario.dev` de la consola (la URL la fija el spec 017); los textos en `src/data/profile.ts`
(van a Content Collections, constitución §4); los productos y precios de la demo de chat (de
ejemplo, y así se rotulan); solo español (cada pieza lleva su versión en `/en/`).

## Convenciones de tokens

Igual que en la versión 1: columnas `Token | Modo | Móvil | Escritorio | Uso`; modos `fijo`,
`fluido` (390px → 1440px) y `768`; con `prefers-reduced-motion: reduce`, `--duration-*` y
`--stagger*` valen `0ms`; un token que referencia otro usa `var(--token)`.

### Constantes (no son variables CSS)

| Constante | Valor | Uso |
|-----------|-------|-----|
| Breakpoint | `768px` | Cambio de valores en modo `768` |
| Breakpoint ancho | `1024px` | Composiciones en dos columnas (hero, proyecto destacado, arquitectura con panel lateral) |
| Breakpoint de navegación | `1120px` | Enlaces de la barra en línea desde ahí; menú por debajo |
| Viewport mínimo / máximo de interpolación | `390px` / `1440px` | Extremos del modo `fluido` |

## Color

Contraste calculado con el extractor de odd (WCAG 2.x), sobre `--color-bg` salvo que se indique.

### Base

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--color-bg` | fijo | `#0C1220` | — | Fondo de página ("tinta") |
| `--color-surface` | fijo | `#131B2C` | — | Paneles, consola, cards, paleta de comandos |
| `--color-surface-raised` | fijo | `#18223A` | — | Elementos sobre un panel (pestaña activa, fila resaltada) |
| `--color-border` | fijo | `#24304A` | — | Bordes y separadores (decorativo · 1.4:1) |
| `--color-border-strong` | fijo | `#33425F` | — | Borde de controles en hover, del toast y de la paleta (1.9:1; el control se identifica por su texto) |
| `--color-text` | fijo | `#EEF1F6` | — | Texto principal · 16.5:1 · 15.2:1 sobre surface · 14:1 sobre raised |
| `--color-text-secondary` | fijo | `#A3AEC4` | — | Párrafos de apoyo, lead · 8.4:1 · 7.7:1 sobre surface · 7.1:1 sobre raised |
| `--color-text-muted` | fijo | `#8592AB` | — | Metadatos, rutas, etiquetas · 6:1 · 5.5:1 sobre surface · 5:1 sobre raised |

### Marca y luz

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--color-accent` | fijo | `#FFB547` | — | Ámbar: botón primario, enlaces, foco, marcador activo · 10.6:1 · 9.8:1 sobre surface |
| `--color-accent-hover` | fijo | `#FFD08A` | — | Botón primario y enlaces en hover |
| `--color-on-accent` | fijo | `#1A1203` | — | Texto sobre ámbar · 10.6:1 sobre accent · 12.9:1 sobre accent-hover |
| `--color-link` | fijo | `var(--color-accent)` | — | Enlaces |
| `--color-link-hover` | fijo | `var(--color-accent-hover)` | — | Enlaces en hover |
| `--color-info` | fijo | `#8FB8FF` | — | Claves en la consola, conexiones de la arquitectura, halo de página · 9.3:1 · 8.6:1 sobre surface |
| `--color-selection-bg` | fijo | `rgba(255, 181, 71, 0.35)` | — | Fondo de la selección |
| `--color-selection-text` | fijo | `var(--color-text)` | — | Texto seleccionado |

### Estados (semánticos)

Siempre con texto, nunca solo color.

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--color-success` | fijo | `#3DDC97` | — | "Finalizado", "En producción", "200 OK", "Disponible…" · 10.6:1 · 9.7:1 sobre surface · 9.3:1 sobre su fondo |
| `--color-warning` | fijo | `var(--color-accent)` | — | "En curso", "Título en trámite" · 9.3:1 sobre su fondo |
| `--color-error` | fijo | `#FF8A7A` | — | "404 Not Found" en la consola y en la página 404 · 7.5:1 sobre surface |
| `--status-bg-mix` | fijo | `8%` | — | Fondo del badge: `color-mix` del color del estado con transparente |
| `--status-border-mix` | fijo | `35%` | — | Borde del badge: `color-mix` del color del estado con transparente |

### Sombras y halos

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--shadow-float` | fijo | `0 30px 80px -20px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 181, 71, 0.08)` | — | Consola del hero, paleta de comandos |
| `--shadow-panel` | fijo | `0 40px 100px -50px rgba(0, 0, 0, 0.9)` | — | Arquitectura, marco de video, demo de chat |
| `--halo-lamp` | fijo | `radial-gradient(closest-side, rgba(255, 181, 71, 0.38), transparent)` | — | Halo detrás de la foto del hero y de contacto |
| `--text-glow` | fijo | `0 0 80px rgba(255, 181, 71, 0.35)` | — | Halo del "404" (único texto con halo) |
| `--page-halo` | fijo | `radial-gradient(1000px 600px at 80% -10%, rgba(143, 184, 255, 0.1), transparent 70%)` | — | Halo superior del fondo (`no-repeat`, se desplaza con la página) |

Se quitan de la versión 1: grid de fondo, `--color-glow` (cian), spotlight, `--border-glow` y
todas las `--shadow-glow-*`.

## Tipografía

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--font-sans` | fijo | `var(--font-bricolage)` | — | Contenido y titulares |
| `--font-mono` | fijo | `var(--font-jetbrains-mono)` | — | Rutas, consola, barra de estado, metadatos, stack |

### Carga de fuentes

Autoalojadas con la API de fuentes de Astro (proveedor Google, como en la versión 1). **Sin
dependencias nuevas**: la referencia usa `@fontsource-variable/*`, que no se copia.

| Familia | Variable generada | Pesos | `font-display` | Fallbacks (en orden) |
|---------|-------------------|-------|----------------|----------------------|
| Bricolage Grotesque | `--font-bricolage` | `400`–`800` (variable) | `swap` | `ui-sans-serif`, `system-ui`, `sans-serif` |
| JetBrains Mono | `--font-jetbrains-mono` | `400`–`600` (variable) | `swap` | `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace` |

Licencia OFL en las dos.

### Escala

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--text-display-size` | fluido | `56px` | `96px` | Nombre del hero |
| `--text-display-line-height` | fijo | `0.95` | — | |
| `--text-display-weight` | fijo | `750` | — | |
| `--text-display-tracking` | fijo | `-0.045em` | — | |
| `--text-h1-size` | fluido | `48px` | `88px` | `h1` de páginas internas (caso de estudio), título de contacto |
| `--text-h1-line-height` | fijo | `0.98` | — | |
| `--text-h1-weight` | fijo | `750` | — | |
| `--text-h1-tracking` | fijo | `-0.04em` | — | |
| `--text-h2-size` | fluido | `36px` | `56px` | `h2` de sección |
| `--text-h2-line-height` | fijo | `1.05` | — | |
| `--text-h2-weight` | fijo | `700` | — | |
| `--text-h2-tracking` | fijo | `-0.025em` | — | |
| `--text-h3-size` | fluido | `30px` | `40px` | Nombre del proyecto destacado |
| `--text-h3-line-height` | fijo | `1.1` | — | |
| `--text-h3-weight` | fijo | `700` | — | |
| `--text-h3-tracking` | fijo | `-0.02em` | — | |
| `--text-h4-size` | fijo | `22px` | — | Títulos de fila, puesto, decisiones del caso de estudio |
| `--text-h4-line-height` | fijo | `1.25` | — | |
| `--text-h4-weight` | fijo | `650` | — | |
| `--text-lead-size` | fluido | `18px` | `21px` | Intro del hero, lead de proyecto |
| `--text-lead-line-height` | fijo | `1.55` | — | |
| `--text-body-size` | fijo | `18px` | — | `body`, `p` |
| `--text-body-line-height` | fijo | `1.6` | — | |
| `--text-body-weight` | fijo | `400` | — | |
| `--text-small-size` | fijo | `15px` | — | Metadatos, `dt`, texto de apoyo |
| `--text-small-line-height` | fijo | `1.5` | — | |
| `--text-mono-size` | fijo | `13px` | — | Consola, barra de estado, rutas, línea de stack |
| `--text-mono-line-height` | fijo | `1.7` | — | |
| `--text-mono-label-size` | fijo | `12px` | — | Etiquetas mono pequeñas (barra del video, grupos de la paleta) |

## Espaciado, radios y bordes

### Espaciado

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--space-1` | fijo | `4px` | — | |
| `--space-2` | fijo | `8px` | — | |
| `--space-3` | fijo | `12px` | — | |
| `--space-4` | fijo | `16px` | — | |
| `--space-5` | fijo | `24px` | — | |
| `--space-6` | fijo | `32px` | — | |
| `--space-7` | fijo | `48px` | — | |
| `--space-8` | fijo | `72px` | — | Separación entre bloques de una sección (en la v1 valía `88px`) |
| `--space-section` | fluido | `96px` | `120px` | Padding inferior de sección |
| `--space-gutter` | fluido | `20px` | `64px` | Margen lateral |

### Radios

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--radius-sm` | fijo | `8px` | — | Enlaces de navegación, pestañas, `kbd` |
| `--radius-md` | fijo | `12px` | — | Botones, toast, campo de la paleta |
| `--radius-lg` | fijo | `16px` | — | Consola, ventanas pequeñas |
| `--radius-xl` | fijo | `20px` | — | Paneles grandes: arquitectura, video, chat, banda |
| `--radius-photo` | fijo | `24px` | — | Foto |
| `--radius-full` | fijo | `999px` | — | Badges, puntos |

### Bordes y foco

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--border-width` | fijo | `1px` | — | Todos los bordes |
| `--focus-ring` | fijo | `2px solid var(--color-accent)` | — | Foco visible · 10.6:1 |
| `--focus-ring-offset` | fijo | `3px` | — | |

### Controles

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--control-height` | fijo | `48px` | — | Botones |
| `--control-height-sm` | fijo | `44px` | — | Enlaces de navegación, búsqueda, botones de la consola y del chat (objetivo táctil ≥ 44px) |
| `--control-padding-x` | fijo | `22px` | — | |
| `--control-font-size` | fijo | `16px` | — | |
| `--control-font-weight` | fijo | `600` | — | |
| `--badge-height` | fijo | `30px` | — | Badge de estado |
| `--badge-padding-x` | fijo | `12px` | — | |
| `--badge-font-size` | fijo | `14px` | — | |
| `--status-dot-size` | fijo | `8px` | — | Punto del badge y de la barra de estado |
| `--icon-size` | fijo | `18px` | — | Iconos en botones y navegación |
| `--icon-stroke` | fijo | `1.8` | — | Trazo de iconos |

### Composición

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--wrap` | fijo | `1200px` | — | Ancho máximo del contenido |
| `--nav-height` | fijo | `72px` | — | Barra superior y `scroll-padding-top` (más `--space-4`) |
| `--color-nav-bg` | fijo | `rgba(12, 18, 32, 0.82)` | — | Fondo de la barra superior, con `backdrop-filter: blur(14px)` |
| `--status-height` | fijo | `44px` | — | Barra de estado inferior; el `body` reserva ese alto abajo |
| `--color-status-bg` | fijo | `rgba(12, 18, 32, 0.9)` | — | Fondo de la barra de estado, con `backdrop-filter: blur(12px)` |
| `--facts-key-width` | fijo | `120px` | — | Columna de la clave en la lista de hechos |
| `--not-found-code-size` | fluido | `120px` | `220px` | "404" |

## Tokens de transición

Tokens de la versión 1 que el código todavía usa (57). Se conservan **solo mientras las specs 019 a 022
rehacen las secciones**: los colores y la luz pasan a la paleta v2 y las medidas se quedan como en la v1.
Una prueba (`tests/styles/token-usage.test.ts`) exige que cada uno lo use al menos un archivo de `src/`: el spec que deja
de usarlo lo quita de esta tabla y de `tokens.css`. El spec 022 termina con la tabla vacía.

Se retiraron sin transición, porque nada los usa: `--color-text-disabled`, `--color-accent-active`, `--color-accent-subtle`, `--color-disabled-bg`, `--color-disabled-border`, `--shadow-glow-accent`.

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--color-surface-sunken` | fijo | `var(--color-bg)` | — | Bloques de código |
| `--color-glow` | fijo | `var(--color-accent)` | — | Luz: anillo de foco, bordes luminosos, caret, funciones en código · 11.1:1 |
| `--color-spotlight` | fijo | `rgba(255, 181, 71, 0.08)` | — | Luz radial del spotlight |
| `--color-secondary-bg` | fijo | `transparent` | — | Fondo de botón secundario |
| `--color-tag-bg` | fijo | `var(--color-surface)` | — | Fondo de etiqueta de tecnología |
| `--color-tag-text` | fijo | `var(--color-text-secondary)` | — | Texto de etiqueta · 11.3:1 sobre bg |
| `--color-code-keyword` | fijo | `var(--color-info)` | — | Palabras clave · 9.1:1 |
| `--color-code-string` | fijo | `var(--color-text)` | — | Cadenas |
| `--color-code-function` | fijo | `var(--color-accent)` | — | Funciones |
| `--text-mono-label-line-height` | fijo | `1.4` | — |  |
| `--text-mono-label-weight` | fijo | `500` | — |  |
| `--text-mono-label-tracking` | fijo | `0.08em` | — |  |
| `--text-mono-label-transform` | fijo | `uppercase` | — |  |
| `--text-code-size` | fluido | `12px` | `14px` | `code`, bloques de código |
| `--text-code-line-height` | fijo | `1.75` | — |  |
| `--border-glow` | fijo | `linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 40%, var(--color-border) 75%)` | — | Borde luminoso (card en hover, tarjeta del hero) |
| `--shadow-glow-secondary` | fijo | `0 0 24px -6px rgba(255, 181, 71, 0.35)` | — | Botón secundario en hover |
| `--shadow-glow-soft` | fijo | `0 0 48px -12px rgba(255, 181, 71, 0.25)` | — | Card en hover |
| `--shadow-glow-hero` | fijo | `0 0 70px -18px rgba(255, 181, 71, 0.3)` | — | Tarjeta del hero |
| `--shadow-glow-text` | fijo | `var(--text-glow)` | — | Halo del texto protagonista (el "404") |
| `--grid-size` | 768 | `32px` | `48px` | Separación de las líneas del grid de fondo |
| `--tag-height` | fijo | `26px` | — | Alto de etiquetas y badges |
| `--tag-padding-x` | fijo | `10px` | — | Padding horizontal de etiquetas y badges |
| `--tag-font-size` | fijo | `12px` | — | Tamaño de texto de etiquetas y badges |
| `--card-padding` | 768 | `20px` | `28px` | Padding de cards |
| `--card-gap` | 768 | `14px` | `18px` | Separación interna de cards |
| `--code-padding` | 768 | `14px 16px` | `18px 22px` | Padding del cuerpo del bloque de código |
| `--icon-size-sm` | fijo | `18px` | — | Iconos en botones y tarjeta del hero |
| `--icon-size-md` | fijo | `22px` | — | Iconos enmarcados |
| `--icon-frame-size` | 768 | `48px` | `52px` | Marco de icono (objetivo táctil ≥ 44px) |
| `--hero-min-height` | fijo | `100svh` | — | Alto mínimo del hero (pantalla completa) |
| `--hero-card-max-width` | fijo | `560px` | — | Ancho máximo de la tarjeta del hero y del hueco del código |
| `--hero-card-padding` | 768 | `24px` | `40px` | Padding de la tarjeta del hero |
| `--hero-card-gap` | 768 | `18px` | `24px` | Separación entre bloques de la tarjeta del hero |
| `--hero-caret-width` | fijo | `8px` | — | Ancho del caret de escritura |
| `--hero-caret-height` | fijo | `16px` | — | Alto del caret de escritura |
| `--section-max-width` | fijo | `1120px` | — | Ancho máximo del contenido de las secciones |
| `--section-header-gap` | 768 | `24px` | `32px` | Separación entre el encabezado de sección y su contenido |
| `--about-panel-padding` | 768 | `24px 20px 28px` | `40px 48px 48px` | Padding del cuerpo del panel `about.md` |
| `--about-panel-gap` | 768 | `32px` | `40px` | Separación entre resumen, separador y grupos |
| `--about-groups-gap` | 768 | `32px` | `48px` | Separación entre los grupos |
| `--about-text-max-width` | fijo | `72ch` | — | Ancho máximo de lectura del resumen |
| `--tech-card-min-width` | fijo | `240px` | — | Ancho mínimo de las cards de la segunda fila del mosaico de tecnologías |
| `--tech-item-min-width` | fijo | `160px` | — | Ancho mínimo de columna de los ítems dentro de una card de tecnologías |
| `--experience-meta-width` | fijo | `220px` | — | Ancho de la columna de periodo y duración en la fila de experiencia (desde 768px) |
| `--nav-row-height` | fijo | `56px` | — | Filas del menú de navegación por debajo de 1120px |
| `--nav-marker-size` | fijo | `6px` | — | Punto de luz del enlace activo y de la marca |
| `--shadow-nav-marker` | fijo | `0 0 10px rgba(255, 181, 71, 0.8)` | — | Halo del punto de luz de la navegación |
| `--duration-hero-type` | fijo | `1200ms` | — | Escritura completa del código del hero |
| `--duration-hero-compile` | fijo | `400ms` | — | Fase de compilación del hero |
| `--duration-scramble` | fijo | `600ms` | — | Scramble/decode del nombre |
| `--ease-in-out` | fijo | `cubic-bezier(0.65, 0, 0.35, 1)` | — | Transformaciones y compilación |
| `--reveal-start-distance` | 768 | `80px` | `120px` | Distancia que el borde superior de un bloque ha entrado en pantalla cuando empieza el revelado P-1 |
| `--hero-card-distance` | fijo | `12px` | — | Desplazamiento vertical inicial de la tarjeta del hero |
| `--hero-compile-blur` | fijo | `3px` | — | Desenfoque del código al compilar |
| `--hero-compile-brightness` | fijo | `1.25` | — | Brillo del código al compilar |
| `--spotlight-size` | fijo | `360px` | — | Radio de la luz del spotlight |

## Componentes base

Las medidas salen de la referencia. Cada spec de pantalla (019–024) detalla los suyos en su
`design.md`; aquí solo lo que se repite.

### Botón primario

- Alto `--control-height`, padding `--control-padding-x`, `--radius-md`, `--control-font-*`,
  icono `--icon-size` separado `--space-2`.
- **Reposo**: fondo y borde `--color-accent`, texto `--color-on-accent`.
- **Hover**: fondo y borde `--color-accent-hover`. **Activo**: `translateY(1px)`.
- **Foco**: `--focus-ring` con `--focus-ring-offset`.

### Botón secundario

- Igual medida; fondo transparente, borde `--color-border`, texto `--color-text`.
- **Hover**: borde `--color-border-strong`, fondo `--color-surface`. Foco y activo como el primario.

### Enlace

- `--color-link`, subrayado con separación `4px` en el texto corrido; hover `--color-link-hover`.
- **Enlace "más"** ("Leer el caso de estudio →"): sin subrayado, con flecha `--icon-size` que se
  desplaza `--space-1` en hover.

### Badge de estado

- Alto `--badge-height`, padding `--badge-padding-x`, `--radius-full`, `--badge-font-size`, peso
  `500`, separación `--space-2`; punto de `--status-dot-size`.
- Color `--c` = `--color-success` (Finalizado, En producción) o `--color-warning` (En curso,
  Título en trámite); fondo `color-mix` al `--status-bg-mix`, borde al `--status-border-mix`.
- **Vivo** (`data-live`, solo "En producción" y "Disponible…"): el punto late (P-6).

### Encabezado de sección

- Fila con `h2` (`--text-h2-*`) y párrafo opcional (`--color-text-secondary`, máx. `40em`) a la
  izquierda, y la **ruta** a la derecha: `GET` en `--color-success` + `/seccion` en
  `--color-text-muted`, `--font-mono`, `--text-mono-size`. La ruta es decorativa
  (`aria-hidden`).
- Borde inferior `--color-border`, padding inferior `--space-5`; en móvil la ruta baja bajo el título.

### Lista de hechos

- `dl` en filas de dos columnas (`--facts-key-width` y el resto, separación `--space-4`), padding
  `14px 0`, borde superior `--color-border`. `dt` en `--text-small-size` `--color-text-muted`;
  `dd` en `16px`.

### Línea de stack

- Tecnologías separadas por ` / `, `--font-mono`, `--text-mono-*`, `--color-text-muted`.
  Sustituye a las etiquetas de tecnología de la versión 1.

### Panel

- `--color-surface`, borde `--color-border`, `--radius-xl`, `--shadow-panel`. Base de la
  arquitectura, el chat, el video y la banda de formación.

### Ventana de consola

- `--color-surface`, borde `--color-border`, `--radius-lg`, `--shadow-float`, `--font-mono`
  `--text-mono-size`. Barra superior con tres puntos `--color-border-strong` y un rótulo
  `--color-text-muted`. Respuestas con claves `--color-info`, cadenas `--color-text`, números y
  `true` `--color-accent`, estado `200 OK` en `--color-success` y `404` en `--color-error`.
- Base de la consola del hero, la respuesta del 404 y el marco de los videos.

### Barra de navegación

- Pegada arriba, alto mínimo `--nav-height`, `--color-nav-bg` con desenfoque, borde inferior.
- Marca "Luis Mario" en `20px` peso `700` con el punto final en `--color-accent`.
- Enlaces en `--color-text-secondary`, `16px`, alto `--control-height-sm`, `--radius-sm`; hover y
  activo `--color-text` con una línea de `2px` `--color-accent` que crece desde la izquierda.
- Botón de búsqueda con `kbd` "Ctrl K" y botón "Descargar CV". Por debajo de 1120px, menú.

### Barra de estado

- Fija abajo, alto `--status-height`, `--color-status-bg` con desenfoque, borde superior,
  `--font-mono` `--text-mono-size` `--color-text-muted`.
- Disponibilidad (punto vivo + texto en `--color-success`), ubicación y hora local, botón
  "Navegar" con `kbd`. Se oculta al imprimir.

### Toast

- Abajo al centro, sobre la barra de estado; `--color-surface`, borde `--color-border-strong`,
  `--radius-md`, padding `12px 18px`, `15px`. Anunciado con `aria-live="polite"`.

### Foto

- Proporción `4 / 5`, `object-fit: cover`, borde `--color-border`, `--radius-photo`, halo
  `--halo-lamp` detrás. Texto alternativo descriptivo. No circular.

### Iconografía

- Iconos de línea en cuadrícula de 24 unidades, trazo `--icon-stroke`, extremos redondeados, SVG
  inline sin librerías. Set de la referencia: correo, capas, flecha derecha/izquierda, enviar,
  copiar, GitHub, LinkedIn, archivo, descargar, comando, buscar, inicio, repetir, x, marca.
- Se retiran los logos de Simple Icons y los iconos enmarcados de la versión 1 (la sección de
  tecnologías pasa a tabla).

## Tokens de movimiento

| Token | Modo | Móvil | Escritorio | Uso |
|-------|------|-------|------------|-----|
| `--duration-fast` | fijo | `200ms` | — | Hover, foco, color |
| `--duration-base` | fijo | `300ms` | — | Línea del enlace activo, paleta, toast |
| `--duration-reveal` | fijo | `800ms` | — | Revelados al entrar en pantalla, entrada del hero |
| `--duration-hero-word` | fijo | `900ms` | — | Subida de cada palabra del nombre |
| `--duration-photo` | fijo | `1100ms` | — | Revelado de la foto |
| `--duration-pulse` | fijo | `2400ms` | — | Latido de los puntos vivos |
| `--stagger` | fijo | `90ms` | — | Retraso entre palabras del nombre |
| `--stagger-reveal` | fijo | `100ms` | — | Retraso entre bloques que entran juntos |
| `--ease-out` | fijo | `cubic-bezier(0.16, 1, 0.3, 1)` | — | Todas las entradas y transiciones |
| `--reveal-distance` | fijo | `32px` | — | Desplazamiento del revelado |
| `--reveal-side-distance` | fijo | `40px` | — | Revelado lateral |
| `--reveal-blur` | fijo | `6px` | — | Revelado con zoom (solo paneles visuales) |
| `--tilt-max` | fijo | `6deg` | — | Inclinación máxima de la foto |

## Patrones de movimiento

Animan solo `transform`, `opacity`, `filter` y `clip-path` (la foto). Ninguno usa Motion.

### P-1 — Revelado al entrar en pantalla

- **Disparador**: el bloque entra en pantalla (margen inferior `-12%`, umbral `0.08`); una sola vez.
- **Variantes**: abajo (`translateY(--reveal-distance)`), izquierda/derecha
  (`translateX(∓--reveal-side-distance)`) y zoom (`scale(0.96)` + `translateY(24px)` +
  `blur(--reveal-blur)`, solo en paneles visuales).
- **Duración / easing**: `--duration-reveal` / `--ease-out`, escalonado `--stagger-reveal`.
- **Implementación**: CSS + script común mínimo. Los estilos ocultos solo aplican con la clase `js`.
- **Reduced motion / sin JS**: todo visible desde el inicio.

### P-2 — Inclinación de la foto

- **Disparador**: puntero fino sobre la foto del hero. `transform` 3D hasta `--tilt-max`,
  transición `600ms` `--ease-out`. **Táctil y reduced motion**: sin inclinación.

### P-3 — Ruta y consola

- La consola responde al pulsar una pestaña o enviar una ruta: el texto de respuesta se escribe
  con un caret que parpadea (`steps(2)`), estado y milisegundos cambian. Detalle en el spec 019.
- **Reduced motion**: la respuesta aparece entera. **Sin JS**: se ve la respuesta de `/perfil`.

### P-4 — Línea del enlace activo

- `scaleX(0 → 1)` desde la izquierda, `--duration-base` / `--ease-out`. **Reduced motion**: sin transición.

### P-5 — Entrada del hero (protagonista)

1. Badge, intro, acciones y hora aparecen con `opacity` y `translateY(12px)`, escalonados.
2. Cada palabra del nombre sube desde `translateY(105%)` dentro de su máscara,
   `--duration-hero-word`, `--stagger` entre palabras.
3. La foto se revela con `clip-path: inset(100% 0 0 0 round var(--radius-photo))` → `inset(0 …)`,
   `--duration-photo`, `200ms` de retraso; la consola entra la última.

- **Implementación**: CSS (`@keyframes`). El nombre accesible del `h1` es el nombre completo.
- **Reduced motion**: estado final directo. **Sin JS**: igual (no depende de JS).

### P-6 — Latido

- Punto vivo: `box-shadow` de `0 0 0 0` a `0 0 0 8px transparent`, `--duration-pulse`, infinito.
  Excepción a "solo transform/opacity" por su tamaño (8px). **Reduced motion**: punto fijo.

### P-7 — View Transition del título

- Del nombre del proyecto en la home al `h1` de su caso de estudio (`view-transition-name`
  `title-<slug>`), View Transitions entre documentos. **Reduced motion**: sin animación.

### P-8 — Arquitectura 3D (isla, decisión 006)

- Escena Three.js: los servicios se levantan al verse, se dibujan las conexiones y viajan
  peticiones. Hover o toque en un servicio muestra qué hace en el panel lateral.
- **Carga**: el script se descarga solo al acercarse a Proyectos, con aviso "Cargando escena 3D";
  la escena se pausa fuera de pantalla; en teléfono gira a vertical.
- **Sin WebGL, sin JS o reduced motion**: diagrama plano estático con los mismos servicios; el
  panel lateral sigue funcionando con botones.
- **Coste**: ~537 KB diferidos; no cuentan en la carga inicial. Lighthouse ≥ 90 se comprueba con
  la escena cargada.

## Estilos base

- `color-scheme: dark`; `html` con `scroll-behavior: smooth` (auto en reduced motion) y
  `scroll-padding-top: calc(var(--nav-height) + var(--space-4))`.
- `body`: `margin: 0`, fondo `--page-halo` sobre `--color-bg`, `--color-text`, `--font-sans`,
  `--text-body-*`, `padding-bottom: var(--status-height)`, `overflow-x: clip`.
- `h1`–`h4` y `p` sin margen; tamaños con sus tokens.
- `code`, `kbd`: `--font-mono`.
- `:focus-visible`: `--focus-ring` / `--focus-ring-offset`. Selección con sus tokens.
- Enlace "Saltar al contenido" (vuelve respecto a la versión 1, por la barra de estado y la paleta):
  fondo `--color-accent`, texto `--color-on-accent`, `--radius-md`; visible solo con foco.
- Secciones lejanas con `content-visibility: auto`.

## Reglas de uso

- **Un momento protagonista por página**: hero en la home; la arquitectura es interactiva pero
  solo se anima al verse y se pausa fuera de pantalla.
- **El ámbar es luz, no relleno**: botón primario, enlaces, foco, marcador activo, halos. Nunca
  fondos de sección.
- **El verde solo dice "vivo o correcto"**: estados finalizado o en producción, 200 OK,
  disponibilidad.
- **Estados siempre con texto.**
- **Contenido sin JS**: textos, enlaces y la respuesta por defecto de la consola están en el HTML.
- **Solo tokens.**
- **Rendimiento y accesibilidad primero.**

## Normalización (de la referencia a tokens)

| En la referencia | En la versión 2 | Por qué |
|------------------|-----------------|---------|
| Breakpoints `860`, `820`, `760`, `640`, `560px` (de escritorio a móvil) | `768`, `1024`, `1120px`, móvil primero | Constitución §6 (mobile-first) y constantes de la v1 |
| `clamp(…vw…)` sueltos | Modo `fluido` 390 → 1440 con los mismos extremos | Convención de la v1 |
| Tamaños `30–40`, `22–34`, `26–36px` de títulos | `--text-h3-size` (30 → 40) y `--text-h4-size` (22) | Tres tamaños casi iguales en un solo nivel |
| Contacto `52–104px` y caso de estudio `48–88px` | `--text-h1-size` 48 → 88 | Casi iguales |
| Radios `6`, `8`, `10`, `14`, `18`, `28px` | `--radius-sm` 8, `--radius-md` 12, `--radius-lg` 16, `--radius-xl` 20 | Casos sueltos |
| Pesos `600`, `650`, `700`, `750`, `800` | `600` controles, `650` h4, `700` h2/h3, `750` display/h1, `800` solo "404" | Fuente variable; se conservan |
| Transiciones `0.2`–`0.45s` | `--duration-fast` 200, `--duration-base` 300 | Casi iguales |
| Escala de espacios de la referencia (`20`, `24`, `32`, `48`, `72px`) | `--space-1` a `--space-7` con los valores de la v1 y `--space-8` = `72px`; `20px` se redondea a `--space-5` (24) | No encoger en silencio lo que ya usa la escala (spec 018) |
| Colores de un solo archivo (`#16181d`, `#545b6b`, `#3c4250`, `#04140c`, `#fff`) | Se quedan dentro del componente que los usa (marco de video, chat) y su spec los documenta | Caso suelto |

## Registro de decisiones

La versión 1 (2026-09-13 a 2026-12-14) queda en el historial de git.

| Fecha | Decisión | Motivo | Fuente |
|-------|----------|--------|--------|
| 2026-12-21 | Versión 2: dirección "Backend en vivo" (propuesta B) sustituye a "Luz en la oscuridad" | Elección del usuario | usuario, decisión 005 |
| 2026-12-21 | Ámbar `#FFB547` como acento; verde solo para estados; azul `#8FB8FF` para lo técnico | Paleta de la propuesta; constitución §6 cambiada | decisión 005 |
| 2026-12-21 | Bricolage Grotesque + JetBrains Mono con la API de fuentes de Astro, sin `@fontsource` | Mismo mecanismo que la v1, sin dependencias | constitución §1 y §7 |
| 2026-12-21 | Three.js solo en la isla de arquitectura, diferido y con alternativa plana | Constitución §1 y §3 cambiadas | decisión 006 |
| 2026-12-21 | Foto 4:5 (no circular) en hero y contacto; videos de los dos proyectos | Aprobado por el usuario; anti-clichés actualizado | decisión 008 |
| 2026-12-21 | Sin canvas de `/design`: la referencia es la propuesta B navegable | La skill `/design` no estaba disponible; el usuario lo aprobó | usuario |
| 2026-12-21 | Escala de espacios estable (v1 para `--space-1` a `--space-7`, `--space-8` = 72px) y sección "Tokens de transición" | Las secciones de la v1 siguen funcionando mientras las specs 019 a 022 las rehacen | docs/specs/018-design-system-v2.md |
| 2026-12-21 | Se retiran grid de fondo, glow cian, spotlight, bordes luminosos, scramble y hero código → tarjeta | No forman parte de la dirección B | usuario |
