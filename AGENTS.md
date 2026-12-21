# AGENTS.md — personal-website

## Proyecto
Pagina web sobre mi portafolio profesional y proyectos personales. Se habalara sobre mis cualidades, dominios y habilidades, así como de mis proyectos personales y profesionales. Se mostrara mi experiencia laboral y educativa, así como mis logros y reconocimientos. Se buscara transmitir una imagen profesional y confiable a los visitantes del sitio web.

<!-- ## Comandos -->

## Estilo
- Se utilizara Bun como gestor de paquetes y entorno de ejecución para JavaScript y TypeScript.
- Astro se utilizara como framework para construir la pagina web, aprovechando su capacidad de generar sitios estáticos y su enfoque en el rendimiento.
- Se plnateara un diseño dirigido ahcia el mundo del desarrollo de software, con un enfoque en la presentación de proyectos y habilidades técnicas, ademas de una estructura clara y fácil de navegar.
- Se pretende que la pagina web sea responsiva y se adapte a diferentes dispositivos y tamaños de pantalla, garantizando una experiencia de usuario óptima en todo momento.
- Se buscara optimizar el rendimiento de la pagina web, minimizando el tiempo de carga y mejorando la velocidad de navegación, para ofrecer una experiencia fluida y agradable a los visitantes.
- Predominan el azul tinta y el negro, con el ámbar como acento (decisión 005), transmitiendo una sensación de profesionalismo y confianza, además de utilizar tipografías modernas y legibles para mejorar la experiencia de lectura.
- Estética "Backend en vivo": el portafolio se comporta como un sistema funcionando (consola de API, rutas, barra de estado, arquitectura 3D, View Transitions), evitando portafolios genéricos. Detalle en `.claude/skills/design-spec/creative-direction.md`.

## Reglas
- Lee `docs/constitution.md` y el spec en el que trabajas (`docs/specs/`) antes de tocar código.
- Las especificaciones nuevas se crean dentro de `docs/specs/` con `/odd:spec`. Las specs 001–015 de `specs/` son historial: siguen siendo reglas vigentes, salvo lo que cambie un spec posterior.
- El diseño visual y de movimiento se genera exclusivamente con la skill `/design-spec` (que usa `/design`) y se guarda en `designs/`.
- El plan de tareas va dentro de cada spec completo; `plans/` es historial.
- Lee `docs/cv.md` para conocer mi experiencia y educación y en base a ello, desarrollar el contenido de la pagina web.
- No modifiques archivos dentro de `specs/` ni `plans/` salvo petición explícita.
- Nada de secretos en el repo.

## Cómo se trabaja (plugin odd)

El perfil del proyecto está en `.claude/odd.md`. Todo cambio entra por `/odd:cambio`, que lo clasifica:

| Carril | Qué entra | Cómo |
| ------ | --------- | ---- |
| XS | Texto, formato, documentación | Directo; una línea en `docs/progreso.md` |
| S | Error contra una regla escrita, chico y sin riesgo alto | Tarjeta en `docs/fixes/` (`/odd:fix`) |
| M | Funcionalidad chica o cambio de regla acotado | Mini-spec en `docs/specs/` (`/odd:spec`) |
| L | Funcionalidad grande o con riesgo alto | Spec completo (`/odd:spec`) |

- **Perfil:** production. El mínimo fijo (secretos fuera del repo, validación de entradas, prueba del flujo principal) se cumple siempre.
- **Luisander decide y aprueba.** No se programa un spec que no esté aprobado. Lo que no esté en los documentos se pregunta; si queda sin decidir, va a `docs/preguntas-abiertas.md`.
- Antes del PR de un spec completo, o de un cambio que toque riesgo alto, se corre `/odd:seguridad`. Un hallazgo crítico o alto bloquea el PR.
- **Fusionar a `main` publica el sitio** (`docs/deploy.md`). Las versiones se registran con `/odd:publicar`.
- **Al empezar** una sesión, lee `docs/progreso.md`; **al terminar**, actualízalo. Commit y push, solo con confirmación.
- Toda decisión de negocio o arquitectura va en `docs/decisiones.md`; si cambia cómo funciona algo, también en `docs/funcionamiento.md`.

### Qué leer antes de programar

1. `docs/constitution.md`: principios que mandan sobre todo lo demás.
2. `docs/funcionamiento.md`: qué hace el sitio.
3. `docs/guia-tecnica.md` y `docs/arquitectura.md`: estructura, reglas técnicas y de dependencia.
4. `docs/decisiones.md` y `docs/preguntas-abiertas.md`.

## Al terminar cualquier tarea
- Ejecuta `bun run test` (Vitest) y `bun run build`