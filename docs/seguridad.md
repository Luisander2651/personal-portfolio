# Seguridad

Lista de lo que hay que cuidar en personal-website y cómo se revisa. La usan:

- la plantilla de specs (sección "Seguridad"): al redactar un spec se eligen las amenazas que toca;
- la skill `odd:seguridad`: antes de cada PR revisa el código contra esta lista y corre las herramientas automáticas.

**Referencias vigentes:** OWASP Top 10 (edición —, por confirmar) y OWASP ASVS —, por confirmar (nivel 2).
**Última revisión de esta lista:** 2026-12-14. Se revisa cada 3 meses con `/odd:seguridad actualizar`.

## Cómo se usa

- Las amenazas tienen número fijo (`S-01`, `S-02`…). Un spec las cita por número; no copia el texto.
- Cada amenaza dice **qué se exige** y **cómo se prueba**. Lo que se exige se vuelve criterio de aceptación del spec que la toca.
- Una amenaza nueva se agrega con el siguiente número en el mismo PR donde aparece.
- Una amenaza no se borra: si deja de aplicar, se marca "ya no aplica" con la decisión que lo explica.

## Gravedad de los hallazgos y qué bloquea un PR

| Gravedad    | Ejemplo                                                         | Qué pasa                                                      |
| ----------- | --------------------------------------------------------------- | ------------------------------------------------------------- |
| **Crítica** | Una ruta protegida responde sin permiso; un precio lo manda el cliente | Bloquea el PR. Se corrige en el mismo cambio                  |
| **Alta**    | Cookie de sesión sin `HttpOnly`; dependencia con CVE alta y parche | Bloquea el PR, salvo que Luisander lo acepte como riesgo |
| **Media**   | Falta un encabezado de seguridad; un error muestra detalles internos | Se corrige ahora o se anota en "Pendientes"                   |
| **Baja**    | Endurecimiento sin un caso de abuso claro                       | Se anota en "Pendientes"                                      |

## Amenazas

### Mínimo fijo (activas en cualquier perfil)

**S-01 — Secretos en el repo.** —

- **Riesgo:** una llave de API, la contraseña de la base o el secreto de sesión queda en el historial de git y cualquiera con acceso al repo la usa.
- **Hoy:** el sitio no usa variables de entorno ni secretos, así que no hay `.env.example`; se crea si aparece la primera.
- **Se exige:** `.env` en `.gitignore`; `.env.example` con las llaves vacías; el código lee los secretos del entorno; los del despliegue viven en los secretos del repo o del entorno de GitHub.
- **Se prueba:** la revisión antes del PR busca patrones de llaves y tokens en el diff (`git diff` + búsqueda de `key`, `secret`, `token`, `password`, cadenas largas en base64) y que `.env` no esté versionado.

**S-02 — Entradas sin validar.** —

- **Riesgo:** un dato que entra (cuerpo de una petición, formulario, archivo, salida de un modelo de IA o de una función que llama) llega sin revisar a la base o a la lógica: inyección, tipos inesperados, valores fuera de rango.
- **Hoy:** el sitio no recibe datos de visitantes; la única entrada es el contenido de `src/content/`, validado con `schemas.ts`.
- **Se exige:** cada entrada se valida con un esquema en el borde (tipos, largo, formato) antes de usarla; las consultas a la base van parametrizadas; un error de validación responde 400 sin detalles internos.
- **Se prueba:** por cada ruta o función que recibe datos, una prueba con una entrada inválida que espera el rechazo.

**S-03 — Flujo principal sin prueba.** —

- **Riesgo:** un cambio rompe lo que hace útil al sistema (por ejemplo, ya nadie puede entrar) y se publica sin que nadie lo note.
- **Se exige:** una prueba automática recorre el flujo principal de `docs/funcionamiento.md` de punta a punta y corre con el comando de pruebas y en el workflow de publicación.
- **Se prueba:** la prueba existe, pasa, y el workflow de publicación falla si ella falla.

### Del proyecto

**S-04 — Datos personales de más.** —

- **Riesgo:** se publica un dato que el autor no quería dar, como teléfono, dirección, matrícula o los metadatos de un archivo. Una vez indexado no se puede retirar del todo.
- **Se exige:** los únicos datos de contacto son correo, GitHub, LinkedIn y ubicación a nivel de estado. El CV original (`.docx`, `.pdf`) no se sube al repo ni a `public/`.
- **Se prueba:** el esquema de `profile` no tiene otros campos de contacto; en la revisión se buscan teléfonos y direcciones en el diff.

**S-05 — Datos profesionales no veraces.** —

- **Riesgo:** el sitio afirma una experiencia, métrica o tecnología que el autor no tiene, o la versión en inglés dice algo distinto.
- **Se exige:** todo dato sale de `docs/cv.md` (constitución §8) y `docs/cv.en.md` no agrega nada.
- **Se prueba:** `tests/content/entries.test.ts` y `tests/content/cv-translation.test.ts`.

**S-06 — Información confidencial de un cliente o empleador.** —

- **Riesgo:** se publica el nombre de un cliente, un proyecto interno o un detalle de seguridad sin permiso.
- **Se exige:** nombres de clientes y sistemas internos, solo con confirmación expresa del autor; si hay duda, se describe de forma genérica.
- **Se prueba:** a mano, en la revisión de cada cambio del CV.

**S-07 — Código o recursos de terceros en la página.** —

- **Riesgo:** un script, una fuente o una imagen externa puede rastrear al visitante o ejecutar código ajeno.
- **Se exige:** la home no carga recursos de otros dominios; fuentes e iconos van en el propio sitio.
- **Se prueba:** en la revisión, buscando `src=` y `href=` de recursos externos en `dist/`.

**S-08 — Dependencias con vulnerabilidades.** —

- **Riesgo:** un paquete del build queda comprometido y altera el sitio generado.
- **Se exige:** `bun.lock` versionado, `--frozen-lockfile` en la CI, dependencias mínimas y `bun audit` sin avisos críticos o altos sin atender.
- **Se prueba:** `bun audit` y `tests/project-setup.test.ts`.

**S-09 — Cabeceras de seguridad ausentes.** —

- **Riesgo:** otro sitio incrusta la página o el navegador interpreta mal un archivo.
- **Se exige:** `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy` en todas las rutas.
- **Se prueba:** `tests/project/vercel-config.test.ts`.

**S-10 — Suplantación o pérdida de indexación por URL equivocada.** —

- **Riesgo:** la canónica, el sitemap o el `hreflang` apuntan a otra dirección, o `noindex` llega a producción.
- **Se exige:** toda URL absoluta se deriva de `site`; solo la 404 lleva `noindex`.
- **Se prueba:** `tests/lib/seo.test.ts`, `tests/components/seo-head.test.ts` y `tests/pages/seo-files.test.ts`.

## En pausa (perfil mvp)

<!-- Amenazas que se identificaron pero todavía no se exigen porque el perfil es mvp (E-03 en pausa). /odd:endurecer las pasa a "Del proyecto" con su número, sin volver a investigarlas. Mismo formato que arriba. En production, esta sección queda vacía. -->

—

## Herramientas automáticas

| Herramienta | Qué revisa | Cómo se corre |
| ----------- | ---------- | ------------- |
| `bun audit` | Avisos de seguridad de las dependencias | `bun audit`, en local |
| GitHub Actions | Tests y build en cada PR y push a `main` | `.github/workflows/ci.yml` |

## Cómo se actualiza

`/odd:seguridad actualizar` consulta OWASP Top 10, OWASP ASVS y los avisos de seguridad de las dependencias principales, y propone cambios con su fuente. Nada se edita sin aprobación.

## Riesgos aceptados

| Hallazgo | Gravedad | Por qué se acepta | Aceptó | Fecha |
| -------- | -------- | ----------------- | ------ | ----- |
| La URL anterior redirige con 307 (temporal) desde el panel de Vercel, no con la 308 de `vercel.json`; los buscadores pueden tardar más en pasar la URL vieja a la nueva (S-10) | Baja | Los enlaces viejos llegan a la URL oficial, y la canónica y el sitemap ya apuntan a ella | Luisander | 2026-12-21 |

## Pendientes

| Hallazgo | Gravedad | Amenaza | Dónde se corrige |
| -------- | -------- | ------- | ---------------- |
| `bun audit` (2026-12-14): 5 avisos medios en herramientas de desarrollo y build: `@vitest/mocker` 5.0.0 (2) y `css-what` 7.0.0 (3). Los otros 33, incluidos los 12 altos, se corrigieron en `spec/016-cv-update` | Media | S-08 | `@vitest/mocker`: al actualizar Vitest a 5.0.3 o posterior. `css-what`: cuando `svgo` y `css-select` admitan la 8.1.0 |
| `bun audit` (2026-12-21): aviso medio nuevo en `semver` 7.8.5 (ReDoS al leer rangos), dependencia del build; no llega al visitante | Media | S-08 | Al actualizar las dependencias que lo traen a `semver` 7.8.6 o posterior |
| `bun audit` (2026-12-27): 6 avisos nuevos en `domutils` 3.2.2 (`astro > svgo > css-select`), 2 altos (GHSA-42h4-gpjh-8xhf y GHSA-67qx-9g9r-35qr: consumo excesivo de CPU con documentos muy anidados) y 4 medios. Es una dependencia del build; no llega al visitante. Aceptación del riesgo: pendiente de Luisander | Alta | S-08 | Cuando `svgo` admita `css-select` 7, que ya usa `domutils` 4. Hoy no hay versión compatible con el parche |
| La CI no corre un escáner de dependencias ni hay actualizaciones automáticas (E-01) | Media | S-08 | Propuesta: spec de CI de seguridad |
