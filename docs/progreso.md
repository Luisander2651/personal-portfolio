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
