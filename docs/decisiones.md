# Decisiones

Registro de las decisiones de negocio y de arquitectura. Cada una lleva número, fecha y quién la tomó. Una decisión no se borra: si otra la cambia, la nueva dice cuál cambia. Las anteriores a odd están en el registro de cada spec de `specs/` y en `docs/constitution.md`.

Formato de cada decisión:

```markdown
## NNN — Título corto (AAAA-MM-DD)

Decidió: …

- **Qué se decidió:** …
- **Por qué:** el problema que resuelve o lo que mejora.
- **Alternativas descartadas:** cuáles y por qué.
- **Qué cambia:** respecto a una decisión anterior (cuál) y qué documentos se actualizaron.
- **Para quien no programa:** en palabras simples, qué se nota (o "nada visible").
```

## 001 — Se trabaja con el plugin odd, perfil production (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** los cambios entran por `/odd:cambio`, que los clasifica en cuatro carriles (XS, S, M y L). Perfil **production**, con delegación en specs L. Los specs nuevos van en `docs/specs/` desde el 016; `specs/`, `plans/` y `designs/` 001–015 quedan como historial. Son riesgo alto los datos del CV y contacto, la URL y el SEO, y el despliegue.
- **Por qué:** el flujo anterior pedía spec, diseño y plan para todo; con carriles, un arreglo chico no paga esa ceremonia.
- **Alternativas descartadas:** mover las 15 specs a `docs/specs/` (diff grande sin beneficio); conservar las skills locales junto a odd (dos flujos a la vez); perfil mvp (el sitio ya está publicado y tiene CI).
- **Qué cambia:** se quitan las skills `spec`, `plan-spec` e `implement`, y sus reglas propias pasan a `.claude/odd.md`. `design-spec` se conserva, adaptada. Cambian `AGENTS.md`, el §2 de la constitución y el aviso inicial de `docs/workflow.md`.
- **Para quien no programa:** nada visible; el repo explica qué se hizo y por qué.

## 002 — Fusionar a main publica a producción (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** Vercel sigue publicando cada cambio que llega a `main`. Todo entra por PR y su vista previa hace de staging. `/odd:publicar` crea la versión, las notas y la tag como registro.
- **Por qué:** es como ya funciona y basta para un sitio estático, que se revierte en segundos desde Vercel.
- **Alternativas descartadas:** publicar solo al subir una tag (exige cambiar Vercel y la CI).
- **Qué cambia:** las revisiones previas a publicar se hacen antes de fusionar el PR (`docs/deploy.md`).
- **Para quien no programa:** nada visible.

## 003 — Contenido y cambios al diseño del spec 016 (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** el sitio se actualiza con el CV nuevo. DentissaApp se muestra como "Finalizado" y el Auth Microservice se retira por ahora; también salen telemetría y la API de eventos. Se conserva Desarrollo móvil. Los plugins ai-dd y odd van "En producción". El cliente de Digie no se nombra mientras P-01 siga abierta.
- **Cambio al diseño:** badges "En producción" (tokens de "Finalizado") y "Título en trámite" (tokens de "En curso", sin halo); iconos de línea nuevos (nube, medidor y marca de verificación) para tecnologías sin logo en Simple Icons; bloque destacado de un solo proyecto a todo el ancho y sin conector.
- **Por qué:** el sitio todavía presenta al autor como estudiante y no menciona su trabajo actual.
- **Alternativas descartadas:** conservar los proyectos que el CV nuevo no trae; mostrar DentissaApp "En producción", como dice el documento.
- **Qué cambia:** el spec 016 sustituye las reglas de las specs 004 a 008 que cita. Los documentos de diseño se actualizan al implementarlo.
- **Para quien no programa:** el sitio muestra el trabajo, los proyectos y las tecnologías actuales.

## 004 — Nombre correcto de las titulaciones (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** el título es Ingeniero en Desarrollo y Gestión de Software. En inglés, "Software Development and Management Engineering". La especialidad "Desarrollo de Software Multiplataforma" es del TSU, no de la ingeniería, que queda sin especialidad aparte. Además, de los dos plugins solo odd se usa a diario en Digie.
- **Por qué:** el CV entregado y el sitio decían "Tecnologías de la Información", con las especialidades cruzadas, y que los dos plugins se usaban en Digie.
- **Alternativas descartadas:** ninguna; es una corrección de un dato.
- **Qué cambia:** sustituye los nombres que fijaba la spec 008 (CA-1.3) y hace opcional la especialidad. Cambian el resumen y la sección "Formación" en ambos idiomas.
- **Para quien no programa:** el sitio muestra los nombres correctos de los títulos.

## 005 — Dirección de diseño "Backend en vivo" con acento ámbar (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** el sitio adopta la propuesta B (`designs/000-design-system/reference/propuesta-b/`) como dirección visual: fondo azul tinta, acento ámbar `#FFB547`, verde solo para estados, Bricolage Grotesque y JetBrains Mono, hero con nombre, foto y consola de API. Es la versión 2 del sistema de diseño (`designs/000-design-system/design-v2.md`), que entra en vigor con el spec 018. Sin canvas de `/design`: la referencia es la propuesta navegable.
- **Por qué:** la propuesta muestra el trabajo de backend como un sistema funcionando, en lugar de describirlo.
- **Alternativas descartadas:** conservar la base de B con el azul `#8FB8FF` como acento (sin cambiar la constitución); esperar a tener `/design` para generar un canvas.
- **Qué cambia:** sustituye la dirección A · "Luz en la oscuridad" del sistema de diseño 000. Cambian la constitución §6 (la paleta ya no es solo azul y negro), `AGENTS.md`, `creative-direction.md` y `anti-cliches.md`. Cambio al diseño respecto a la versión 1.
- **Para quien no programa:** el sitio cambiará de colores, letra y forma cuando se implementen las specs 018 a 024.

## 006 — Three.js solo en la isla de arquitectura (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** se permite `three` como dependencia únicamente para la escena 3D de la arquitectura de DentissaApp. Se descarga al acercarse a Proyectos, se pausa fuera de pantalla y, sin WebGL, sin JavaScript o con movimiento reducido, se muestra un diagrama plano con los mismos datos.
- **Por qué:** es la pieza que mejor explica la arquitectura y no pesa en la carga inicial.
- **Alternativas descartadas:** un diagrama plano en SVG y CSS sin dependencias.
- **Qué cambia:** constitución §1 y §3 (Motion deja de ser la única librería de animación permitida). La dependencia se agrega y se justifica en el spec 020.
- **Para quien no programa:** en Proyectos se verá la arquitectura en 3D; en equipos sin soporte, un diagrama.

## 007 — "Disponible para nuevos proyectos" (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** la disponibilidad para nuevos proyectos se agrega a `docs/cv.md` y `docs/cv.en.md` y se muestra en el hero, la consola y la barra de estado.
- **Por qué:** es un dato que el autor quiere comunicar; la constitución §8 exige que esté en el CV antes de mostrarse.
- **Alternativas descartadas:** quitarlo de la propuesta.
- **Qué cambia:** el CV y las entradas de contenido se cambian en el spec que lo muestra primero (019), en los dos idiomas.
- **Para quien no programa:** el sitio dirá que el autor está disponible para nuevos proyectos.

## 008 — Foto y videos de proyectos (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** se publican la foto del autor (hero y contacto, en 4:5, no circular) y los videos de DentissaApp (en Docker) y de Refacciones Tortilleras (en producción) tal como están en la propuesta. El autor confirma que el video de DentissaApp no muestra pacientes reales y que el negocio de Refacciones acepta aparecer con su nombre y sus precios.
- **Por qué:** muestran el trabajo real en lugar de describirlo.
- **Alternativas descartadas:** solo la foto; ni foto ni videos.
- **Qué cambia:** amplía los datos personales publicados (S-04) y lo que se muestra de terceros (S-06); los specs 019 y 020 lo citan en su sección "Seguridad". La foto se sirve con `astro:assets`.
- **Para quien no programa:** el sitio mostrará la foto del autor y videos de dos proyectos.

## 009 — URL oficial del sitio (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** la URL oficial es `https://personal-portfolio-sander18.vercel.app`, la que trae el CV. La anterior, `https://personal-portfolio-lemon-three-51.vercel.app`, redirige con 308 a la misma ruta en la nueva (`vercel.json`).
- **Por qué:** el CV y el sitio daban URLs distintas, y la canónica apuntaba a la que no está en el CV.
- **Alternativas descartadas:** dejar las dos URLs sirviendo el sitio y cambiar solo la canónica (los enlaces viejos no se consolidan); un dominio propio (fuera de alcance por ahora).
- **Qué cambia:** sustituye la URL que fijaban las specs 012, 014 y 015 (spec 017), y la regla de "`vercel.json` sin redirecciones" de la spec 014 (CA-2.3) y la 015 (CA-6.2): se permite solo la redirección del host anterior; las reescrituras y las redirecciones por idioma siguen prohibidas. Cambian `astro.config.mjs`, `vercel.json`, `docs/deployment.md` y el perfil. Rompe la compatibilidad: sube la versión MENOR en `0.x`.
- **Ajuste en producción:** la URL nueva se agregó como dominio de producción en Vercel (antes respondía con `noindex`), y la anterior redirige desde el panel de Vercel con 307 en lugar de la 308 de `vercel.json`; Luisander lo aceptó así.
- **Para quien no programa:** el sitio vive en la dirección del CV; los enlaces viejos siguen llevando a él.

## 010 — Rama de integración `redesign` para las specs 018 a 024 (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** las specs del rediseño (018 a 024) se fusionan en la rama `redesign`, no en `main`. Cuando estén todas terminadas, `redesign` llega a `main` con un solo PR, se verifica en producción y se registra la versión con `/odd:publicar`.
- **Por qué:** fusionar a `main` publica (decisión 002); entre el 018 y el 022 el sitio mezclaría el estilo nuevo con secciones a medio cambiar.
- **Alternativas descartadas:** fusionar cada spec a `main` y aceptar un sitio a medias durante el rediseño.
- **Qué cambia:** para estas specs, la rama principal de trabajo es `redesign` (las ramas `spec/NNN-…` salen de ella y su PR va hacia ella); su vista previa de Vercel hace de staging. Un fix urgente del sitio publicado sale de `main` y se lleva después a `redesign`. La versión pendiente de registrar (0.1.0) se publica al terminar el rediseño.
- **Para quien no programa:** el sitio publicado no cambia hasta que el rediseño completo esté listo.

## 011 — Presupuesto de JavaScript de 8 kB por página (2026-12-21)

Decidió: Luisander.

- **Qué se decidió:** el JavaScript del cliente de cada home pasa de un máximo de 3 kB a 8 kB con gzip (specs 010 y 015, CA-6.1). La isla 3D de Three.js del spec 020 (decisión 006) no cuenta: se carga aparte, solo cuando el visitante llega a esa sección, y su spec fija su propio límite.
- **Por qué:** la consola del hero (spec 019) dejó la home en 3,66 kB. El demo de chat (020) y la paleta de comandos (022) también suman, y cumplir 3 kB obligaba a quitar la escritura animada y los mensajes de error de la consola.
- **Alternativas descartadas:** subir solo a 4 kB (el 020 y el 022 tendrían que volver a pedir más), o recortar el hero para mantener 3 kB.
- **Qué cambia:** `tests/components/site-nav-script.test.ts` mide contra 8 kB. Lighthouse ≥ 90 sigue siendo obligatorio, así que el tope no autoriza código que lo baje.
- **Para quien no programa:** la página puede cargar algo más de código interactivo, sin dejar de ser rápida.
