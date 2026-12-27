# Progreso

Al terminar cada sesión de trabajo se anota aquí qué se hizo y qué sigue. Lo más reciente va arriba. Los cambios XS van en una sola línea. Lo anterior a odd está en `docs/workflow.md` y en `plans/`.

Formato:

```markdown
## AAAA-MM-DD — Qué se hizo (rama `…`)

- **Hecho:** …
- **Pruebas:** cuántas pasan; tipos y build.
- **Seguridad:** resultado de `/odd:seguridad`, o por qué no se corrió.

**Sin probar:** …

**Sigue:** …
```

## 2026-12-22 — Spec 019 implementado (rama `spec/019-hero`, hacia `redesign`)

- **Hecho:** hero de la v2.
  - Badge "Disponible para nuevos proyectos", nombre por palabra, intro, "Escríbeme" y "Ver proyectos", GitHub y LinkedIn, y hora local.
  - Foto optimizada y sin metadatos.
  - Consola de "API simulada" con cinco rutas por idioma, 404 y 400, que funciona sin JavaScript con la respuesta de `/perfil`.
  - La intro y la disponibilidad se agregaron a los dos CV. Decisión 011: tope de JavaScript de 8 kB por página. Salen 18 tokens de transición.
- **Pruebas:** 1280 pasan, `astro check` sin errores y el build pasa. Lighthouse 100/100/100/100 en `/` y `/en/` (antes de los ajustes de CSS del 2026-12-27).
- **2026-12-27, comparación con la referencia a 390, 1024 y 1440 px:** corregidos el botón de LinkedIn que caía a otra fila a 1024 px, los controles 2 px más altos de lo debido y la fuente del badge. A pedido de Luisander, el texto del hero va centrado por debajo de 1024 px.
- **Seguridad:** `/odd:seguridad` completa, sin hallazgos nuevos (S-02, S-04, S-05, S-07 y S-10 cubiertas).

**Sin probar:** nada pendiente.

**Publicado en `redesign`:** PR #9, el 2026-12-27.

**Sigue:** redactar el spec 020 (Proyectos destacados).

## 2026-12-21 — Spec 018 implementado (rama `spec/018-design-system-v2`, hacia `redesign`)

- **Hecho:** el sistema de diseño v2 queda vigente en `design.md`, con la escala de espacios estable y 57 tokens de transición, y `design-v2.md` desaparece. `tokens.css` se generó desde el documento. Fuentes Bricolage Grotesque y JetBrains Mono alojadas en el sitio; estilos base sin grid; badge con `color-mix` y latido; encabezado de sección con `GET /<ancla>`. Se agregaron dos pruebas: `design-system.test.ts` y `token-usage.test.ts`.
- **Pruebas:** 1264 pasan, `astro check` sin errores y el build pasa. Capturas a 390 y 1440 px sin desbordamiento. Lighthouse: `/` 97/100/100/100; `/en/` 100 en accesibilidad, buenas prácticas y SEO, y en rendimiento 84, 98 y 93 en tres corridas (variaba el TBT).
- **Seguridad:** `/odd:seguridad` completa, sin hallazgos nuevos: S-07 fuentes propias, S-08 sin dependencias nuevas, `bun audit` con los mismos 6 avisos moderados.

**Sin probar:** nada pendiente; el CA-10 se revisó a mano (capturas y Lighthouse).

**Sigue:** PR hacia `redesign`; después, el spec 019 (Hero).

## 2026-12-21 — Spec 017 implementado (rama `spec/017-official-url`)

- **Hecho:** URL oficial `personal-portfolio-sander18.vercel.app` en `site`, redirección 308 desde la anterior en `vercel.json`, `deployment.md`, perfil y decisión 009.
- **Pruebas:** 1216 pasan; tipos y build en verde.
- **Seguridad:** sin hallazgos en el cambio; `bun audit` con 6 avisos medios de build (uno nuevo, `semver`, en Pendientes).

**Publicado:** PR #4 y corrección PR #5 (patrón `/(.*)`). En producción la URL anterior redirige con 307 desde el panel de Vercel; aceptado. La URL nueva ya no lleva `noindex`. Spec Terminado.

**Sigue:** `/odd:publicar` (sube la MENOR) y redactar el spec 018.

## 2026-12-21 — Diseño v2 "Backend en vivo" aprobado (rama `docs/diseno-2026-12-21`)

- **Hecho:** propuesta B importada como referencia (`designs/000-design-system/reference/propuesta-b/`, excluida del build), sistema de diseño v2 en `design-v2.md`, decisiones 005 a 008, constitución §1, §3 y §6, `AGENTS.md`, dirección creativa y clichés actualizados, y specs 018 a 024 en el mapa.
- **Pruebas:** solo documentación; tests y build en verde.
- **Seguridad:** no se corrió (no hay código). La foto y los videos (decisión 008) se revisan en los specs 019 y 020.

**Sin probar:** que la referencia corra con `bun run dev` desde su carpeta.

**Sigue:** spec 017 (URL oficial), después redactar el 018 con `/odd:spec 018`.

## 2026-12-14 — Spec 016 implementado (rama `spec/016-cv-update`)

- **Hecho:** CV y contenido nuevos en ambos idiomas, estados, orden de las experiencias, 16 tecnologías con icono y prueba del flujo principal en `/` y `/en/`.
- **Pruebas:** 1204 pasan; tipos y build en verde. Lighthouse 100 en las cuatro categorías.
- **Seguridad:** sin hallazgos en el código del cambio. Corregidos 33 de los 38 avisos de dependencias, incluidos los 12 altos; quedan 5 medios.

**Publicado:** PR #1 fusionado el 2026-12-14 y comprobado en producción.

**Sigue:** spec 017 (URL oficial del sitio).

## 2026-12-14 — Adopción de odd y borrador del spec 016 (rama `chore/adopt-odd`)

- **Hecho:** perfil production, documentos base armados desde el código y las specs 001–015, decisiones 001 y 002, y spec 016 aprobado con cambios (decisión 003).
- **Pruebas:** 1082 pasan; tipos y build en verde. No se tocó código.
- **Seguridad:** no se corrió la revisión completa (no hay código nuevo). `bun audit` da 38 avisos en dependencias que ya estaban; ver "Pendientes" en `docs/seguridad.md`.

**Sin probar:** el flujo de odd en un cambio real; lo estrena el spec 016.

**Sigue:** implementar el spec 016 (`spec/016-cv-update`) y atender los avisos de `bun audit`.
