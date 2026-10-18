---
id: 015
title: Versión en inglés
status: done
created: 2026-10-02
updated: 2026-10-18
depends_on: [001, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014]
---

# Versión en inglés

## Objetivo

Servir el sitio también en inglés para que reclutadores y clientes que no leen español puedan
evaluar el perfil del autor. La home en español sigue en `/` sin cambios de contenido y la
versión en inglés se publica en `/en/` como traducción fiel, escrita de antemano y aprobada por
el autor (sin traducción automática). Un selector "ES / EN" en la barra de navegación permite
pasar de un idioma a otro, y los buscadores reciben cada versión enlazada con la otra.

## Historias de usuario

- **HU-1**: Como reclutador que no lee español, quiero leer todo el portafolio en inglés, para
  evaluar el perfil sin traducirlo yo.
- **HU-2**: Como autor, quiero que el texto en inglés sea una traducción fiel y aprobada de mi
  CV, para que el sitio siga sin datos inventados.
- **HU-3**: Como visitante, quiero cambiar de idioma desde la barra de navegación sin perder la
  sección en la que estoy.
- **HU-4**: Como autor, quiero que buscadores y redes sociales reconozcan cada versión en su
  idioma, para que cada visitante encuentre y comparta la adecuada.
- **HU-5**: Como visitante que llega a una ruta inexistente, quiero entender el mensaje sea cual
  sea mi idioma.
- **HU-6**: Como visitante, quiero que la versión en inglés sea tan ligera y accesible como la
  española.

## Criterios de aceptación

### HU-1

- **CA-1.1**
  - **Dado** el sitio generado con `bun run build`
  - **Cuando** inspecciono `dist/en/index.html` sin ejecutar JavaScript
  - **Entonces** existe, tiene `<html lang="en">`, contiene el hero, las seis secciones, la
    navegación y el footer en el mismo orden que `dist/index.html`, y las secciones tienen estos
    ids y textos de `h2`: `about` "About me", `tech-stack` "Tech stack", `projects`
    "Projects", `experience` "Professional experience", `education` "Education" y `languages`
    "Languages"
- **CA-1.2**
  - **Dado** `dist/en/index.html`
  - **Cuando** inspecciono su navegación
  - **Entonces** el `<nav>` tiene la etiqueta accesible "Main", el botón del menú móvil el
    texto "Menu", y los seis enlaces son, en orden: "About" → `#about`, "Tech stack" →
    `#tech-stack`, "Projects" → `#projects`, "Experience" → `#experience`, "Education" →
    `#education` y "Languages" → `#languages`; la marca "LMGV" enlaza a `#top`
- **CA-1.3**
  - **Dado** `dist/en/index.html`
  - **Cuando** inspecciono sus textos
  - **Entonces** todos los textos de interfaz están en inglés según la tabla "Textos de
    interfaz" de esta spec (estados "Completed" / "In progress", grupos "Hands-on experience" /
    "Focus", lista de contacto "Contact", nombres accesibles de los enlaces de contacto, rutas
    decorativas en mono y código decorativo del hero) y todos los datos profesionales salen de
    las entradas en inglés de las colecciones; ningún texto, en ningún idioma, está incrustado
    en componentes
- **CA-1.4**
  - **Dado** los textos de interfaz de ambos idiomas
  - **Cuando** se ejecutan los tests
  - **Entonces** se definen en un único lugar por idioma, ambos idiomas tienen exactamente las
    mismas claves y ningún valor está vacío
- **CA-1.5**
  - **Dado** `dist/index.html`
  - **Cuando** lo comparo con la versión anterior a esta spec
  - **Entonces** su contenido en español, sus anclas, su `<title>` y su meta description no
    cambian; solo se añaden el selector de idioma y los metadatos de HU-4

### HU-2

- **CA-2.1**
  - **Dado** `docs/cv.en.md`
  - **Cuando** se completa su traducción
  - **Entonces** existe, es una traducción al inglés de `docs/cv.md` sin datos añadidos ni
    quitados, conserva sin traducir los nombres propios, los nombres de proyectos y las
    tecnologías, y el usuario aprobó la traducción (verificación: revisión y aprobación
    explícita del usuario)
- **CA-2.2**
  - **Dado** `docs/cv.md` y `docs/cv.en.md`
  - **Cuando** se ejecutan los tests
  - **Entonces** ambos tienen el mismo número de categorías de habilidades, proyectos,
    experiencias, formaciones e idiomas, con los mismos ítems por categoría y los mismos
    logros por proyecto y experiencia; y coinciden exactamente en nombre, correo, URLs de
    GitHub y LinkedIn, nombres y stack de los proyectos, empresa, institución, abreviatura y
    años
- **CA-2.3**
  - **Dado** las colecciones de contenido
  - **Cuando** se ejecutan los tests
  - **Entonces** cada entrada existe en español y en inglés, ambas validan el mismo esquema,
    las entradas en inglés coinciden con `docs/cv.en.md` igual que las españolas con
    `docs/cv.md`, y los campos que no se traducen (`order`, `status`, bloque destacado, `stack`,
    años, correo y URLs) son idénticos en los dos idiomas
- **CA-2.4**
  - **Dado** `docs/constitution.md` y `docs/workflow.md`
  - **Cuando** se guarda esta spec
  - **Entonces** el principio §9 recoge la versión en inglés con `docs/cv.en.md` como fuente,
    y el roadmap incluye la fila 015 con sus reglas actualizadas (página `/en/` y anclas en
    inglés en ella)

### HU-3

- **CA-3.1**
  - **Dado** `dist/index.html` y `dist/en/index.html` sin ejecutar JavaScript
  - **Cuando** inspecciono la cabecera
  - **Entonces** contiene un selector de idioma con la etiqueta accesible "Idioma" (en
    español) o "Language" (en inglés) que muestra "ES" y "EN": el idioma actual no es un enlace
    y lleva `aria-current="true"`; el otro es un enlace a la home del otro idioma (`/en/` o `/`)
    con `hreflang` y `lang` de su idioma y nombre accesible "English" o "Español"
- **CA-3.2**
  - **Dado** cualquier ancho de pantalla, con o sin JavaScript
  - **Cuando** carga cualquiera de las dos homes
  - **Entonces** el selector es visible en la barra sin abrir el menú (por debajo de 1120px,
    punto de corte del menú fijado en el diseño, queda fuera del desplegable "Menú" / "Menu")
- **CA-3.3**
  - **Dado** un visitante con JavaScript activo cuya sección activa es, por ejemplo,
    "Proyectos"
  - **Cuando** pulsa el enlace del otro idioma
  - **Entonces** llega a la sección equivalente del otro idioma (`/#proyectos` → `/en/#projects`
    y viceversa); si no hay sección activa (se ve el hero) llega al inicio de la otra home; la
    correspondencia entre anclas se define en un único lugar (verificación: lógica por test y
    revisión manual)
- **CA-3.4**
  - **Dado** un visitante que navega con teclado
  - **Cuando** recorre la cabecera con Tab
  - **Entonces** alcanza el enlace del selector antes del contenido de `main`, en el orden
    visual fijado en el diseño, con el foco visible del sistema de diseño

### HU-4

- **CA-4.1**
  - **Dado** `dist/index.html` y `dist/en/index.html`
  - **Cuando** inspecciono sus `head`
  - **Entonces** ambas tienen tres `<link rel="alternate">`: `hreflang="es"` →
    `https://personal-portfolio-lemon-three-51.vercel.app/`, `hreflang="en"` →
    `https://personal-portfolio-lemon-three-51.vercel.app/en/` y `hreflang="x-default"` → la URL
    de la home en español, construidos a partir de `site`; y la canónica de cada una apunta a
    su propia URL
- **CA-4.2**
  - **Dado** `dist/en/index.html`
  - **Cuando** inspecciono sus metadatos
  - **Entonces** el `<title>` es "{name} — {rol en inglés}", la meta description es el resumen
    en inglés, `og:locale` es `en_US` con `og:locale:alternate` `es_MX`, `og:image` es la URL
    absoluta de `/og-image-en.png` y el resto de etiquetas Open Graph siguen la regla de la
    spec 012 con los datos en inglés; en `dist/index.html`, `og:locale` sigue siendo `es_MX` y
    se añade `og:locale:alternate` `en_US`
- **CA-4.3**
  - **Dado** `dist/en/index.html`
  - **Cuando** inspecciono su JSON-LD
  - **Entonces** hay uno solo, de tipo `Person`, con la misma estructura que el de la home en
    español (spec 012), `jobTitle` y `address` en inglés tomados de la colección en inglés, y
    `url` igual a la canónica de `/en/`
- **CA-4.4**
  - **Dado** `dist/sitemap.xml`
  - **Cuando** lo inspecciono
  - **Entonces** contiene exactamente dos `<url>`: la home en español y `/en/`; la 404 no
    aparece
- **CA-4.5**
  - **Dado** `public/og-image-en.png`
  - **Cuando** se ejecutan los tests
  - **Entonces** existe, es un PNG de 1200×630 px de 300 kB como máximo y sigue el diseño de la
    imagen en español con los textos en inglés (verificación: revisión manual contra el diseño)

### HU-5

- **CA-5.1**
  - **Dado** `dist/404.html`
  - **Cuando** inspecciono su `main`
  - **Entonces** después del "404" contiene el bloque en español de la spec 013 ("Página no
    encontrada", su texto y "Volver al inicio" → `/`) y, a continuación, un bloque con
    `lang="en"` con "Page not found", "The page you're looking for doesn't exist or has been
    moved." y "Back to home" → `/en/`; la página sigue teniendo un único `h1` (el español)
- **CA-5.2**
  - **Dado** `dist/404.html`
  - **Cuando** inspecciono su `head`
  - **Entonces** su `<title>` es "Página no encontrada · Page not found — {profile.name}", el
    resto del `head` sigue la spec 013 (`noindex`, sin canónica, Open Graph ni JSON-LD), y no
    tiene selector de idioma; ni el descifrado del "404" ni su JavaScript cambian

### HU-6

- **CA-6.1**
  - **Dado** el sitio generado
  - **Cuando** mido el JavaScript de cliente de cada home en `dist/`
  - **Entonces** su tamaño total comprimido con gzip es ≤ 3 kB, no depende de ningún paquete y
    solo implementa la animación del hero, el spotlight común, el revelado común y el script de
    la navegación (menú, sección activa y destino del selector de idioma)
- **CA-6.2**
  - **Dado** el `package.json` y la configuración de Astro
  - **Cuando** los comparo con los de la spec 014
  - **Entonces** no se añade ninguna dependencia; si se usa la internacionalización integrada
    de Astro, el español es el idioma por defecto sin prefijo, y `vercel.json` sigue sin
    redirecciones ni reescrituras (spec 014, CA-2.3)
- **CA-6.3**
  - **Dado** los estilos del selector y de la 404 bilingüe
  - **Cuando** se ejecutan los tests
  - **Entonces** solo usan tokens del sistema de diseño (ningún color, tamaño, espaciado o
    duración literal)
- **CA-6.4**
  - **Dado** `/` y `/en/` servidas con `bun run preview`
  - **Cuando** se ejecuta Lighthouse (móvil) en cada una
  - **Entonces** ambas obtienen ≥ 90 en Performance, Accessibility, Best Practices y SEO, y la
    auditoría de SEO no marca ningún fallo de `hreflang`
- **CA-6.5**
  - **Dado** el sitio publicado en producción
  - **Cuando** lo compruebo tras el despliegue
  - **Entonces** `/en/` responde 200 con sus seis secciones, `/` sigue respondiendo igual que
    en la spec 014 y una ruta inexistente bajo `/en/` responde 404 con la página bilingüe
    (verificación: manual en producción)

## Contenido

Fuentes: `docs/cv.md` (español) y `docs/cv.en.md` (traducción al inglés, nueva, aprobada por el
usuario). Ningún dato profesional nuevo.

### Qué se traduce y qué no

| Dato | En inglés |
|------|-----------|
| Rol, ubicación, resumen, experiencia práctica y enfoque | Traducidos en `docs/cv.en.md` |
| Categorías e ítems de habilidades descriptivos (p. ej. "Linux (nivel básico)", "Android nativo (Java, Kotlin)", "APIs REST") | Traducidos |
| Nombres de tecnologías (TypeScript, Laravel 12, PostgreSQL…) | Sin traducir |
| Nombres de proyectos | Sin traducir (ya están en inglés) |
| Logros de proyectos y experiencia | Traducidos |
| Puesto, periodo y duración de la experiencia | Traducidos ("mayo – agosto de 2025" → "May – August 2025") |
| Titulación y especialidad | Traducidas |
| Institución y abreviatura `UTCGG` | Sin traducir (nombre propio) |
| Idiomas, niveles y etiquetas | Traducidos ("Lengua materna" → "Native"); `B2` sin cambios |
| Nombre, correo, GitHub y LinkedIn | Sin cambios |

### Textos de interfaz

| Español | Inglés |
|---------|--------|
| Sobre mí (`#sobre-mi`) | About me (`#about`); enlace de la nav: "About" |
| Tecnologías (`#tecnologias`) | Tech stack (`#tech-stack`) |
| Proyectos (`#proyectos`) | Projects (`#projects`) |
| Experiencia profesional (`#experiencia`); nav: "Experiencia" | Professional experience (`#experience`); nav: "Experience" |
| Formación (`#formacion`) | Education (`#education`) |
| Idiomas (`#idiomas`) | Languages (`#languages`) |
| Experiencia práctica / Enfoque | Hands-on experience / Focus |
| Finalizado / En curso | Completed / In progress |
| Menú · Principal | Menu · Main |
| Contacto · Correo | Contact · Email |
| Idioma (selector) · Español | Language (selector) · English |
| Página no encontrada · La ruta que buscas no existe o se ha movido. · Volver al inicio | Page not found · The page you're looking for doesn't exist or has been moved. · Back to home |

Las rutas decorativas en mono de los encabezados de sección y el código decorativo del hero se
generan a partir de estos datos en el idioma de cada página.

### Cambios en la documentación (aprobados por el usuario)

- `docs/constitution.md` §9 pasa a decir: «**Idioma**: código, identificadores y commits en
  inglés; documentación en español. El contenido del sitio está en español (idioma principal) y
  se ofrece además en inglés como traducción fiel aprobada por el usuario, cuya única fuente es
  `docs/cv.en.md`, traducción de `docs/cv.md` sin datos nuevos.»
- `docs/workflow.md`: fila `015 | i18n` en el roadmap; las reglas "Una sola página" y "Anclas en
  español" admiten la home en inglés en `/en/` con anclas en inglés; la tabla de fuentes añade
  `docs/cv.en.md`.

## Diseño

- **Canvas**: https://claude.ai/artifact/9DY16FKnibfWRNGYo1pv6y
- **Especificación**: [`designs/015-i18n/design.md`](../../designs/015-i18n/design.md)

Selector **A · Índice**: "ES / EN" en mono como último elemento de la barra en todos los anchos
(a la derecha del botón "Menú" por debajo de 1120px), con el punto de luz en el idioma actual. 404
**A · Apilado**: la de la spec 013 sin cambios y, debajo, el bloque en inglés con separador "EN".
Imagen Open Graph en inglés con la composición de la spec 012. El menú desplegable pasa a
mostrarse por debajo de 1120px (antes 1024px).

## Fuera de alcance

- Traducción automática o servicios externos de traducción.
- Detección del idioma del navegador, avisos sugeridos y redirecciones automáticas.
- Recordar la preferencia de idioma (cookies o almacenamiento local).
- Otros idiomas además de español e inglés.
- Prefijo `/es/` para el español y cambios en la URL de la home actual.
- 404 separada por idioma (exigiría reescrituras, prohibidas por la spec 014).
- Traducir nombres de proyectos, tecnologías o de la institución.
- Traducir specs, planes, diseños y demás documentación (sigue en español).
- Dominio propio y cambios en `vercel.json`.

## Registro de decisiones

| Fecha | Tipo | Pregunta / Conflicto | Decisión | Fuente |
|-------|------|----------------------|----------|--------|
| 2026-10-02 | Brecha | Tipo de "traductor" | Versión en inglés escrita de antemano y generada en la build; sin traducción automática ni JS de terceros | usuario, constitution.md §3 y §7 |
| 2026-10-02 | Contradicción | Constitución §9 ("contenido del sitio … en español") vs. un sitio en inglés | Se edita §9: español como idioma principal e inglés como traducción fiel con fuente `docs/cv.en.md` | usuario, constitution.md |
| 2026-10-02 | Contradicción | Constitución §8 (contenido profesional solo de `docs/cv.md`) vs. textos en inglés | `docs/cv.en.md`, traducción fiel redactada por Claude y aprobada por el usuario; tests de equivalencia con `docs/cv.md` | usuario, constitution.md §8 |
| 2026-10-02 | Brecha | Estructura de URLs | `/` español (sin cambios) y `/en/` inglés | usuario |
| 2026-10-02 | Brecha | Ubicación del selector | En la barra de navegación, visible también en móvil fuera del desplegable; supera "selector de idioma" del fuera de alcance de 010 (las specs cerradas no se editan) | usuario, specs/010-navigation |
| 2026-10-02 | Brecha | Detección del idioma del navegador | No: solo el selector; sin redirecciones | usuario, specs/014-deployment |
| 2026-10-02 | Brecha | Anclas en inglés | Traducidas: `about`, `tech-stack`, `projects`, `experience`, `education`, `languages` | usuario |
| 2026-10-02 | Brecha | Imagen Open Graph de `/en/` | PNG propio `og-image-en.png` con textos en inglés; `og:locale` `en_US` | usuario, specs/012-seo-metadata |
| 2026-10-02 | Brecha | 404 con un solo `404.html` en Vercel | 404 bilingüe: bloque en español y bloque en inglés con enlaces a `/` y `/en/` | usuario, specs/013-not-found-page, specs/014-deployment |
| 2026-10-02 | Brecha | Destino del selector | Con JS, la sección equivalente del otro idioma; sin JS o sobre el hero, el inicio de la otra home | usuario |
| 2026-10-02 | Brecha | Formato del selector | "ES / EN" con el idioma actual marcado (`aria-current`) y el otro como enlace | usuario |
| 2026-10-02 | Contradicción | `docs/workflow.md`: "La única página adicional es la 404" y "Anclas en español" | Las reglas admiten `/en/` con anclas en inglés; se añade la fila 015 al roadmap | usuario (al aprobar), docs/workflow.md |
| 2026-10-02 | Implícita | `hreflang` y sitemap | `hreflang` es/en/x-default en ambas homes; sitemap con dos URL; supera el fuera de alcance de 012 (`hreflang`) y su CA-1.2 (una sola URL) | specs/012-seo-metadata |
| 2026-10-02 | Implícita | `lang` del documento | `lang="en"` en `/en/`; 001 CA-2.2 (`lang="es"`) sigue valiendo para la home en español | specs/001-foundation |
| 2026-10-02 | Implícita | Textos de la 404 | `h1` único en español; bloque inglés con `lang="en"`; título bilingüe; supera 013 CA-1.1 y CA-1.2 | specs/013-not-found-page |
| 2026-10-02 | Implícita | JavaScript | Presupuesto de la home ≤ 3 kB con gzip, sin dependencias; el destino del selector se suma al script de la navegación | constitution.md §3, specs/010-navigation |
| 2026-10-02 | Implícita | Dependencias | Ninguna nueva; si hace falta, i18n integrada de Astro con español sin prefijo | constitution.md §1 |
| 2026-10-02 | Implícita | Textos de interfaz | Un único lugar por idioma con las mismas claves (tests) | constitution.md §4 |
| 2026-10-18 | Contradicción | El selector no cabe en la barra en línea entre 1024px y ~1120px y CA-3.2 fijaba el menú por debajo de 1024px | El menú desplegable pasa a mostrarse por debajo de 1120px; se corrige CA-3.2; supera el punto de corte de 1024px de la spec 010 (CA de menú y barra en línea) | usuario, /design-spec, specs/010-navigation |
| 2026-10-18 | Contradicción | El usuario reescribe el texto de "Desarrollo asistido por IA" en `docs/cv.md` y `docs/cv.en.md` (Claude Code, validación de arquitectura y control de calidad) vs. CA-1.5 (el contenido en español de la home no cambia) | Se acepta como excepción a CA-1.5, a petición del usuario durante T01: cambia ese único texto de la sección de tecnologías en español | usuario |
| 2026-10-18 | Contradicción | El usuario actualiza DentissaApp — Dental Practice Management Platform en `docs/cv.md` (sigue finalizado; en producción en DigitalOcean con Let's Encrypt, Cloudflare y UFW, Cloudflare R2 para la galería y las certificaciones, colas de Laravel para WhatsApp y correos, pruebas con PHPUnit, Pest y Mockery) vs. "Ningún dato profesional nuevo" y CA-1.5 | Se acepta como excepción, a petición del usuario durante T01, para traducir el CV una sola vez: cambian los logros y el stack de ese proyecto en la home en español; las nuevas tecnologías no se añaden a "Habilidades técnicas" (spec futura) | usuario |
| 2026-10-18 | Diseño | Selector, 404 bilingüe e imagen OG | Selector A · Índice ("ES / EN" mono al final de la barra, punto de luz en el actual); 404 A · Apilado; imagen OG con la composición de la spec 012; sin tokens nuevos; constante "breakpoint de navegación" (1120px) y patrón "Selector de idioma" a incorporar al sistema en la primera tarea del plan | /design-spec |
| 2026-10-18 | Cierre | Estado de la spec | `done`: plan 015 completado (T01–T11), 1082 tests y build en verde, Lighthouse móvil ≥ 99 en `/` y `/en/`, y producción comprobada (`/en/` 200 con sus seis secciones, `/` sin cambios salvo lo aprobado, `/en/` inexistente → 404 bilingüe). Refinamiento final: en móvil el selector se muestra a la izquierda de "Menú" | /implement |
