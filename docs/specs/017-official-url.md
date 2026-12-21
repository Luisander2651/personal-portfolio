# Spec 017 — URL oficial del sitio

- **Estado:** Terminado
- **Tamaño:** M
- **Rama:** `spec/017-official-url`
- **Aprobado por:** Luisander, 2026-12-21

## Objetivo

La URL oficial del sitio pasa a ser la del CV, `https://personal-portfolio-sander18.vercel.app`. La canónica, `hreflang`, el sitemap, `robots.txt`, el JSON-LD y Open Graph se construyen con ella (`funcionamiento.md` §8). Quien abra un enlace viejo (`personal-portfolio-lemon-three-51.vercel.app`) llega a la misma página en la URL nueva. Sustituye el valor de `site` que fijaron las specs 012, 014 y 015 y la regla de "`vercel.json` sin redirecciones" (014 CA-2.3, 015 CA-6.2), que pasa a permitir solo esta redirección (decisión 009); esas specs no se editan.

**Arquitectura:** sin cambios en los componentes. Cambian la configuración (`astro.config.mjs`, `vercel.json`), las pruebas que fijan la URL y `docs/deployment.md`.

**Diseño:** no toca pantallas.

**Mínimo fijo:** no toca el mínimo fijo. No agrega entradas ni secretos, y el flujo principal es el mismo con otra URL; su prueba (`tests/pages/home-en.test.ts`) tiene que seguir pasando.

## Fuera de alcance

- Un dominio propio (por ejemplo `luismario.dev`, el que usa la propuesta B).
- Cambiar la configuración del proyecto en el panel de Vercel: las dos URLs ya sirven el sitio.
- Dar de alta la URL nueva en Google Search Console: lo hace el autor a mano, si quiere.
- Editar las specs 012, 014 y 015 o sus planes: son historial (`.claude/odd.md`, "cambio").
- Las URLs de vista previa de cada PR, que no cambian.

## Criterios de aceptación

- **CA-1:** Dado el sitio construido, cuando se abren `/` y `/en/`, entonces la canónica, `og:url`, los tres `hreflang` (`es`, `en`, `x-default`) y la `og:image` usan `https://personal-portfolio-sander18.vercel.app`, y ninguna página de `dist/` contiene `lemon-three-51`.
- **CA-2:** Dado el sitio construido, cuando se leen `robots.txt` y `sitemap.xml`, entonces la línea `Sitemap:` y cada `<loc>` usan la URL nueva.
- **CA-3:** Dado el sitio construido, cuando se lee el JSON-LD de persona de `/` y de `/en/`, entonces su `url` es la URL nueva de cada idioma.
- **CA-4:** Dado `vercel.json`, cuando llega una petición con host `personal-portfolio-lemon-three-51.vercel.app`, entonces hay una redirección permanente (308) a la misma ruta en `https://personal-portfolio-sander18.vercel.app`. Ninguna regla afecta a otro host, incluidas las vistas previas. Después de publicar, además se revisa a mano con `curl -I` en `/` y `/en/`.
- **CA-5:** Dado `docs/deployment.md` y la sección "Producción" de `.claude/odd.md`, cuando se leen, entonces la URL de producción es la nueva y se dice que la vieja redirige a ella.

## Pruebas

| Criterio | Prueba |
| -------- | ------ |
| CA-1     | `tests/pages/official-url.test.ts` (nueva): construye el sitio y revisa las etiquetas de `/` y `/en/` y que `dist/` no contenga la URL vieja |
| CA-2     | `tests/pages/official-url.test.ts`: `dist/robots.txt` y `dist/sitemap.xml` |
| CA-3     | `tests/pages/official-url.test.ts`: JSON-LD de `/` y `/en/` |
| CA-4     | `tests/project/vercel-redirect.test.ts` (nueva): la regla de `vercel.json` (`has` con ese host, destino y `permanent: true`) y que sea la única redirección. La revisión con `curl -I` en producción es a mano |
| CA-5     | `tests/project/deployment-docs.test.ts`, con la constante cambiada a la URL nueva |

## Notas

- **Riesgo alto** (URL, SEO y despliegue): lo hace la sesión principal y se corre `/odd:seguridad` antes del PR.
- **Versión:** cambiar la URL rompe la compatibilidad (`.claude/odd.md`, "Ramas y versiones"); en `0.x` sube la MENOR. Se registra con `/odd:publicar`.
- **Decisión 009** al aprobarlo: la URL oficial es la del CV y la vieja redirige con 308.
- **Demostración:** el perfil no define casos a demostrar (no hay M-4 ni comando "Demostrar"); los criterios se cubren con pruebas.
- `tests/lib/seo.test.ts` usa la URL vieja como dato de prueba: se cambia a la nueva para no dejar el valor viejo en el repo.

## Notas de implementación

- **Como se previó**, salvo una cosa: las specs 014 (CA-2.3) y 015 (CA-6.2) exigían `vercel.json` sin redirecciones, con pruebas en `tests/pages/home-en.test.ts` y `tests/project/vercel-config.test.ts`. Las dos pruebas ahora permiten solo `redirects` con la regla del host anterior y siguen prohibiendo las reescrituras. Se anotó en la decisión 009.
- **Pruebas:** 1216 pasan (12 nuevas en `official-url.test.ts` y `vercel-redirect.test.ts`); se vio que las nuevas fallaban antes del cambio por la URL vieja. Tipos y build en verde.
- **Arquitectura:** sin cambios en los componentes.
- **Seguridad** (`/odd:seguridad`, revisión completa del diff contra `main`): sin hallazgos críticos, altos ni medios en el cambio. S-10: toda URL absoluta del sitio sale de `site`; la única URL fija nueva es el destino de la redirección, que no es abierta (el host es fijo y solo pasa la ruta). S-09: las cabeceras no cambian. `bun audit`: 6 avisos medios en herramientas de build y pruebas; uno nuevo (`semver`), anotado en "Pendientes".
- **Verificación en producción (PR #4), dos problemas:**
  1. La URL nueva respondía con `X-Robots-Tag: noindex`: Vercel la tenía como alias y no como dominio de producción. El autor la agregó como dominio de producción en Vercel el 2026-12-21; la cabecera ya no sale.
  2. `/:path*` no cubría `/` ni las rutas con `/` final: `/` y `/en/` de la URL anterior respondían 200. Se cambió a `/(.*)` → `/$1` (rama `spec/017-redirect-root`).
- **Verificación final (2026-12-21, tras el PR #5):** `/`, `/en/`, `/sitemap.xml`, `/robots.txt` y una ruta inexistente de la URL anterior redirigen a la misma ruta en la nueva, pero con **307**: responde la redirección del dominio configurada en el panel de Vercel, que tiene prioridad sobre `vercel.json`. Luisander aceptó la 307 (riesgo aceptado en `docs/seguridad.md`); CA-4 se da por comprobado con esa diferencia. La URL nueva responde 200 sin `noindex` y con las cabeceras de seguridad; una ruta inexistente, 404.

### Consumo

<!-- La escriben solos los hooks de odd en la rama del spec. -->

<!-- odd-consumo:rama:spec/017-official-url -->
Rama `spec/017-official-url` en este equipo (carril M, plugin odd 0.5.0). Lo actualizan solos los hooks de odd al terminar cada respuesta.

| Quién | Modelo | Respuestas | Entrada (sin caché + escritura) | Lectura de caché | Salida | Minutos activos | Costo estimado (USD) |
| ----- | ------ | ---------- | ------------------------------- | ---------------- | ------ | --------------- | -------------------- |
| Sesión principal | claude-opus-5-5 | 17 | 24,929 | 4,814,101 | 11,435 | 8 | $1.39 |
| **Total** | claude-opus-5-5 | 17 | 24,929 | 4,814,101 | 11,435 |  | $1.39 |

**Costo estimado total:** $1.39 (precios del 2026-12-14 de `.claude/odd-precios.json`).
<!-- odd-datos:{"tipo":"rama","rama":"spec/017-official-url","carril":"M","version":"0.5.0","desde":"2026-12-21T18:30:54.891Z","respuestas":17,"entrada":38,"escrituraCache":24891,"lecturaCache":4814101,"salida":11435,"minutos":8,"costo":1.3908002,"porModelo":{"claude-opus-5-5":{"respuestas":17,"entrada":38,"escrituraCache":24891,"lecturaCache":4814101,"salida":11435}}} -->
<!-- /odd-consumo:rama:spec/017-official-url -->
