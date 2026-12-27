# Spec 019 — Hero con consola de API

- **Estado:** Terminado
- **Tamaño:** L
- **Rama:** `spec/019-hero` (sale de `redesign` y se fusiona en `redesign`, decisión 010)
- **Depende de:** 018
- **Aprobado por:** Luisander, 2026-12-21

## Objetivo

La primera pantalla de `/` y `/en/` pasa al hero de la v2. El nombre entra palabra por palabra, al lado está la foto (decisión 008) y debajo una consola que "responde" rutas de API con datos del CV. Arriba de todo aparece "Disponible para nuevos proyectos" (decisión 007). El visitante sigue viendo, también sin JavaScript, el nombre, el rol, la ubicación, el stack destacado y los tres contactos.

## Referencias

- Sistema de diseño: `designs/000-design-system/design.md` (v2): "Botón primario", "Botón secundario", "Badge de estado" (vivo), "Ventana de consola", "Foto", "Iconografía", y los patrones P-2 (inclinación de la foto), P-3 (ruta y consola) y P-5 (entrada del hero).
- Referencia navegable: `designs/000-design-system/reference/propuesta-b/src/components/Hero.astro`. Por la decisión de diseño de esta fase ("solo documentación"), no hay canvas aparte; las diferencias con la referencia se dicen en "Alcance".
- Decisiones 007 (disponibilidad en el CV), 008 (foto) y 010 (rama de integración).
- `funcionamiento.md` §3, flujo principal: pasos 1 y 3, que **no cambian**.
- Spec que se sustituye: 003 (hero). Se conservan sus reglas de contenido: los datos salen de `src/content/profile` y el hero funciona sin JavaScript.

## Arquitectura

Respeta las reglas de `arquitectura.md`; sin cambios. `HomeHero.astro` se rehace y lee el perfil, los proyectos y la experiencia de las colecciones de contenido, como hoy. La lógica pura de la consola (rutas, validación de la entrada y armado de la respuesta) va en `src/lib/api-console.ts`, con pruebas unitarias. El script del componente solo la conecta con el DOM.

**Mínimo fijo:**
- **M-1:** sin secretos.
- **M-2:** agrega la primera entrada del visitante del sitio, el campo de ruta de la consola. Se valida (CA-6), aunque no sale del navegador.
- **M-3:** el flujo principal no cambia, y su prueba (`tests/pages/home-en.test.ts`) se ajusta a la estructura nueva sin perder ningún paso (CA-12).

## Alcance

1. **CV y contenido** (S-05):
   - Se agregan a `docs/cv.md` la introducción ("Ingeniero de software backend y full stack. Diseño APIs, sistemas en tiempo real y arquitecturas que se pueden mantener. Hoy construyo un sistema POS de punta a punta en Digie.") y la disponibilidad ("Disponible para nuevos proyectos").
   - Las mismas dos líneas van traducidas en `docs/cv.en.md`.
   - El esquema de `profile` gana dos campos, `intro` y `availability`, en los dos idiomas.
2. **Texto del hero:**
   - badge vivo con la disponibilidad;
   - `h1` con el nombre, palabra por palabra, cuyo nombre accesible es el nombre completo;
   - la intro;
   - las acciones;
   - la ubicación con la hora local.
3. **Acciones:**
   - "Escríbeme" como botón primario, `mailto:` al correo del perfil. El spec 022 lo cambia a la sección de contacto.
   - "Ver proyectos" como botón secundario, a `#proyectos`.
   - **Diferencia con la referencia:** dos botones de icono, GitHub y LinkedIn, con su nombre accesible, para que el contacto siga en el hero (flujo principal, paso 3).
4. **Hora local:** la calcula el navegador con `Intl` y la zona `America/Mexico_City`. Sin JavaScript, la línea muestra solo la ubicación, nunca `--:--`.
5. **Foto:**
   - la de la referencia (400×400, sin EXIF ni GPS) pasa a `src/assets/` y se sirve optimizada con `astro:assets`;
   - proporción 4/5, `--radius-photo`, halo `--halo-lamp` y texto alternativo descriptivo;
   - `fetchpriority="high"`, porque es la candidata a LCP.
6. **Consola:**
   - ventana con su barra y un rótulo honesto: "API simulada" / "Mock API";
   - pestañas por ruta, un campo de ruta con "Enviar", estado y milisegundos;
   - la respuesta en JSON coloreado y el enlace "Ir a la sección" cuando la ruta tiene sección.
7. **Rutas:**

   | Ruta en `/` | Ruta en `/en/` | Sección |
   | --- | --- | --- |
   | `/perfil` | `/profile` | Sobre mí |
   | `/stack` | `/stack` | Tecnologías |
   | `/proyectos` | `/projects` | Proyectos |
   | `/experiencia` | `/experience` | Experiencia |
   | `/contacto` | `/contact` | Sin enlace hasta el 022 |

   Cada respuesta sale del contenido; nada se escribe a mano en el script. **Diferencia con la referencia:** se quitan los datos de la referencia que no están en el CV, como `"uso": "diario"` o `"mcp": true`.
8. **Sin JavaScript:** la consola ya muestra en el HTML la respuesta de `GET /perfil`, con `nombre`, `rol`, `ubicacion`, `stack` (el stack destacado) y `disponible`. Así se cumple el paso 1 del flujo principal. Las pestañas y el campo se desactivan hasta que el script carga.
9. **Movimiento:**
   - P-5, la entrada del hero, solo con CSS;
   - P-3, la respuesta se escribe con un caret;
   - P-2, inclinación de la foto, solo con puntero fino;
   - con movimiento reducido no hay ninguno de los tres.
10. **Limpieza:**
    - sale el hero de la v1: la tarjeta, el indicador `render(profile)`, la animación de compilación y los chips del stack;
    - sale `heroIndicator` de `i18n.ts`;
    - salen los 18 tokens de transición que solo usaba el hero (lista en "Tokens de transición" de `design.md`);
    - `hero-motion.ts` se queda, porque lo usa la 404.

## Fuera de alcance

- Navegación, barra de estado, paleta de comandos y la sección de contacto: spec 022. "Escríbeme" sigue como `mailto:` hasta entonces, y `/contacto` responde sin enlace a una sección.
- Una API real: la consola no hace peticiones de red, todo ocurre en el navegador.
- Proyectos, stack, experiencia y formación con su composición nueva: specs 020 y 021.
- La página del CV imprimible: spec 024.

## Datos

No hay base de datos. El esquema de `profile` (`src/content/schemas.ts`) gana `intro` y `availability`, los dos de texto y obligatorios, en `profile.md` y `en/profile.md`.

## API

No aplica: no hay rutas de servidor. Las "rutas" de la consola son solo de presentación.

## Pantallas

Primera pantalla de `/` y `/en/`:
- **Desde 1024 px:** texto a la izquierda; foto a la derecha, con la consola montada sobre su esquina inferior izquierda, como en la referencia.
- **Por debajo de 1024 px:** texto, foto y consola, uno debajo del otro, en una columna y con el texto centrado.

Estados de la consola: cargando (caret), 200, 404 y 400.

## Reglas que valida el servidor

No aplica: es un sitio estático. La validación de la ruta ocurre en el navegador (CA-6).

## Seguridad

| Amenaza | Qué se exige aquí | Criterio |
| ------- | ----------------- | -------- |
| S-02 Entradas sin validar | La ruta se valida antes de usarla: hasta 40 caracteres, solo `a-z`, `0-9`, `/`, `-` y `_`, sin distinguir mayúsculas. Si no pasa, responde 400 sin repetir la entrada. La respuesta se arma con nodos de texto, nunca con `innerHTML`. | CA-6 |
| S-04 Datos personales de más | La foto se publica sin metadatos. La consola solo muestra correo, GitHub, LinkedIn y la ubicación a nivel de estado. | CA-3, CA-5 |
| S-05 Datos no veraces | Todo dato de la consola y del hero sale del contenido validado. La intro y la disponibilidad están en los dos CV. | CA-1, CA-5 |
| S-07 Recursos de terceros | La foto y los iconos se sirven desde el sitio. La consola no hace peticiones de red. | CA-3, CA-5 |
| S-10 Suplantación | El rótulo de la consola dice que es simulada y no muestra un dominio ajeno (la referencia mostraba `api.luismario.dev`). | CA-5 |

## Criterios de aceptación

- **CA-1:** Dado el contenido, cuando se valida, entonces:
  - `profile` en español e inglés tiene `intro` y `availability`;
  - sus textos están en `docs/cv.md` y `docs/cv.en.md`;
  - la prueba de traducción del CV sigue pasando.
- **CA-2:** Dado `/`, sin JavaScript, cuando se carga, entonces el hero muestra, en este orden:
  - el badge vivo con "Disponible para nuevos proyectos";
  - un solo `h1`, cuyo nombre accesible es el nombre completo, con cada palabra en su máscara;
  - la intro;
  - "Escríbeme" (`mailto:` del perfil), "Ver proyectos" (`#proyectos`) y los botones de GitHub y LinkedIn con nombre accesible;
  - la ubicación.
- **CA-3:** Dada la foto, cuando se construye el sitio, entonces:
  - se sirve optimizada desde `/_astro/`, con `width`, `height`, `alt` descriptivo y `fetchpriority="high"`;
  - el archivo publicado no trae EXIF ni GPS.
- **CA-4:** Dada la consola sin JavaScript, cuando se carga `/`, entonces:
  - muestra `GET /perfil`, `200 OK` y el JSON con `nombre`, `rol`, `ubicacion`, `stack` (los cuatro del stack destacado) y `disponible: true`, sacado del perfil;
  - las pestañas y el campo están desactivados.
- **CA-5:** Dada cualquier ruta de la tabla de "Alcance", cuando se pide, entonces:
  - responde 200 con datos del contenido: el perfil, las categorías de skills, los nombres de los proyectos, las empresas de la experiencia con sus fechas, y el correo y los enlaces;
  - el rótulo dice "API simulada";
  - no se hace ninguna petición de red.
- **CA-6:** Dada una entrada en el campo, cuando se envía, entonces:
  - se normaliza: espacios fuera, minúsculas y `/` inicial;
  - una ruta válida que no existe responde 404 con la lista de rutas;
  - una entrada de más de 40 caracteres o con caracteres fuera de `a-z 0-9 / - _` responde 400 "Bad Request" sin repetirla;
  - el script no usa `innerHTML`, `outerHTML` ni `insertAdjacentHTML`.
- **CA-7:** Dada una pestaña o un envío, cuando llega la respuesta, entonces:
  - la pestaña de la ruta queda con `aria-pressed="true"` y las demás en `false`;
  - el estado y los milisegundos se actualizan;
  - "Ir a la sección" aparece con el ancla de su sección, y no aparece en `/contacto` ni en los errores;
  - la salida es una región `aria-live="polite"`.
- **CA-8:** Dado `/en/`, cuando se carga, entonces:
  - se ve lo mismo en inglés: "Available for new projects", la intro en inglés, "Email me" y "View projects";
  - las rutas son `/profile`, `/stack`, `/projects`, `/experience` y `/contact`, con las claves del JSON en inglés y los datos de `en/`.
- **CA-9:** Dado el movimiento, cuando no hay preferencia de movimiento reducido, entonces:
  - la entrada usa `@keyframes` con `--duration-hero-word`, `--stagger` y `--duration-photo`;
  - la inclinación solo se activa con `pointer: fine` y no pasa de `--tilt-max`.
  Con movimiento reducido, el hero aparece en su estado final, sin inclinación, y la respuesta aparece entera.
- **CA-10:** Dados los estilos del hero, cuando se leen, entonces:
  - solo usan tokens;
  - los botones de acción miden `--control-height`, y los controles de la consola tienen las medidas de la referencia: pestañas de `--console-tab-height` (32 px, por encima de los 24 px de WCAG 2.5.8), campo de `--console-input-height` y botón de `--console-send-height`;
  - el campo tiene `label` y foco visible;
  - las claves, cadenas, números y estados usan los colores de "Ventana de consola".
- **CA-11:** Dado el repo, cuando se busca, entonces:
  - no quedan el indicador `render(profile)`, la animación de compilación ni los 18 tokens de transición del hero;
  - `token-usage.test.ts` pasa.
- **CA-12:** Dado el sitio construido, cuando se corren las pruebas, entonces:
  - pasa la prueba del flujo principal: nombre, rol, ubicación y stack en el hero sin JavaScript, y correo, GitHub y LinkedIn en el hero y en el footer.
  Además se revisa a mano: capturas a 390 y 1440 px de `/` y `/en/` sin desbordamiento, y Lighthouse ≥ 90 en las cuatro categorías.

## Pruebas

| Criterio | Prueba |
| -------- | ------ |
| CA-1 | `tests/content/entries.test.ts` (esquema y campos), `tests/content/cv-translation.test.ts` |
| CA-2, CA-4 | `tests/components/home-hero.test.ts`, rehecha con el renderizado del componente |
| CA-3 | `tests/pages/official-url.test.ts`, ampliada: imagen en `dist/` sin marcadores EXIF ni GPS, y atributos |
| CA-5, CA-6 | `tests/lib/api-console.test.ts` (nueva): rutas, datos, normalización, 404, 400 y largo |
| CA-6, CA-7, CA-9 | `tests/components/home-hero-motion.test.ts`, rehecha: el script, sin `innerHTML`, `aria-pressed`, `pointer: fine` y movimiento reducido |
| CA-8 | `tests/components/components-locale.test.ts` y `tests/pages/home-en.test.ts` |
| CA-10 | `tests/components/home-hero-styles.test.ts`, rehecha |
| CA-11 | `tests/styles/token-usage.test.ts` y una búsqueda en `home-hero.test.ts` |
| CA-12 | `tests/pages/home-en.test.ts`, `bun run test` y `bun run build`; las capturas y Lighthouse, a mano |

## Plan de tareas

| Tarea | Archivos | Criterios | Riesgo | La hace | Depende de |
| ----- | -------- | --------- | ------ | ------- | ---------- |
| T1 CV y esquema | `docs/cv.md`, `docs/cv.en.md`, `src/content/schemas.ts`, `src/content/profile/**`, pruebas de contenido | CA-1 | Medio (S-05) | Sesión principal | — |
| T2 Lógica de la consola | `src/lib/api-console.ts`, `tests/lib/api-console.test.ts` | CA-5, CA-6 | Alto (S-02, primera entrada) | Sesión principal | T1 |
| T3 Componente | `src/components/HomeHero.astro`, `src/assets/`, `src/lib/i18n.ts`, pruebas del hero | CA-2 a CA-4, CA-7 a CA-10 | Medio | Sesión principal | T2 |
| T4 Limpieza de tokens | `design.md`, `tokens.css` | CA-11 | Bajo | Sesión principal | T3 |
| T5 Verificación | flujo principal, capturas, Lighthouse, `/odd:seguridad` | CA-12 | Alto | Sesión principal | T4 |

Todo va en la sesión principal: T2 toca la primera entrada del visitante, y T3 y T4 dependen de su forma.

## Preguntas abiertas que lo afectan

Ninguna. Decididas al redactar, el 2026-12-21:
- GitHub y LinkedIn como botones de icono en el hero;
- el stack destacado en la respuesta inicial de `/perfil`;
- la intro de la propuesta B, agregada al CV.

## Notas de implementación

- **Todo en la sesión principal**, como decía el plan.
- **Presupuesto de JavaScript:** la consola dejó la home en 3,66 kB con gzip y el spec 010 fijaba 3 kB. Luisander eligió subirlo a 8 kB por página (**decisión 011**); la isla 3D del 020 no cuenta. `site-nav-script.test.ts` mide contra el tope nuevo.
- **Tokens:**
  - se agregaron seis de composición del hero a `design.md` (`--hero-name-max-width`, `--hero-intro-max-width`, `--hero-photo-max-width`, `--hero-photo-height`, `--hero-console-width` y `--console-output-min-height`), porque la referencia usaba medidas sueltas;
  - salieron los 18 de transición del hero viejo, y quedan 39.
- **`token-usage.test.ts`:** ya no cuenta como token la propiedad local `--i`, que el componente declara en `style` para escalonar la entrada.
- **Barra fija:** la barra de navegación es fija, así que el hero reserva arriba `--nav-height` más `--space-7`. Las capturas mostraron el badge tapado en móvil; se corrigió.
- **Composición, corregida al comparar con la referencia:** la primera versión tenía la foto en 4:5 (440 × 552) y la consola dentro del flujo, así que todo se veía más grande y separado. Ahora queda igual que la referencia:
  - la foto mide 400 px de alto (token nuevo `--hero-photo-height`);
  - desde 1024 px la consola sale del flujo, empieza a la mitad de la foto y sobresale `--space-8` a la izquierda, y las columnas se separan `--space-8` + `--space-4` para que no tape el texto;
  - las listas del JSON van en una línea.

- **Consola, también corregida a pedido de Luisander:** tenía controles de 44 px y texto de 13 px, y los textos del JSON en blanco. Ahora usa las medidas de la referencia (pestañas de 32 px, campo de 36, botón de 28, etiquetas de 12 px). Los colores también son los de la referencia: claves azules, textos ámbar suave y `true` y números verdes, con tokens nuevos `--console-*` y `--color-json-*`. CA-10 se ajustó a esas medidas. Mide 470 px de alto contra 390 en la referencia, porque tiene cinco pestañas en dos filas.
- **Comparación a 390, 1024 y 1440 px (2026-12-27):** cajas medidas lado a lado con la referencia, en `/` y `/en/`. Se corrigieron tres cosas:
  - faltaba `box-sizing: border-box`, y cada borde sumaba 2 px: los botones medían 50 px en vez de 48 y la consola 422 en vez de 420;
  - a 1024 px la columna de texto se encogía a 455 px y LinkedIn caía solo a otra fila. Ahora mide 492 px (490 en la referencia) y cede la foto, que queda en 351 px de ancho contra 367;
  - el badge usaba la fuente mono; ahora usa la de texto, como la referencia, y mide lo mismo (269 × 30).
  - **Quedan distintos:** en móvil las acciones ocupan dos filas, por los botones de GitHub y LinkedIn; el espacio sobre el texto es de 48 px (82 a 1024 y 96 a 1440 en la referencia); desde 1024 px, los márgenes laterales y las separaciones siguen los tokens del sistema; y a 1024 px la intro mide 19,8 px contra 18, por la escala fluida.
- **Texto centrado por debajo de 1024 px**, a pedido de Luisander (2026-12-27): la referencia lo deja a la izquierda, pero la foto y la consola quedan centradas debajo. El contenido de la consola sigue a la izquierda.
- **Diferencias con la referencia** (además de las de "Alcance"):
  - el `h1` no usa `aria-label`: las palabras van en máscaras sin `aria-hidden`, así que el texto ya es el nombre completo;
  - el halo es un `div` con `--halo-lamp`, sin `filter: blur`;
  - el latido del badge usa el patrón P-6 con `--color-success`.
- **Textos de la consola:** las claves del JSON y el detalle del error 400 viven en `src/lib/api-console.ts` y no en `i18n.ts`, porque son el contenido de la "API" y así el script del cliente no carga todo el diccionario. La prueba de `i18n.test.ts` ignora las claves de sección (como `about`), que no son textos.
- **Limpieza:** se borró `src/lib/hero-code.ts` y su prueba. `hero-motion.ts` se queda para la 404.
- **Revisión a mano (CA-12):**
  - capturas con emulación a 390×844 y 1440×900 de `/` y `/en/`, sin desbordamiento;
  - en Chrome sin interfaz, la consola responde a las pestañas y a los envíos (200, 404 y 400), con y sin movimiento reducido. La entrada `<img src=x onerror=alert(1)>` responde 400 y no agrega elementos a la página. No hubo ninguna petición de red;
  - Lighthouse sobre `astro preview`: `/` y `/en/` 100/100/100/100, LCP 1,1 s y CLS 0.
- **Arquitectura:** respeta A-1 a A-4. La lógica pura queda en `src/lib/` y el componente solo la conecta con el DOM.
- **Diseño:** sigue el sistema v2. Las diferencias son a propósito y van documentadas arriba.
- **Seguridad:** `/odd:seguridad`, revisión completa.
  - S-02: la ruta se valida con esquema de caracteres y largo, y se arma con `textContent` y `createElement`, con pruebas.
  - S-04: la foto publicada no trae EXIF, GPS ni XMP, con prueba.
  - S-05: la intro y la disponibilidad están en los dos CV.
  - S-07: no hay recursos externos en `dist/`, solo enlaces.
  - S-10: la consola dice "API simulada".
  - S-01: sin secretos.
  - `bun audit`: los mismos 6 avisos moderados al implementar. El 2026-12-27 se publicaron 6 más de `domutils` 3.2.2, 2 de ellos altos: dependencia del build, sin parche compatible (ver "Pendientes" en `docs/seguridad.md`). Este spec no cambia dependencias.
  - Sin hallazgos nuevos en el código del spec.
- **Cierre:** PR #9 fusionado en `redesign` el 2026-12-27, con CI y vista previa de Vercel en verde.

### Consumo

<!-- La escriben solos los hooks de odd en la rama del spec. -->

<!-- odd-consumo:rama:spec/019-hero -->
Rama `spec/019-hero` en este equipo (carril L, plugin odd 0.5.0). Lo actualizan solos los hooks de odd al terminar cada respuesta.

| Quién | Modelo | Respuestas | Entrada (sin caché + escritura) | Lectura de caché | Salida | Minutos activos | Costo estimado (USD) |
| ----- | ------ | ---------- | ------------------------------- | ---------------- | ------ | --------------- | -------------------- |
| Sesión principal | claude-opus-5-5 | 116 | 739,844 | 30,723,982 | 106,689 | 69 | $14.20 |
| Sesión principal | claude-opus-5-6 | 29 | 157,634 | 4,356,329 | 22,572 | 25 | $4.32 |
| **Total** | claude-opus-5-5 | 116 | 739,844 | 30,723,982 | 106,689 |  | $14.20 |
| **Total** | claude-opus-5-6 | 29 | 157,634 | 4,356,329 | 22,572 |  | $4.32 |

**Costo estimado total:** $18.51 (precios del 2026-12-14 de `.claude/odd-precios.json`).
<!-- odd-datos:{"tipo":"rama","rama":"spec/019-hero","carril":"L","version":"0.5.0","desde":"2026-12-21T20:14:05.723Z","respuestas":145,"entrada":318,"escrituraCache":897160,"lecturaCache":35080311,"salida":129261,"minutos":94,"costo":18.5147869,"porModelo":{"claude-opus-5-5":{"respuestas":116,"entrada":244,"escrituraCache":739600,"lecturaCache":30723982,"salida":106689},"claude-opus-5-6":{"respuestas":29,"entrada":74,"escrituraCache":157560,"lecturaCache":4356329,"salida":22572}}} -->
<!-- /odd-consumo:rama:spec/019-hero -->
