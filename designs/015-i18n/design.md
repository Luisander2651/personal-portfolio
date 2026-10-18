---
id: 015
title: Versión en inglés
spec: specs/015-i18n/spec.md
status: approved
canvas: https://claude.ai/artifact/9DY16FKnibfWRNGYo1pv6y
created: 2026-10-18
updated: 2026-10-18
---

# Diseño — Versión en inglés

## Dirección elegida

- **Selector de idioma: A · Índice**, elegido entre tres exploradas sobre el sistema de diseño
  aprobado (A · Índice, B · Interruptor, C · Marca). Texto mono "ES / EN" al final de la barra; el
  idioma actual lleva el punto de luz de la navegación y el otro es un enlace.
- **404 bilingüe: A · Apilado**, elegida entre tres (A · Apilado, B · Columnas, C · Nota). La 404
  de la spec 013 sin cambios y, debajo, el bloque en inglés con un separador "EN".
- **Imagen Open Graph en inglés**: misma composición que la española (A · Tarjeta de la spec 012)
  con los textos en inglés.
- Sin combinar elementos de las direcciones descartadas; se conservan en el canvas.

- **Motivo**: el selector continúa el lenguaje de índice mono de la barra (spec 010) sin añadir
  superficies nuevas; la 404 apilada conserva intacta la jerarquía aprobada en la spec 013 y deja el
  inglés como bloque secundario pero completo.
- **Riesgos asumidos**:
  - Con una sección activa hay dos puntos de luz encendidos (el del enlace activo y el del idioma
    actual). Se acepta porque ambos significan "estás aquí".
  - La holgura de la barra es pequeña: desde 1440px el contenido mide 976px y la barra en español
    ocupa unos 963px (ver [Composición](#composición-y-jerarquía)). Si en la implementación la barra
    desborda, la separación entre enlaces pasa de `--space-1` a `0` (los enlaces ya tienen padding
    propio); ningún otro ajuste sin pasar por diseño.

## Pantallas

| Pantalla | Artboard móvil | Artboard escritorio | Criterios de la spec que cubre |
|----------|----------------|---------------------|--------------------------------|
| Barra con selector: `/` sobre el hero (reposo), `/#proyectos` con hover en EN y `/en/#projects` con foco en ES | `A · Índice — Móvil 390` (1 · `/` cerrado, 2 · `/en/` con el menú abierto) | `A · Índice — Escritorio 1440` (franjas 1, 2 y 3) | CA-1.2, CA-3.1, CA-3.2, CA-3.3, CA-3.4 |
| 404 bilingüe; hover (escritorio) y foco (móvil) | `404 · A Apilado — Móvil 390` | `404 · A Apilado — Escritorio 1440` | CA-5.1, CA-5.2 |
| Imagen Open Graph en inglés | — | `Imagen OG en inglés 1200×630` | CA-4.2, CA-4.5 |

La home en inglés (`/en/`) reutiliza sin cambios visuales todas las secciones, el hero, la
navegación y el footer, con sus textos en inglés (spec 015, "Textos de interfaz"); no tiene
artboards propios más allá de la barra.

## Composición y jerarquía

### Barra de navegación con selector

- **Punto de corte del menú**: pasa de 1024px a **1120px** (constante nueva "breakpoint de
  navegación", ver [Cambios a incorporar al sistema](#cambios-a-incorporar-al-sistema)). Por debajo
  de 1120px la barra muestra el botón "Menú" / "Menu" y el panel desplegable de la spec 010; desde
  1120px, los enlaces en línea. Todo lo demás de la barra (spec 010) sigue igual.
  - **Motivo**: entre 1024px y 1119px la marca, los seis enlaces y el selector no caben en línea
    (a 1024px hay 918px de contenido y la barra en español necesita unos 963px).
- **Orden en el DOM** (igual en todos los anchos): marca → botón "Menú" (por debajo de 1120px) →
  `nav` principal → selector. Orden visual:
  - **Desde 1120px**: marca a la izquierda; a la derecha, los enlaces y el selector separados
    `--space-4`. El selector es el último elemento de la barra.
  - **Por debajo de 1120px**: marca a la izquierda; a la derecha, el selector y el botón "Menú",
    pegado al borde derecho, separados `--space-2` (con `order` en CSS). El panel del menú sigue
    bajo la barra y **no** contiene el selector. El orden de tabulación (marca → "Menú" → selector)
    no coincide con el visual en estos dos elementos; se acepta a petición del usuario, por
    estética, porque son contiguos y el botón conserva su posición junto al panel que despliega.
  - **Sin JavaScript por debajo de 1120px**: el selector se queda en la primera fila, junto a la
    marca (con `order` en CSS), y la lista de enlaces debajo, como en la spec 010. Es la única
    diferencia entre el orden visual y el de tabulación (marca → enlaces → selector), y se acepta
    porque la lista ocupa su propia fila.
- **Selector** (`nav` con `aria-label` "Idioma" / "Language"), en fila con separación `--space-1`,
  `--font-mono` y `--text-small-size`:
  1. **Idioma actual**: texto "ES" o "EN" en `--color-text` precedido del punto de luz
     (`--nav-marker-size`, `--color-glow`, `--shadow-nav-marker`) con separación `--space-1`; no es
     enlace y lleva `aria-current="true"`.
  2. **Barra** "/" decorativa (`aria-hidden`) en `--color-border-strong`.
  3. **Otro idioma**: enlace con el texto "EN" o "ES", alto mínimo `--control-height`, padding
     horizontal `--space-1`, `--radius-sm`, color `--color-text-secondary`; `hreflang` y `lang` de
     su idioma y nombre accesible "English" o "Español".
  - El orden de los dos idiomas es siempre "ES / EN": en `/` el actual va primero; en `/en/`, el
    enlace va primero.
  - **Hover**: `--color-text` y subrayado `--color-glow` separado `--space-1` (patrón Enlace del
    sistema, sin flecha).
  - **Foco**: `outline: var(--focus-ring)`, `outline-offset: var(--focus-ring-offset)`.
  - **Destino**: sin JavaScript, la home del otro idioma (`/en/` o `/`); con JavaScript, la sección
    equivalente (M-2).
- **Presupuesto de ancho** (Geist Mono a `--text-small-size`, 0,6em por carácter): selector ≈ 68px
  + `--space-4`. Con los enlaces en español (≈ 811px) y la marca (≈ 52px), la barra ocupa ≈ 963px
  frente a los 976px disponibles desde 1440px (el mínimo desde 1120px). En inglés sobran ≈ 70px más.
- **Momento protagonista**: ninguno; el selector acompaña sin competir con los enlaces.

### 404 bilingüe

- Cabecera, fondo, "404", `h1`, línea, botón "Volver al inicio" y footer: los de la spec 013 sin
  cambios (`designs/013-not-found-page/design.md`). Sin selector de idioma.
- **Bloque en inglés** (`lang="en"`), en columna centrada, separado `--space-7` del botón español:
  1. **Separador** decorativo (`aria-hidden`): fila con separación `--space-3` de una línea de
     `--border-width` en `--color-border` (ancho `--space-8` desde 768px; `--space-7` por debajo),
     la etiqueta "EN" con `--text-mono-label-*` en `--color-text-muted` y otra línea igual.
  2. **"Page not found"** (`p`, no encabezado: la página conserva un único `h1`): tokens
     `--text-h3-*`, `--color-text-secondary`, separado `--space-5` del separador.
  3. **Línea** "The page you're looking for doesn't exist or has been moved.": `--text-body-*`,
     `--color-text-muted`, separada `--space-2` del título.
  4. **"Back to home"** → `/en/`: el mismo botón secundario con flecha ← que "Volver al inicio"
     (spec 013), separado `--space-5`.
- **`<title>`**: "Página no encontrada · Page not found — {profile.name}" (spec 015, CA-5.2).
- **Momento protagonista**: el descifrado del "404" (spec 013), sin cambios.

### Imagen Open Graph en inglés

- **Archivo**: `public/og-image-en.png`, PNG 1200×630 ≤ 300 kB, con la composición, medidas y
  tokens de `designs/012-seo-metadata/design.md` (marca, tarjeta con borde luminoso, ubicación,
  nombre, rol y etiquetas de `featuredStack`).
- **Textos**: ubicación y rol de la entrada en inglés de `profile` (derivada de `docs/cv.en.md`);
  nombre y stack sin cambios. Los textos del artboard ("State of Mexico, Mexico", "Backend / Full
  Stack Software Engineer") son provisionales hasta que el usuario apruebe `docs/cv.en.md`.

## Componentes

- **Barra de navegación** (sistema, spec 010): nuevo punto de corte y selector al final.
- **Selector de idioma** (nuevo patrón): idioma actual con punto de luz, barra y enlace al otro
  idioma; estados reposo, hover y foco.
- **Pantalla 404** (spec 013): añade el bloque en inglés con separador.
- **Botón secundario con icono** (sistema) para "Back to home".
- **Imagen OG** (spec 012): variante en inglés.

## Especificación de movimiento

### M-1 — Hover y foco del selector

- **Disparador**: hover o foco de teclado en el enlace del otro idioma.
- **Elementos**: el enlace.
- **Propiedades**: `color` y `text-decoration-color`.
- **Duración / easing**: `--duration-fast` / `--ease-out`.
- **Estado inicial → final**: `--color-text-secondary` sin subrayado → `--color-text` con
  subrayado `--color-glow`; el foco añade `--focus-ring`.
- **Implementación**: CSS.
- **Justificación de Motion**: no aplica (sin Motion).
- **Reduced motion**: cambio inmediato.
- **Táctil**: sin hover; el toque navega directamente.
- **Fotogramas en canvas**: `A · Índice — Escritorio 1440`, franjas 2 (hover) y 3 (foco).

### M-2 — Destino del selector según la sección activa

- **Disparador**: cambia la sección activa (M-2 de la spec 010), con JavaScript activo.
- **Elementos**: el `href` del enlace del otro idioma (sin cambio visual).
- **Comportamiento**: con una sección activa, el enlace apunta a la sección equivalente del otro
  idioma (`/#proyectos` ↔ `/en/#projects`); sin sección activa (hero), al inicio de la otra home.
  La correspondencia entre anclas vive en un único lugar (spec 015, CA-3.3).
- **Implementación**: el script actual de la navegación, que ya calcula la sección activa; sin
  dependencias. Cambiar de idioma es una navegación normal entre páginas (sin View Transitions).
- **Reduced motion**: no aplica (sin animación); el salto a la sección del otro idioma respeta
  `scroll-behavior` de la spec 010.
- **Sin JavaScript**: el enlace lleva a la home del otro idioma.

### M-3 — 404

Sin cambios: el descifrado del "404" y el hover y foco de los botones siguen la spec 013; "Back to
home" usa el mismo M-2 de la spec 013.

**Coste**: unas líneas en el script de la navegación; el JavaScript de cada home sigue ≤ 3 kB con
gzip (spec 015, CA-6.1). Ningún efecto nuevo.

## Cambios a incorporar al sistema

Se incorporan a `designs/000-design-system/design.md` en la primera tarea del plan 015:

| Cambio | Valor | Uso |
|--------|-------|-----|
| Constante nueva "Breakpoint de navegación" | `1120px` | Menú desplegable por debajo y enlaces en línea desde ahí; sustituye al breakpoint ancho (`1024px`) solo en la barra de navegación (el de la spec 006 no cambia) |
| `--nav-row-height` (uso) | — | "Filas del menú de navegación por debajo de 1120px" |
| Patrón "Barra de navegación" | — | Desde 1120px enlaces en línea con el selector de idioma como último elemento; por debajo, el selector a la izquierda del botón "Menú" |
| Patrón nuevo "Selector de idioma" | — | Anatomía y estados de [Composición](#barra-de-navegación-con-selector) |

Sin tokens nuevos.

## Accesibilidad

- **Contraste** (sobre `--color-nav-bg` ≈ `--color-bg`): idioma actual `--color-text` 17.1:1;
  enlace `--color-text-secondary` 13.5:1; barra decorativa exenta; foco `--color-glow` 11.1:1. En
  la 404: "Page not found" `--color-text-secondary` 13.5:1, línea `--color-text-muted` 6.8:1,
  etiqueta "EN" decorativa.
- **Estructura del selector**: `nav` con `aria-label` "Idioma" / "Language"; el actual como texto
  con `aria-current="true"`; el otro como `a` con `hreflang`, `lang` y nombre accesible "English" /
  "Español". El punto de luz y la barra, `aria-hidden`.
- **Teclado**: marca → "Menú" (por debajo de 1120px) → enlaces → selector → contenido, con el foco
  visible del sistema (CA-3.4); objetivo táctil ≥ 44px (`--control-height`). Por debajo de 1120px
  el selector se ve a la izquierda de "Menú" aunque se recorra después (ver Composición).
- **404**: un único `h1` (español); el bloque inglés con `lang="en"` para que los lectores de
  pantalla cambien de voz; separador decorativo oculto.
- **Sin JavaScript y reduced motion**: todo visible y utilizable; el selector lleva a la home del
  otro idioma.

## Anti-clichés

- **Banderas o icono de globo**: no se usan; el idioma se nombra con su código en mono, en el
  lenguaje de índice de la barra.
- **Animaciones sin jerarquía**: solo transiciones de color en hover y foco.
- **Gradiente morado-rosa**: solo cian y azules del sistema.
- **Datos inventados**: los textos en inglés salen de `docs/cv.en.md`, traducción aprobada de
  `docs/cv.md`.

## Registro de decisiones

| Fecha | Tipo | Pregunta / Conflicto | Decisión | Fuente |
|-------|------|----------------------|----------|--------|
| 2026-10-18 | Contradicción | El selector no cabe en la barra en línea entre 1024px y ~1120px (918px disponibles a 1024px frente a ≈ 963px necesarios) y CA-3.2 fija el menú por debajo de 1024px | Punto de corte del menú a 1120px; selector compacto (≈ 68px) desde ahí; se corrige CA-3.2 | usuario, specs/015-i18n, specs/010-navigation |
| 2026-10-18 | Brecha | Qué explorar | 3 direcciones de selector (A · Índice, B · Interruptor, C · Marca), 3 composiciones de 404 (A · Apilado, B · Columnas, C · Nota) y la imagen OG en inglés | usuario |
| 2026-10-18 | Diseño | Selector de idioma | A · Índice, sin combinar | usuario |
| 2026-10-18 | Diseño | 404 bilingüe | A · Apilado, sin combinar | usuario |
| 2026-10-18 | Refinamiento | Posición del selector en móvil (el canvas lo mostraba antes de "Menú") | A la derecha del botón "Menú", último elemento de la barra como en escritorio, para que el orden de tabulación coincida con el visual | designs/015-i18n, WCAG 2.4.3 |
| 2026-10-18 | Implícita | Separaciones del selector | `--space-1` entre piezas y padding del enlace (en el canvas inicial 6px, sin token) | designs/000-design-system |
| 2026-10-18 | Implícita | Holgura de la barra | Si desborda en la implementación, la separación entre enlaces pasa de `--space-1` a `0` | designs/015-i18n |
| 2026-10-18 | Implícita | Imagen OG en inglés | Composición de la spec 012 con ubicación y rol de `profile` en inglés; textos del canvas provisionales hasta aprobar `docs/cv.en.md` | specs/012-seo-metadata, constitution.md §8 |
| 2026-10-18 | Refinamiento | Posición del selector en móvil, revisada por el usuario durante la verificación final: el botón "Menú" a la derecha del selector "se ve mal en estética" | Por debajo de 1120px el selector pasa a la izquierda de "Menú", que queda pegado al borde derecho, solo con `order` en CSS (el DOM y el escritorio no cambian); se acepta que el orden de tabulación (Menú → selector) no coincida con el visual en esos dos elementos contiguos. Revierte el refinamiento anterior sobre la posición del selector en móvil | usuario |
