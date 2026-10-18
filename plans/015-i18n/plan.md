---
id: 015
title: Versión en inglés
spec: specs/015-i18n/spec.md
design: designs/015-i18n/design.md
status: done
created: 2026-10-18
updated: 2026-10-18
---

# Plan — Versión en inglés

Leyenda: `[ ]` pendiente · `[x]` hecha · `[-]` obsoleta · una tarea `[ ]` con línea
**Bloqueo** está detenida por `/implement` hasta resolver una brecha.

## Resumen

| Capa | Tareas |
|------|--------|
| Datos y fuentes | T01, T02, T03 |
| Estructura estática | T04, T05, T06 |
| Estilos e interacción | T07, T08, T11 |
| Pulido | T09 |
| Verificación final | T10 |

## Cobertura de criterios

| Criterio | Tareas |
|----------|--------|
| CA-1.1 | T05 |
| CA-1.2 | T03, T05 |
| CA-1.3 | T03, T04, T05 |
| CA-1.4 | T03 |
| CA-1.5 | T02, T04, T06 |
| CA-2.1 | T01 |
| CA-2.2 | T01 |
| CA-2.3 | T02 |
| CA-2.4 | T10 |
| CA-3.1 | T07 |
| CA-3.2 | T07, T11 |
| CA-3.3 | T03, T08 |
| CA-3.4 | T07, T11 |
| CA-4.1 | T06 |
| CA-4.2 | T06 |
| CA-4.3 | T06 |
| CA-4.4 | T06 |
| CA-4.5 | T06, T10 |
| CA-5.1 | T09 |
| CA-5.2 | T03, T09 |
| CA-6.1 | T08, T10 |
| CA-6.2 | T05, T10 |
| CA-6.3 | T07, T09 |
| CA-6.4 | T10 |
| CA-6.5 | T10 |

## Tareas

### [x] T01 — Traducción del CV e incorporación al sistema de diseño

- **Criterios**: CA-2.1, CA-2.2
- **Diseño**: "Cambios a incorporar al sistema" de `designs/015-i18n/design.md`
- **Archivos**: `docs/cv.en.md` (crear), `tests/content/cv-translation.test.ts` (crear),
  `designs/000-design-system/design.md` (modificar)
- **Qué hacer**:
  - `docs/cv.en.md`: traducción fiel de `docs/cv.md` con la misma estructura de encabezados
    (en inglés), sin datos añadidos ni quitados, según la tabla "Qué se traduce y qué no" de la
    spec: nombres propios, proyectos, tecnologías, institución y `UTCGG` sin traducir; nombre,
    correo, GitHub y LinkedIn sin cambios.
  - Presentar la traducción completa al usuario y esperar su **aprobación explícita** antes de
    cerrar la tarea.
  - Sistema de diseño: constante "Breakpoint de navegación" (`1120px`), uso de
    `--nav-row-height` por debajo de 1120px, patrón "Barra de navegación" con el selector como
    último elemento y patrón nuevo "Selector de idioma"; entrada en su registro. Sin tokens nuevos.
- **Test**: lee `cv.md` y `cv.en.md` y comprueba el mismo número de categorías de habilidades,
  proyectos, experiencias, formaciones e idiomas; los mismos ítems por categoría y los mismos
  logros por proyecto y experiencia; y que coinciden exactamente nombre, correo, URLs, nombres y
  stack de los proyectos, empresa, institución, abreviatura y años.
- **Terminado cuando**:
  - Test en verde; `bun run test` y `bun run build` en verde.
  - El usuario aprobó `docs/cv.en.md`.
  - `designs/000-design-system/design.md` recoge los cambios del diseño 015.

### [x] T02 — Entradas en inglés y filtro por idioma

- **Criterios**: CA-2.3, CA-1.5
- **Diseño**: —
- **Archivos**: `src/content/{profile,skills,projects,experience,education}/en/*.md` (crear,
  una por cada entrada actual), `src/lib/locale.ts` (crear), `src/pages/index.astro`
  (modificar), `tests/content/entries.test.ts` (modificar), `tests/lib/locale.test.ts` (crear)
- **Qué hacer**:
  - Una entrada en inglés en la subcarpeta `en/` de cada colección, con el mismo nombre de
    archivo que la española y el mismo esquema; contenido tomado de `docs/cv.en.md`.
  - `src/lib/locale.ts`: tipo `Locale` (`'es' | 'en'`), idioma por defecto `es` y función pura
    que filtra entradas de una colección por idioma según el prefijo `en/` de su id (las
    españolas conservan su id actual).
  - La home en español pasa a usar solo las entradas en español (perfil por id y colecciones
    filtradas), sin cambiar su salida.
- **Test**:
  - `locale.test.ts`: el filtro devuelve solo las entradas del idioma pedido y en español nunca
    incluye las `en/`.
  - `entries.test.ts`: cada entrada existe en los dos idiomas con el mismo nombre de archivo;
    ambas validan su esquema; las inglesas coinciden con `cv.en.md` igual que las españolas con
    `cv.md`; `order`, `status`, `featured`, `stack`, años, correo y URLs son idénticos.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - `dist/index.html` igual que antes de la tarea (sin textos en inglés).

### [x] T03 — Diccionario de interfaz y correspondencia de anclas

- **Criterios**: CA-1.2, CA-1.3, CA-1.4, CA-3.3, CA-5.2
- **Diseño**: — (textos de la tabla "Textos de interfaz" de la spec)
- **Archivos**: `src/lib/i18n.ts` (crear), `src/lib/navigation.ts`, `src/lib/status.ts`,
  `src/lib/contact.ts`, `src/lib/page-meta.ts` (modificar), `tests/lib/i18n.test.ts` (crear) y
  los tests de esas funciones (modificar)
- **Qué hacer**:
  - `src/lib/i18n.ts`: un diccionario por idioma (`es`, `en`) con las mismas claves: secciones
    (ancla, título del `h2` y texto del enlace de la nav), grupos de "Sobre mí", estados, nombres
    de contacto, etiquetas accesibles (nav, menú, contacto, selector, nombres de los idiomas),
    textos decorativos (`portfolio`, `about.md`, `markdown`, `render(profile)`) y textos de la 404.
  - Correspondencia de anclas entre idiomas derivada de las secciones (un único lugar) y función
    pura que, dado el idioma actual y la sección activa (o ninguna), devuelve la URL del otro
    idioma (`/en/#projects`, `/#proyectos`, `/en/`, `/`).
  - `navigation`, `status`, `contact` y `page-meta` reciben el idioma (o sus textos) en lugar de
    textos incrustados; los títulos de la 404 siguen la spec (CA-5.2).
- **Test**: ambos idiomas tienen exactamente las mismas claves y ningún valor vacío; las anclas y
  textos coinciden con la spec (ids, `h2` y enlaces de la nav en inglés); la correspondencia es
  biyectiva; la URL del otro idioma para cada sección y sin sección; los tests existentes de
  `navigation`, `status`, `contact` y `page-meta` siguen dando los textos españoles.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Ningún texto de interfaz queda en `src/lib/` fuera de `i18n.ts`.

### [x] T04 — Componentes sin textos incrustados

- **Criterios**: CA-1.3, CA-1.5
- **Diseño**: —
- **Archivos**: `src/components/SiteNav.astro`, `SectionHeader.astro`, `AboutSection.astro`,
  `TechStackSection.astro`, `ProjectsSection.astro`, `ProjectCard.astro`, `StatusBadge.astro`,
  `ExperienceSection.astro`, `EducationSection.astro`, `LanguagesSection.astro`,
  `HomeHero.astro`, `SiteFooter.astro` (modificar), `src/pages/index.astro` (modificar) y sus
  tests (modificar)
- **Qué hacer**: cada componente recibe un prop `locale` (o los textos ya resueltos) y toma del
  diccionario de T03 los títulos, anclas, etiquetas, nombres accesibles y textos decorativos. La
  home en español pasa `es`. Sin cambios de estilos ni de scripts.
- **Test**: los tests de componentes renderizan en `es` y siguen dando la misma salida; un test
  nuevo por componente renderiza en `en` y comprueba ids, `h2`, etiquetas y nombres accesibles en
  inglés; un test recorre `src/components/` y falla si encuentra textos de interfaz incrustados
  de la tabla de la spec.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - `dist/index.html` igual que antes de la tarea.

### [x] T05 — Home en inglés en `/en/`

- **Criterios**: CA-1.1, CA-1.2, CA-1.3, CA-6.2
- **Diseño**: home de las specs 003–011 con textos en inglés
- **Archivos**: `src/components/HomePage.astro` (crear), `src/pages/index.astro` (modificar),
  `src/pages/en/index.astro` (crear), `src/layouts/BaseLayout.astro` (modificar),
  `tests/pages/home-en.test.ts` (crear), `tests/layouts/base-layout.test.ts` (modificar)
- **Qué hacer**:
  - `HomePage.astro`: el contenido actual de la home (nav, hero, seis secciones, revelado,
    spotlight y footer) parametrizado por `locale`; carga el perfil y las colecciones del idioma
    con el filtro de T02. `index.astro` y `en/index.astro` solo lo invocan.
  - `BaseLayout`: prop `lang` (por defecto `es`) en `<html>`.
  - Código decorativo del hero con el rol en inglés (función existente con los datos en inglés).
  - Sin internacionalización integrada de Astro ni dependencias nuevas.
- **Test**: sobre el HTML generado, `/en/` tiene `lang="en"`, el hero, las seis secciones con
  sus ids y `h2` en inglés, la nav ("Main", "Menu" y los seis enlaces) y el footer en el mismo
  orden que `/`; los textos de interfaz y datos son los de la colección inglesa; `package.json`
  no añade dependencias y `vercel.json` sigue sin redirecciones ni reescrituras.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - `dist/en/index.html` existe; `dist/index.html` sin cambios.
  - Comprobación manual: `/en/` en `bun run preview`, en móvil y escritorio.

### [x] T06 — Metadatos bilingües e imagen Open Graph en inglés

- **Criterios**: CA-4.1, CA-4.2, CA-4.3, CA-4.4, CA-4.5, CA-1.5
- **Diseño**: `Imagen OG en inglés 1200×630`
- **Archivos**: `src/lib/seo.ts`, `src/components/SeoHead.astro`, `src/pages/sitemap.xml.ts`,
  `src/components/HomePage.astro` (modificar), `public/og-image-en.png` (crear),
  `tests/lib/seo.test.ts`, `tests/components/seo-head.test.ts`, `tests/pages/seo-files.test.ts`,
  `tests/public/brand-assets.test.ts` (modificar)
- **Qué hacer**:
  - `seo.ts`: URL de la home por idioma (canónica), enlaces `alternate` es/en/x-default a partir
    de `site`, `og:locale` y `og:locale:alternate` por idioma, imagen OG por idioma, JSON-LD con
    `url` de la canónica del idioma y sitemap con las dos homes.
  - `SeoHead`: recibe el idioma y emite los tres `<link rel="alternate">` y las etiquetas OG del
    idioma; título "{name} — {rol en inglés}" y descripción en inglés en `/en/`.
  - `og-image-en.png`: la composición de `og-image.png` con ubicación y rol en inglés, generada
    con el mismo método que en la spec 012 (Chrome headless, fuera del repositorio).
- **Test**: `alternate` y canónicas de cada home; OG de `/en/` (`en_US`, `es_MX`, imagen
  absoluta `og-image-en.png`) y de `/` (`es_MX` con `en_US` alternativo); un único JSON-LD
  `Person` en inglés con su `url`; sitemap con exactamente dos `<url>` y sin la 404; PNG de
  1200×630 y ≤ 300 kB; `<title>` y description de `/` sin cambios.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Comprobación manual: `og-image-en.png` contra el artboard `Imagen OG en inglés 1200×630`.

### [x] T07 — Selector de idioma en la barra

- **Criterios**: CA-3.1, CA-3.2, CA-3.4, CA-6.3
- **Diseño**: `A · Índice — Escritorio 1440`, `A · Índice — Móvil 390` · `M-1`
- **Archivos**: `src/components/SiteNav.astro` (modificar), `tests/components/site-nav.test.ts`,
  `tests/components/site-nav-styles.test.ts` (modificar)
- **Qué hacer**:
  - Estructura: `nav` del selector (`aria-label` "Idioma" / "Language") después de la nav
    principal; idioma actual con punto de luz y `aria-current="true"`, barra decorativa y enlace
    al otro idioma con `hreflang`, `lang` y nombre accesible "English" / "Español"; destino sin
    JavaScript la otra home.
  - Estilos con tokens: anatomía de `design.md`; el menú desplegable por debajo de 1120px (antes
    1024px) con el selector fuera del panel, a la derecha del botón "Menú"; sin JavaScript por
    debajo de 1120px, el selector en la primera fila junto a la marca.
  - M-1: transición de color y subrayado con `--duration-fast` / `--ease-out`, sin transición
    con reduced motion.
- **Test**: estructura y atributos del selector en `es` y `en`; orden del DOM marca → botón →
  nav → selector; media queries a 1120px; el selector no está dentro del panel; solo tokens en
  sus estilos (ningún color, tamaño, espaciado o duración literal); rama reduced motion.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Comprobación manual contra los artboards: barra en línea sin desbordar entre 1120px y 1920px
    (si desborda, separación entre enlaces a `0` según `design.md`), menú y selector por debajo
    de 1120px, sin JavaScript, foco con Tab y reduced motion.

### [x] T08 — Destino del selector según la sección activa

- **Criterios**: CA-3.3, CA-6.1
- **Diseño**: `M-2`
- **Archivos**: `src/components/SiteNav.astro` (modificar),
  `tests/components/site-nav-script.test.ts` (modificar)
- **Qué hacer**: el script de la navegación, al cambiar la sección activa, actualiza el `href`
  del enlace del otro idioma con la función de T03; sin sección activa, la home del otro idioma.
  Sin dependencias.
- **Test**: el script usa la función de T03 y actualiza el `href` del selector junto con el
  enlace activo; el JavaScript de cliente de cada home (`dist/index.html` y `dist/en/index.html`)
  suma ≤ 3 kB con gzip, sin paquetes externos.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Comprobación manual: desde "Proyectos" el enlace lleva a `/en/#projects` y viceversa; sobre
    el hero lleva al inicio de la otra home; sin JavaScript lleva a la otra home.

### [x] T09 — 404 bilingüe

- **Criterios**: CA-5.1, CA-5.2, CA-6.3
- **Diseño**: `404 · A Apilado — Escritorio 1440`, `404 · A Apilado — Móvil 390`
- **Archivos**: `src/components/NotFoundScreen.astro`, `src/pages/404.astro` (modificar),
  `tests/components/not-found.test.ts`, `tests/components/not-found-styles.test.ts` (modificar)
- **Qué hacer**: tras "Volver al inicio", el bloque `lang="en"` con separador decorativo "EN",
  `p` "Page not found", su línea y el botón secundario "Back to home" → `/en/`, todos con textos
  del diccionario de T03 y estilos con tokens según `design.md`. Título "Página no encontrada ·
  Page not found — {name}". Sin selector de idioma; el descifrado no cambia.
- **Test**: orden del bloque español y del inglés, un único `h1`, `lang="en"`, enlaces a `/` y
  `/en/`, separador `aria-hidden`; `<title>` bilingüe; `noindex`, sin canónica, OG ni JSON-LD;
  solo tokens en los estilos nuevos.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Comprobación manual contra los artboards en móvil y escritorio, con foco y reduced motion.

### [x] T11 — Selector a la izquierda de "Menú" en móvil

- **Criterios**: CA-3.2, CA-3.4
- **Diseño**: `A · Índice — Móvil 390` con el refinamiento del 2026-10-18 (Composición de
  `designs/015-i18n/design.md`)
- **Archivos**: `src/components/SiteNav.astro`, `tests/components/site-nav-styles.test.ts`
  (modificar)
- **Qué hacer**: por debajo de 1120px, el selector se ve a la izquierda del botón "Menú", que
  queda pegado al borde derecho, separados `--space-2`; solo con `order` y el margen automático
  en CSS. El DOM, el escritorio y la vista sin JavaScript no cambian.
- **Test**: por debajo de 1120px el selector lleva el margen automático, el botón y la lista van
  detrás en `order` (botón antes que lista) y el botón ya no lleva margen automático; el DOM
  sigue siendo marca → botón → nav → selector.
- **Terminado cuando**:
  - Tests en verde; `bun run test` y `bun run build` en verde.
  - Comprobación manual a 390px con y sin JavaScript, en `/` y `/en/`.

### [x] T10 — Verificación final

- **Criterios**: todos
- **Diseño**: todas las pantallas de `design.md`
- **Archivos**: `plans/015-i18n/plan.md`, `specs/015-i18n/spec.md`, `docs/workflow.md`
  (estado)
- **Qué hacer**: verificación completa de la spec; comprobar que `docs/constitution.md` §9 y
  `docs/workflow.md` recogen la spec (CA-2.4).
- **Test**: cada CA tiene al menos un test o comprobación manual (lista CA → archivo de test).
- **Terminado cuando**:
  - `bun run test` y `bun run build` en verde.
  - Reduced motion revisado en M-1, M-2 y la 404.
  - Contraste WCAG AA y navegación por teclado comprobados en las dos homes y la 404.
  - Revisión visual contra el canvas en móvil y escritorio.
  - Lighthouse (móvil) ≥ 90 en todas las categorías en `/` y `/en/` (`bun run preview`), sin
    fallos de `hreflang`.
  - En producción (manual): `/en/` responde 200 con sus seis secciones, `/` igual que en la
    spec 014 y una ruta inexistente bajo `/en/` responde 404 con la página bilingüe.

## Registro de decisiones

| Fecha | Tipo | Decisión | Motivo |
|-------|------|----------|--------|
| 2026-10-18 | Creación | Plan inicial de 10 tareas | — |
| 2026-10-18 | Planificación | Entradas en inglés en una subcarpeta `en/` de cada colección, con el mismo esquema y nombre de archivo; filtro por idioma en `src/lib/locale.ts` | Un único esquema por colección; los ids españoles no cambian y la home en español no se altera |
| 2026-10-18 | Planificación | Textos de interfaz, anclas y destino del selector en `src/lib/i18n.ts` (i18n = internationalization), incluidos los textos decorativos | CA-1.3, CA-1.4 y CA-3.3 piden un único lugar por idioma |
| 2026-10-18 | Planificación | Sin internacionalización integrada de Astro: `src/pages/en/index.astro` y un componente `HomePage` común | Basta con una ruta; ninguna configuración ni dependencia nueva (CA-6.2) |
| 2026-10-18 | Planificación | `og-image-en.png` generada como `og-image.png` (Chrome headless, fuera del repositorio) | Mismo método aprobado en la spec 012; sin dependencias |
| 2026-10-18 | Planificación | T01 incorpora al sistema el breakpoint de navegación y el patrón del selector, antes del código | El diseño 015 pide incorporarlo en la primera tarea |
| 2026-10-18 | Implementación (T01) | `docs/cv.en.md` aprobado por el usuario; "TSU" como "Associate Degree (TSU) in Information Technology" | CA-2.1 |
| 2026-10-18 | Implementación (T01) | A petición del usuario, antes de traducir: nuevo texto de "Desarrollo asistido por IA" (Claude Code, validación de arquitectura y control de calidad) y tres logros y nueve tecnologías nuevas en DentissaApp — Dental Practice Management Platform (sigue finalizado), en `docs/cv.md`, `docs/cv.en.md` y sus entradas. Archivos fuera de la tarea, confirmados: `src/content/skills/ai-assisted-development.md`, `src/content/projects/dentissa-app.md`, `docs/cv.md`, `tests/content/entries.test.ts` (el estado de cada proyecto se deriva ahora de "(en curso)" en `cv.md`) y el registro de `specs/015-i18n/spec.md` | Traducir el CV una sola vez; excepción a CA-1.5 anotada en la spec |
| 2026-10-18 | Implementación (T02) | 19 entradas en `en/`; los ids ingleses llevan el prefijo `en/` (cargador `glob` de Astro) y el filtro `entriesForLocale` separa los idiomas; `entries.test.ts` comprueba los dos CV con las mismas reglas y conserva las comprobaciones fijas en español. `dist/index.html` idéntico byte a byte al de antes de la tarea | Sin filtrar, la home recibía las dos versiones (el build falla por órdenes de categoría duplicados) |
| 2026-10-18 | Implementación (T03) | `src/lib/i18n.ts` con `UI.es`/`UI.en`, `SECTION_ANCHORS` (correspondencia de anclas, separada de los textos), `homePath`, `otherLocale` y `languageSwitchHref`; `navLinks`, `sectionAnchors`, `statusLabel`, `contactLinks` reciben el idioma (por defecto `es`); `getNotFoundMeta` con el título bilingüe de CA-5.2 (el `<title>` de `dist/404.html` cambia ya en esta tarea) | API compatible: la home en español no cambia hasta T04 |
| 2026-10-18 | Implementación (T03) | Archivo fuera de la tarea, confirmado: el script de `SiteNav.astro` usa `sectionAnchors()` en lugar de `NAV_LINKS` (y su test lo exige), y los constructores del diccionario llevan `/* @__PURE__ */` | Si no, el diccionario entero en los dos idiomas llegaba al JavaScript de la home; con el cambio solo llegan las anclas: 2359 → 2410 B con gzip (scripts unidos, método de la spec 012) |
| 2026-10-18 | Implementación (T04) | Prop `locale` opcional (por defecto `es`) en los doce componentes; cada sección toma ancla y `h2` de `UI[locale].sections` y el `headingId` es `{ancla}-title`; `index.astro` pasa `locale`. Los tests en inglés y el recorrido de textos incrustados van en un archivo nuevo, `tests/components/components-locale.test.ts`; `site-nav.test.ts` lee la clave de sección de cada componente en lugar del `id` literal | Los tests existentes en español no cambian; `NotFoundScreen.astro` queda fuera del recorrido hasta T09; `dist/index.html` idéntico byte a byte |
| 2026-10-18 | Implementación (T05) | `HomePage.astro` con la home parametrizada por `locale`; `index.astro` y `en/index.astro` solo lo invocan; `BaseLayout` con prop `lang` (por defecto `es`) | Sin i18n integrada de Astro ni dependencias nuevas |
| 2026-10-18 | Implementación (T05) | Archivos fuera de la tarea, confirmados: los 11 tests de componentes que comprueban cómo se monta la home leen `HomePage.astro` en lugar de `index.astro`; `src/lib/tech-icons.ts` (tabla de nombres ingleses → icono del nombre español para "REST APIs", "Linux (basic level)", "Native Android (Java, Kotlin)", "JWT authentication" y "JUnit for unit and integration testing") y `tests/lib/tech-icons.test.ts` | Sin la tabla, el build de `/en/` fallaba por iconos ausentes; ningún icono nuevo |
| 2026-10-18 | Implementación (T05) | `tests/pages/home-en.test.ts` genera el sitio con el CLI de Astro en `node_modules/.cache/home-en-dist` y comprueba el HTML real | Vitest ve un almacén de colecciones desfasado y no expone `build()` de Astro; el build tarda ~3 s |
| 2026-10-18 | Implementación (T05) | `dist/index.html` no queda idéntico byte a byte: el CSS de la página pasa de `index.*.css` a `HomePage.*.css` (mismo hash y contenido) y la hoja global se carga antes que la de los componentes, como en la 404 | Ningún selector de componente empata en especificidad con uno global; revisión visual de `/` sin cambios, aceptada por el usuario |
| 2026-10-18 | Implementación (T06) | `seo.ts`: `canonicalUrl(site, locale)`, `alternateLinks` (es, en y x-default → español), `og:locale` por idioma con `og:locale:alternate` del otro, imagen OG por idioma y JSON-LD con la canónica del idioma; `SeoHead` recibe `locale`; sitemap con las dos homes. `HomePage.astro` no necesitó cambios (ya pasaba `lang`) | `<title>` y description de `/` sin cambios |
| 2026-10-18 | Implementación (T06) | Archivo fuera de la tarea, confirmado: `BaseLayout.astro` pasa `lang` a `SeoHead` como `locale` | Era la única vía para que la cabecera conociera el idioma de la página |
| 2026-10-18 | Implementación (T06) | `og-image-en.png` (147 kB) generada como en la spec 012: HTML con la composición del artboard `OG-EN` y los datos de `profile/en/profile.md`, renderizado con Chrome headless fuera del repositorio; calibrado antes con la versión española frente a `og-image.png` (marca cuadrada, tarjeta en y=136, etiquetas Geist Mono 18/400) | Aprobada por el usuario frente al artboard |
| 2026-10-18 | Implementación (T07) | Selector `nav.site-lang` como último elemento de la barra ("ES / EN": actual con punto de luz y `aria-current`, barra decorativa, enlace con `hreflang`, `lang` y nombre accesible); punto de corte de la barra a 1120px; por debajo, `order` lleva la lista a su propia fila y el botón "Menú" toma el margen automático; desde 1120px el margen automático pasa a la lista para juntarla con el selector | Medido en `/` y `/en/` a 1120, 1200, 1280, 1440 y 1920px: sin desbordar y en una fila, así que la separación entre enlaces sigue en `--space-1` |
| 2026-10-18 | Implementación (T07) | Archivos fuera de la tarea: `components-locale.test.ts` (T04) y `home-en.test.ts` (T05) recogían todos los enlaces de la cabecera; ahora solo los de la nav principal | Ajuste mecánico: el enlace de idioma es un enlace más de la cabecera |
| 2026-10-18 | Implementación (T08) | El script de la navegación lee el idioma de `<html lang>`, usa `sectionAnchors(locale)` y, en cada cambio de sección activa, pone en el enlace del selector `languageSwitchHref(locale, active)` | Corrige además un fallo de T05: en `/en/` el script buscaba las anclas en español y no marcaba el enlace activo |
| 2026-10-18 | Implementación (T08) | Presupuesto de JS medido en el sitio generado (build del CLI en `node_modules/.cache/site-nav-js-dist`): scripts en línea y empaquetados, siguiendo sus `import` relativos, unidos y con gzip (`CompressionStream`). Resultado: 2687 B en cada home (antes 2579 B) | Corrige la cifra de T03 (2410 B): aquella medición no seguía el `import` de `hero-motion.*.js` desde el script del hero |
| 2026-10-18 | Verificación (T08) | En el navegador: hero de `/` → `/en/`; "Proyectos" → `/en/#projects`, que abre esa sección con "03 Projects" activo y el selector apuntando a `/#proyectos`; hero de `/en/` → `/`; sin JavaScript, `/#proyectos` → `/en/` | — |
| 2026-10-18 | Implementación (T09) | `NotFoundScreen` toma los textos de `UI.es.notFound` y `UI.en.notFound` y añade el bloque `lang="en"` (separador decorativo con `UI.en.language.code`, `p` "Page not found", línea y "Back to home" → `/en/`); separación de `--space-7` con `calc(var(--space-7) - var(--space-6))` sobre el `gap` de la pantalla. `404.astro` no necesitó cambios: el título bilingüe ya venía de T03 | Un único `h1`; descifrado y su JavaScript sin cambios |
| 2026-10-18 | Implementación (T09) | Archivo fuera de la tarea: `components-locale.test.ts` deja de excluir `NotFoundScreen.astro` del recorrido de textos incrustados, como se anotó en T04 | Ningún componente escribe ya textos de interfaz |
| 2026-10-18 | Replanificación | Durante T10 el usuario pide en móvil el selector a la izquierda de "Menú" (estética); `designs/015-i18n/design.md` y el sistema de diseño se actualizan (opción A: solo orden visual) | Nueva tarea T11 antes de la verificación final; T10 sigue siendo la última |
| 2026-10-18 | Implementación (T11) | Por debajo de 1120px: margen automático en el selector, `order: 1` en el botón "Menú" y `order: 2` en la lista; el botón deja de llevar margen automático. Medido a 390px en `/` y `/en/`: "Menú" llega al borde del contenido y el selector queda a `--space-2`; sin JavaScript, el selector junto al borde derecho y la lista debajo; escritorio sin cambios | Aprobado por el usuario |
| 2026-10-18 | Verificación (T10) | 1082 tests y build en verde; cada CA con su test o comprobación (CA-2.1 aprobación del usuario; CA-6.4 y CA-6.5 manuales); CA-1.5 comparando `dist/index.html` con el del commit anterior a la spec (worktree temporal): mismo `<title>`, descripción, ids y textos salvo las dos excepciones aprobadas en T01, y solo se añaden el selector, los `hreflang` y `og:locale:alternate`; contraste AA de los colores nuevos (texto 17.1:1, secundario 13.5:1, atenuado 6.8:1, cian 11.1:1); teclado y reduced motion revisados en T07, T09 y T11; Lighthouse (móvil, DevTools sobre `bun run preview`, medido por el usuario) en `/` y `/en/`: 100 en todas las categorías salvo un 99, sin fallos de `hreflang` | Pendiente: comprobación en producción tras el `git push` del usuario (CA-6.5) |
| 2026-10-18 | Verificación (T10) | Producción (CA-6.5): `/` 200 con `lang="es"`, mismo título y las seis anclas en español; `/en/` 200 con `lang="en"` y sus seis secciones; `/en/ruta-que-no-existe` 404 con la página bilingüe; Lighthouse en producción casi 100 (usuario) | Plan completado: plan y spec en `done` |
