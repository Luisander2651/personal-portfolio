# Perfil del proyecto (odd)

Las skills de odd (`explorar`, `cambio`, `spec`, `fix`, `seguridad`, `publicar`, `diseno`, `endurecer`) leen este archivo antes de cada paso. Lo propio del proyecto se cambia aquí, nunca en las skills. Si un dato falta o dice "—", la skill lo pregunta y propone agregarlo.

## Proyecto

- **Nombre:** personal-website
- **Qué es:** portafolio profesional de Luis Mario Gutiérrez Valdovinos: sitio estático en español (`/`) e inglés (`/en/`), publicado en Vercel.
- **Idioma:** documentación y PR en español; código, identificadores, nombres de archivo de specs y commits en inglés (constitución §9). <!-- de documentos, código, commits y PR -->

## Personas

- **Aprueba:** Luisander <!-- quien aprueba specs, fixes con riesgo y publicaciones -->
- **Lee los documentos:** nadie más <!-- quien no programa pero lee el repo para entenderlo; "nadie más" si no hay -->

## Comandos

- **Pruebas:** `bun run test`
- **Lint:** — (no hay linter)
- **Formato (revisar):** — (no hay formateador)
- **Tipos:** `bun run check`; `bun run build` también los revisa y genera el sitio. Los dos, pruebas y build, deben quedar en verde (constitución §5)
- **Seguridad automática:** `bun audit` <!-- "ninguna" si no hay -->
- **Correr en local:** `bun run dev`; para ver lo que se publicará, `bun run build` y `bun run preview`

## Documentos

- **Qué hace el sistema:** `docs/funcionamiento.md`
- **Cómo está hecho:** `docs/guia-tecnica.md`
- **Arquitectura:** `docs/arquitectura.md`
- **Por qué (decisiones):** `docs/decisiones.md`
- **Otros que hay que leer antes de programar:** `docs/constitution.md` (**máxima jerarquía**: si choca con una skill de odd o con este perfil, manda la constitución), `AGENTS.md`, `docs/cv.md` y `docs/cv.en.md` (única fuente de datos profesionales)

## Diseño

La referencia de pantallas y flujos. Se importa y actualiza con `/odd:diseno`. Si no hay diseño, todo dice "—".

- **Carpeta:** `designs/` (un `design.md` por spec con interfaz) <!-- por defecto diseno/ -->
- **Archivo principal:** `designs/NNN-slug/design.md` de la pantalla; cada uno enlaza a su canvas <!-- p. ej. diseno/prototipo.html -->
- **Lógica legible:** — <!-- copia legible de la lógica embebida, p. ej. diseno/referencia/logica.js; "—" si no trae -->
- **Fuente original:** canvas de `/design`, enlazados en el campo `canvas` de cada `design.md` <!-- enlace de Claude Design u otra herramienta -->
- **Copia del:** 2026-12-21: propuesta B copiada en `designs/000-design-system/reference/propuesta-b/` (decisión 005)
- **Cómo verlo:** abrir el enlace `canvas` de cada `design.md` <!-- p. ej. configuración "diseno" de .claude/launch.json -->
- **Sistema de diseño:** `designs/000-design-system/design.md` (versión 1, vigente); la versión 2 está aprobada en `design-v2.md` y entra con el spec 018. Sus tokens se declaran en `src/styles/tokens.css` y un test los mantiene iguales <!-- reglas y tokens que salen del diseño; por defecto diseno/sistema-de-diseno.md, lo genera /odd:diseno sistema -->
- **Colores y fuente:** en el sistema de diseño.
- **Qué manda:** si el diseño y `docs/decisiones.md` no coinciden, manda la decisión. Apartarse del diseño se registra como "cambio al diseño" en `docs/decisiones.md`.
- **Lo que el diseño simplifica y no se copia:** el canvas es estático; el movimiento se especifica en el texto de cada `design.md` <!-- datos de ejemplo, folios al azar, todo en el navegador… -->

<!-- La última línea de la fecha también se lleva en diseno/LEEME.md, con el historial de copias. -->

## Perfil

Cuánto rigor pide el flujo. Las skills leen esta sección antes de cada paso: una exigencia **en pausa** se salta y se dice en una línea ("en pausa por perfil mvp"); una **activa** se cumple como dice cada skill. Se pasa de mvp a production con `/odd:endurecer`, una exigencia a la vez. Si esta sección no existe, todo se trata como production.

- **Perfil:** production <!-- mvp · production · "mvp (endureciendo, N de 10)" mientras endurecer activa exigencias -->

### Mínimo fijo (activo en cualquier perfil; nunca se pausa)

- **M-1 Secretos:** nada de secretos en el repo; `.env` en `.gitignore` y `.env.example` con las llaves vacías; los secretos del despliegue viven en los secretos del repo o del entorno.
- **M-2 Validación de entradas:** todo dato que entra (API, formulario, archivo, salida de un modelo de IA o de una función que llama) se valida con un esquema en el borde, antes de usarlo.
- **M-3 Flujo principal probado:** `docs/funcionamiento.md` nombra el flujo principal ("Flujo principal") y una prueba automática lo recorre de punta a punta con el comando de pruebas. Mientras el flujo se construye, la prueba cubre los pasos que ya existen y cada spec la amplía con los suyos. Si falla, no se abre PR ni se publica.
- **Respaldo:** nada contra una base remota (staging o producción) con datos que importan sin un respaldo antes.

### Exigencias

| Id   | Exigencia | mvp | production | Estado |
| ---- | --------- | --- | ---------- | ------ |
| E-01 | Spec de base **CI de calidad y seguridad** en el mapa (workflow por PR, escáner, Dependabot) | En pausa; el único CI es el de staging | Activa | Activa |
| E-02 | Spec de base **Publicación a producción** (entorno de producción, aprobación, secretos) | En pausa; solo se publica a staging | Activa | Activa |
| E-03 | Lista de amenazas completa en `docs/seguridad.md` | Solo S-01 a S-03; el resto en "En pausa" | Activa | Activa |
| E-04 | Revisión de seguridad completa antes del PR (`/odd:seguridad`) | Solo el mínimo fijo | Completa | Activa |
| E-05 | Sección "Seguridad" en el spec L | Solo si toca M-1 a M-3 | Siempre | Activa |
| E-06 | Revisión de arquitectura (reglas A-n) antes del PR | Aviso, no bloquea | Bloquea | Activa |
| E-07 | Revisión contra el sistema de diseño antes del PR | Aviso, no bloquea | Bloquea | Activa |
| E-08 | Publicar a producción con revisión de migraciones compatibles y verificación | En pausa; tag a staging y notas para el cliente | Activa | Activa |
| E-09 | Una prueba por cada criterio de aceptación | Flujo principal y criterios de M-1 a M-3 | Todos | Activa |
| E-10 | Plan de tareas y delegación en specs L | No | Según "Modelos y delegación" | Activa |

<!-- Estado: "Activa" o "En pausa". En mvp todas empiezan "En pausa"; en production, "Activa". Lo cambia /odd:endurecer y queda una decisión por cada cambio. -->

## Riesgo

- **Dominios de riesgo alto:** datos del CV y contacto (`docs/cv.md`, `docs/cv.en.md`, `src/content/`); URL, SEO e indexación (`site`, canónica, sitemap, `robots.txt`, `hreflang`, anclas); despliegue y cabeceras (`vercel.json`, `.github/workflows/`) <!-- p. ej. dinero, inventario, permisos, sesiones, datos personales -->
- **Contratos** (lo que una API recibe o devuelve): no hay API; los esquemas de contenido de `src/content/schemas.ts` hacen ese papel
- **Migraciones:** — (no hay base de datos)
- **Base remota:** — <!-- cómo se respalda antes de tocarla; "—" si no hay -->
- **Reglas técnicas que no se rompen:** las de `docs/constitution.md` y `docs/guia-tecnica.md` §3

## Carriles

Límites para clasificar un cambio (`/odd:cambio`). Se ajustan con el uso.

- **S (fix con tarjeta):** hasta 3 archivos de código, sin tocar contratos, migraciones ni dominios de riesgo alto.
- **M (mini-spec):** hasta 6 criterios de aceptación y un solo módulo.
- **L (spec completo):** más de 6 criterios, varios módulos, o funcionalidad nueva en un dominio de riesgo alto.
- **Tamaño máximo de un spec:** unos 12 criterios; más, se divide.

## Modelos y delegación

- **Delegar tareas:** sí, solo en specs L <!-- sí / no -->
- **Riesgo alto, seguridad y revisión de cada diff:** la sesión principal.
- **Riesgo medio:** agente `odd:implementador`.
- **Riesgo bajo:** agente `odd:auxiliar`.
- **Preparar un worktree para un agente:** `bun install --frozen-lockfile` <!-- p. ej. "npm install"; "—" si no hace falta -->

## Ramas y versiones

- **Rama principal:** `main`
- **Prefijos:** `spec/`, `fix/`, `cambio/`, `publicar/`, `docs/`
- **Versiones:** semver, notas en `docs/versiones.md`.
- **Qué rompe la compatibilidad** (obliga a subir MAYOR, o MENOR en `0.x`): cambiar la URL del sitio, quitar una ruta o renombrar un ancla (rompe enlaces ya compartidos)
- **Publicación:** automática al fusionar a `main`: Vercel construye y publica (decisión 002). `/odd:publicar` solo registra la versión: notas y tag. La tag no despliega nada <!-- "manual" (los comandos de docs/deploy.md desde el equipo) o "Action por tag" (subir la tag vX.Y.Z dispara el workflow que publica); "por decidir" hasta el spec de Publicación. En mvp: "Action por tag a staging" -->
- **Staging:** la vista previa que Vercel genera para cada PR (lleva `noindex`) <!-- dónde vive y qué tag lo dispara; en mvp es el único destino de publicación -->
- **Producción:** https://personal-portfolio-sander18.vercel.app (spec 017); la URL anterior, `personal-portfolio-lemon-three-51.vercel.app`, redirige a ella con 308 <!-- "en pausa" en mvp, hasta que /odd:endurecer active E-02 y E-08 -->
- **Procedimiento:** `docs/deploy.md`.

## Consumo

Lo miden solos los hooks del plugin; no hay que correr nada.

- **Cada comando de odd** que no es un spec o fix (init con su exploración, explorar, spec mapa, diseno, publicar…): una tabla en `docs/consumo.md`.
- **Cada rama `spec/…` o `fix/…`:** la sección **Consumo** de su documento.
- **Costo estimado:** solo si existe `.claude/odd-precios.json` (precios en USD por millón de tokens, por modelo; formato en `scripts/odd-precios.ejemplo.json` del plugin). Sin ese archivo, solo tokens y minutos.
- Solo cuenta las sesiones de esta computadora.

## Reglas adicionales por skill

Lo propio del proyecto que no cabe arriba. Cada skill lee su subsección y la sigue además de sus pasos; si choca con la skill, manda lo de aquí.

### explorar

- Los datos profesionales salen solo de `docs/cv.md`. Nunca se inventan experiencia, logros, métricas ni tecnologías.

### cambio

- Corregir una errata en `docs/cv.md`, `docs/cv.en.md` o `src/content/` sin cambiar un dato es XS, pero se corrige en el CV, en la entrada y en los dos idiomas. Cambiar un dato es como mínimo M.
- Las specs 001–015 viven en `specs/` y están cerradas: se leen como reglas vigentes, no se editan.

### spec

- **Numeración:** continúa desde 016 en `docs/specs/`. El nombre del archivo va en inglés (`016-cv-update.md`).
- **Al redactar:** si falta una decisión se pregunta; si una petición choca con la constitución, se citan las dos fuentes y se pregunta. La constitución y `AGENTS.md` solo se cambian por petición explícita.
- **Diseño:** una pantalla, componente o animación nuevos se diseñan con `/design-spec NNN` antes de aprobar el spec. Un spec que solo cambia contenido o reutiliza componentes no lo necesita; lo dice.
- **Orden de las tareas:** datos y lógica → estructura estática → estilos → movimiento → pulido → verificación final. El sitio funciona sin JavaScript antes de animar nada.
- **TDD:** la prueba se escribe primero y se comprueba que falla por la razón esperada; después lo mínimo para pasarla y refactor. Si tests o build siguen en rojo tras 3 intentos, detenerse con un informe.
- **Estilos:** solo tokens del sistema de diseño. Todo movimiento lleva su versión `prefers-reduced-motion`.
- **Dependencias:** solo con `bun add`, justificadas en el spec y con confirmación.
- **Revisión visual** (si cambia algo que se ve): capturas en Chrome a 390 px y 1440 px, en `/` y `/en/`, comparadas con el `design.md`, y confirmación del aprobador. Lighthouse ≥ 90 en las cuatro categorías sobre `bun run preview`.
- **Commits:** en inglés, `<type>(NNN): TN <short description>`, uno por tarea y solo con sus archivos. Commit y push, solo con confirmación.

### fix

- Misma disciplina de TDD, revisión visual y commits que en "spec". Si el error está en un dato del CV, se corrige en el CV y en las dos entradas.

### seguridad

- No hay servidor, sesiones ni base de datos. Revisar siempre lo que ningún escáner encuentra: datos personales de más (S-04), datos no veraces (S-05) y confidencialidad de clientes o empleadores (S-06).
- `bun audit` mira el árbol completo. Un aviso en una herramienta de build no llega al visitante: decirlo al valorar su gravedad.

### publicar

- Fusionar a `main` ya publica. Por eso todo lo de "Antes de publicar" de `docs/deploy.md` se comprueba **antes de fusionar** cada PR, no antes de la tag.
- La tag `vX.Y.Z` es un registro; no hay workflow que la escuche ni tags `-rc`.

### endurecer

- El perfil ya es production; no hay nada en pausa.
