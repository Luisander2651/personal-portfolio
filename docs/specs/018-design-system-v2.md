# Spec 018 — Sistema de diseño v2

- **Estado:** Terminado
- **Tamaño:** L
- **Rama:** `spec/018-design-system-v2` (sale de `redesign` y se fusiona en `redesign`, decisión 010)
- **Depende de:** ninguno
- **Aprobado por:** Luisander, 2026-12-21

## Objetivo

El sitio adopta el sistema de diseño v2, "Backend en vivo" (decisión 005): paleta tinta y ámbar, Bricolage Grotesque y JetBrains Mono, nueva escala tipográfica, y los componentes base que comparten todas las secciones (badge de estado y encabezado de sección). Las secciones existentes siguen funcionando igual, ya con la paleta y las fuentes nuevas, hasta que las specs 019 a 022 las rehagan.

## Referencias

- Sistema de diseño: `designs/000-design-system/design-v2.md` (aprobado, todavía no vigente). Lo que aplica aquí: Color, Tipografía, Espaciado, radios y bordes, Tokens de movimiento, Estilos base, y los componentes "Badge de estado" y "Encabezado de sección".
- Referencia navegable: `designs/000-design-system/reference/propuesta-b/` (`src/styles/global.css`, encabezados de `src/pages/index.astro`).
- Decisiones 005 (dirección v2) y 010 (rama de integración).
- `funcionamiento.md` §5 (el estado se transmite con texto) y §10 (movimiento, accesibilidad y rendimiento).
- Specs que se sustituyen en parte: 002 (tokens y estilos base). Mantienen su comportamiento 004 a 009, cuyas secciones solo cambian de paleta y de fuentes.

## Arquitectura

Respeta las reglas de `arquitectura.md`; sin cambios. Cambian solo estilos (`src/styles/`), dos componentes base (`StatusBadge`, `SectionHeader`), la configuración de fuentes (`astro.config.mjs`, `BaseLayout.astro`) y el documento del sistema.

**Mínimo fijo:** no agrega entradas ni secretos. El flujo principal no cambia; su prueba (`tests/pages/home-en.test.ts`) tiene que seguir pasando (CA-10).

## Alcance

1. **El sistema v2 pasa a ser el vigente:** el contenido de `design-v2.md` se mueve a `design.md` (la v1 queda en el historial de git) y `design-v2.md` desaparece. Se le agregan dos cosas:
   - **Escala de espacios estable:** `--space-1` a `--space-7` conservan los valores de la v1 (4, 8, 12, 16, 24, 32 y 48 px), y `--space-8` pasa de 88 a 72 px. Así no se encoge en silencio lo que ya existe.
   - **Tokens de transición:** los 62 tokens de la v1 que el código todavía usa se conservan con valores de la paleta nueva (por ejemplo, `--color-glow` vale el ámbar y `--color-tag-bg` vale `--color-surface`). Las medidas se quedan como en la v1. Cada spec del 019 al 022 quita los que deja de usar, y el 022 termina con la sección vacía.
2. **`src/styles/tokens.css`** declara exactamente los tokens de `design.md`.
3. **Fuentes:** Bricolage Grotesque y JetBrains Mono, variables, con la API de fuentes de Astro (proveedor Google y `swap`). Salen Geist y Geist Mono. Sin dependencias nuevas.
4. **`src/styles/base.css`**, según "Estilos base" de la v2: fondo con `--page-halo` sobre `--color-bg`, sin grid; tipografía de `h1` a `h4`; `scroll-padding-top`.
5. **Badge de estado:** las medidas de la v2, el tinte con `color-mix` y el latido del punto en "En producción" (P-6). Sin latido si hay movimiento reducido.
6. **Encabezado de sección:** la ruta decorativa pasa de `portfolio / anchor` a `GET /anchor` (`GET` en `--color-success`), a la derecha del `h2` desde 768 px y debajo en móvil, con borde inferior. Sigue oculta a los lectores de pantalla.

## Fuera de alcance

- Hero, proyectos, tecnologías, experiencia, formación e idiomas con su composición nueva: specs 019, 020 y 021. Aquí solo cambian de paleta y de fuentes.
- Navegación, footer, contacto, barra de estado, paleta de comandos y la página 404 nueva: spec 022, porque la 404 y el contacto de la propuesta usan la paleta y la barra de estado.
- Quitar el spotlight, el grid de las cards y el scramble del hero: siguen funcionando con los tokens de transición hasta que su spec los retire.
- Botones compartidos: no hay un componente de botón; cada spec lo aplica con los tokens de la v2.
- Textos y datos: no cambia ningún contenido.

## Datos

No aplica: no hay base de datos ni cambian los esquemas de contenido.

## API

No aplica: no hay rutas nuevas.

## Pantallas

No hay pantallas nuevas. En `/` y `/en/`, todas las secciones usan la paleta, las fuentes y la escala de la v2, y el badge y el encabezado de sección toman la forma de la v2. **El estado intermedio se ve mezclado a propósito:** las composiciones de la v1 con el estilo de la v2. Solo se publica en la vista previa de `redesign`, no en producción (decisión 010).

## Reglas que valida el servidor

No aplica: es un sitio estático.

## Seguridad

| Amenaza | Qué se exige aquí | Criterio |
| ------- | ----------------- | -------- |
| S-07 Recursos de terceros | Las fuentes nuevas se sirven desde el propio sitio: ningún `@font-face` ni `<link>` apunta a otro dominio en `dist/` | CA-4 |
| S-08 Dependencias | No se agregan dependencias (sin `@fontsource`) | CA-4 |

No toca S-01 a S-06, S-09 ni S-10: no hay datos, cabeceras ni URLs nuevas.

## Criterios de aceptación

- **CA-1:** Dado el repo, cuando se lee `designs/000-design-system/design.md`, entonces es la versión 2: con "Backend en vivo", la escala de espacios estable y la sección "Tokens de transición". `design-v2.md` ya no existe.
- **CA-2:** Dado `tokens.css`, cuando se compara con `design.md`, entonces declara cada token documentado con su valor (fijos, fluidos y de 768 px) y ninguno que no esté documentado.
- **CA-3:** Dados los tokens, cuando se calcula el contraste, entonces pasan AA:
  - `--color-text`, `--color-text-secondary`, `--color-text-muted`, `--color-link`, `--color-success` y `--color-warning` sobre `--color-bg`, `--color-surface` y `--color-surface-raised` (≥ 4.5:1);
  - `--color-on-accent` sobre `--color-accent` y `--color-error` sobre `--color-surface` (≥ 4.5:1);
  - `--color-accent` sobre `--color-bg` (≥ 3:1).
- **CA-4:** Dada la configuración, cuando se construye el sitio:
  - entonces se registran solo Bricolage Grotesque (`--font-bricolage`, pesos 400 a 800) y JetBrains Mono (`--font-jetbrains-mono`, pesos 400 a 600), con el proveedor Google, `swap` y los fallbacks de la v2;
  - `--font-sans` y `--font-mono` apuntan a ellas;
  - `package.json` no tiene dependencias nuevas;
  - `dist/` no carga fuentes ni hojas de estilo de otros dominios.
- **CA-5:** Dado `base.css`, cuando se lee, entonces:
  - el `body` pinta `--page-halo` sobre `--color-bg` sin líneas de grid, con la tipografía de cuerpo de la v2;
  - `h1` a `h4` usan sus tokens;
  - `html` lleva `scroll-padding-top` con `--nav-height`;
  - el desplazamiento suave solo aplica sin movimiento reducido;
  - no hay valores sueltos.
- **CA-6:** Dado un badge de cada estado, cuando se muestra, entonces:
  - usa `--badge-height`, `--badge-padding-x`, `--badge-font-size` y `--status-dot-size`;
  - su color sale de `--color-success` (Finalizado, En producción) o de `--color-warning` (En curso, Título en trámite), con fondo y borde por `color-mix` al `--status-bg-mix` y al `--status-border-mix`;
  - el texto dice el estado.
- **CA-7:** Dado un badge "En producción", cuando se muestra sin movimiento reducido, entonces su punto late con `--duration-pulse`. Con movimiento reducido, y en los demás estados, el punto queda fijo.
- **CA-8:** Dado el encabezado de una sección, en `/` y en `/en/`, cuando se renderiza, entonces:
  - muestra el `h2` y la ruta `GET /<ancla>` oculta a los lectores de pantalla, con `GET` en `--color-success` y la ruta en `--color-text-muted` y `--font-mono`;
  - lleva el borde inferior `--color-border`;
  - desde 768 px, la ruta va a la derecha del título.
- **CA-9:** Dado el código de `src/`, cuando se buscan los `var(--…)` que usa, entonces cada uno está en `design.md`, y cada token de "Tokens de transición" lo usa al menos un archivo de `src/`. Así, el que deja de usarse tiene que salir.
- **CA-10:** Dado el sitio construido, cuando se corren las pruebas, entonces pasan todas, incluida la del flujo principal. Además se revisa a mano: capturas a 390 y 1440 px de `/` y `/en/`, sin nada roto ni texto ilegible, y Lighthouse ≥ 90 en las cuatro categorías sobre `bun run preview`.

## Pruebas

| Criterio | Prueba |
| -------- | ------ |
| CA-1     | `tests/styles/design-system.test.ts` (nueva): versión, secciones y que `design-v2.md` no exista |
| CA-2     | `tests/styles/tokens.test.ts` (sin cambios de lógica; ahora compara la v2) |
| CA-3     | `tests/styles/tokens.test.ts`, lista de pares actualizada a la v2 |
| CA-4     | `tests/styles/fonts.test.ts` (familias nuevas), `tests/project-setup.test.ts` (dependencias) y `tests/pages/official-url.test.ts`, ampliada con los `@font-face` de `dist/` |
| CA-5     | `tests/styles/base.test.ts`, actualizada |
| CA-6     | `tests/components/status-badge.test.ts`, actualizada |
| CA-7     | `tests/components/status-badge.test.ts`: animación solo dentro de `prefers-reduced-motion: no-preference` y solo en `--in-production` |
| CA-8     | `tests/components/section-header.test.ts`, actualizada |
| CA-9     | `tests/styles/token-usage.test.ts` (nueva) |
| CA-10    | `bun run test` y `bun run build`; las capturas y Lighthouse, a mano |

## Plan de tareas

| Tarea | Archivos | Criterios | Riesgo | La hace | Depende de |
| ----- | -------- | --------- | ------ | ------- | ---------- |
| T1 Sistema vigente y transición | `designs/000-design-system/design.md`, `design-v2.md`, `tests/styles/design-system.test.ts`, `tests/styles/token-usage.test.ts` | CA-1, CA-9 | Medio | Sesión principal (define los valores de transición, que necesitan el contexto) | — |
| T2 Tokens | `src/styles/tokens.css`, `tests/styles/tokens.test.ts` | CA-2, CA-3 | Medio | Sesión principal | T1 |
| T3 Fuentes | `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `tests/styles/fonts.test.ts`, `tests/pages/official-url.test.ts` | CA-4 | Medio | `odd:implementador` | T2 |
| T4 Estilos base | `src/styles/base.css`, `tests/styles/base.test.ts` | CA-5 | Medio | `odd:implementador`, en paralelo con T3 | T2 |
| T5 Badge y encabezado | `StatusBadge.astro`, `SectionHeader.astro` y sus pruebas | CA-6, CA-7, CA-8 | Medio | Sesión principal | T2 |
| T6 Verificación | capturas, Lighthouse, `/odd:seguridad` | CA-10 | Alto | Sesión principal | T3, T4, T5 |

## Preguntas abiertas que lo afectan

Ninguna. La P-01 (cliente de Digie) no toca el diseño.

## Notas de implementación

- **Todo en la sesión principal.** T3 y T4 eran de `odd:implementador`, pero eran cambios de pocas líneas que dependían del documento recién generado; delegarlos costaba más que hacerlos.
- **Tokens de transición: 57, no 62.** Primero salieron 62, porque la búsqueda cuenta también los tokens que los scripts leen con `getPropertyValue('--…')` (duraciones del hero, `--reveal-start-distance`). Después se quitaron 5 que el badge dejó de usar al pasar a `color-mix`: `--color-success-bg`, `--color-success-border`, `--color-warning-bg`, `--color-warning-border` y `--color-grid-line`. Otros 6 de la v1 salieron sin transición porque nadie los usaba. `design.md` y `tokens.css` se generaron con un script desde `design-v2.md` y los valores de la v1, para no copiarlos a mano.
- **Prueba de contraste:** ahora sigue las referencias `var(--…)` (por ejemplo `--color-link` → `--color-accent`) antes de calcular.
- **`token-usage.test.ts`:** no cuenta como token las propiedades que un componente declara para sí mismo (`--status-color`, `--spotlight-x`, `--reveal-order`).
- **Badge:** el latido usa `--status-color` hasta transparente con `--status-dot-size` de radio. La referencia mezcla el color al 60 %, y ese valor no es token. El halo fijo del punto "En curso" de la v1 se quitó.
- **Encabezado:** se quitó `pathRoot` de `src/lib/i18n.ts`, porque la ruta `GET /<ancla>` es igual en los dos idiomas. Se conserva la prop `locale`.
- **`theme-color`:** pasa a `#0C1220` (`--color-bg` de la v2). La prueba de `BaseLayout` lo detectó.
- **Estilos base:** no se agregó `padding-bottom: var(--status-height)`, el enlace "Saltar al contenido" ni `content-visibility`, porque dependen de la barra de estado. Van con el 022. Los márgenes de `h1` a `h4` se quedan como estaban, para no mover las composiciones de la v1.
- **Corrección por la revisión visual:** el `h3` de la v2 (hasta 40 px) no cabía en las cards chicas de Tecnologías y "Mobile development" se salía de la card. Las cards usan la escala `h4` hasta el 021, con su prueba en `tech-stack-section-styles.test.ts`.
- **Revisión a mano (CA-10):**
  - Capturas con emulación móvil (390×844) y de escritorio (1440×900 y 1024×768) de `/`, `/en/` y la 404: sin desbordamiento horizontal (`scrollWidth` igual al ancho) y sin texto ilegible.
  - Se ve el estado intermedio esperado. En Experiencia, el borde del encabezado y el borde superior de la línea de tiempo quedan dobles; lo resuelve el 021.
  - Lighthouse sobre `bun run preview`: `/` 97/100/100/100. En `/en/`, accesibilidad, buenas prácticas y SEO dan 100; rendimiento dio 84, 98 y 93 en tres corridas. Solo variaba el TBT; la LCP fue de 1,7 s y la CLS de 0 en las tres. En `main` daba 99/100/100/100.
- **Arquitectura:** respeta A-1 a A-4; no agrega componentes ni flujos.
- **Diseño:** sigue el sistema v2. Las diferencias son a propósito y van documentadas arriba: tokens de transición, latido sin el 60 % y cards de Tecnologías en `h4`.
- **Seguridad:** `/odd:seguridad`, revisión completa.
  - S-07: las fuentes se sirven desde `/_astro/fonts/` y `dist/` no carga recursos de otros dominios (solo hay enlaces).
  - S-08: sin dependencias nuevas.
  - S-01: sin secretos en el diff.
  - `bun audit`: los mismos 6 avisos moderados que ya estaban en Pendientes.
  - Sin hallazgos nuevos.
- **Cierre:** PR #7 fusionado en `redesign` el 2026-12-21, con CI y vista previa de Vercel en verde.
- **Sin evidencia en video (M-4):** el spec no tiene "Casos a demostrar", porque no cambia comportamiento. Las capturas quedaron fuera del repo.

### Consumo

<!-- La escriben solos los hooks de odd en la rama del spec. -->

<!-- odd-consumo:rama:spec/018-design-system-v2 -->
Rama `spec/018-design-system-v2` en este equipo (carril L, plugin odd 0.5.0). Lo actualizan solos los hooks de odd al terminar cada respuesta.

| Quién | Modelo | Respuestas | Entrada (sin caché + escritura) | Lectura de caché | Salida | Minutos activos | Costo estimado (USD) |
| ----- | ------ | ---------- | ------------------------------- | ---------------- | ------ | --------------- | -------------------- |
| Sesión principal | claude-opus-5-5 | 70 | 241,096 | 17,240,672 | 55,936 | 43 | $6.50 |
| **Total** | claude-opus-5-5 | 70 | 241,096 | 17,240,672 | 55,936 |  | $6.50 |

**Costo estimado total:** $6.50 (precios del 2026-12-14 de `.claude/odd-precios.json`).
<!-- odd-datos:{"tipo":"rama","rama":"spec/018-design-system-v2","carril":"L","version":"0.5.0","desde":"2026-12-21T19:23:17.456Z","respuestas":70,"entrada":152,"escrituraCache":240944,"lecturaCache":17240672,"salida":55936,"minutos":43,"costo":6.4950144,"porModelo":{"claude-opus-5-5":{"respuestas":70,"entrada":152,"escrituraCache":240944,"lecturaCache":17240672,"salida":55936}}} -->
<!-- /odd-consumo:rama:spec/018-design-system-v2 -->
