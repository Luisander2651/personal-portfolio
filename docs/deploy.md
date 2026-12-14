# Publicación

Cómo se publica el sitio y cómo se registra cada versión. La skill `odd:publicar` sigue este documento y **este documento manda sobre la skill**. Los datos del hosting, los comandos y el detalle de cada comprobación están en [deployment.md](deployment.md); aquí no se repiten.

## Entornos

| Entorno | Dónde | Cuándo se publica |
| ------- | ----- | ----------------- |
| Local | `bun run dev` / `bun run preview` | Siempre |
| Staging | Vista previa de Vercel de cada PR (`noindex`) | Al subir cambios a la rama |
| Producción | Vercel, rama `main` | Al fusionar el PR (decisión 002) |

## Versiones (semver)

La tag `vMAYOR.MENOR.PARCHE` registra qué hay en producción; no despliega nada. La primera es `v0.1.0`.

| Sube | Cuándo |
| ---- | ------ |
| **MAYOR** | Rompe la compatibilidad: cambia la URL del sitio, se quita una ruta o se renombra un ancla |
| **MENOR** | Funcionalidad o contenido nuevo; lo anterior sigue funcionando |
| **PARCHE** | Corrección de un error (todo fix es PARCHE) |

- Mientras el sitio esté en `0.x`, el MENOR hace de MAYOR.
- Si solo entran fixes, es PARCHE; si entra algún spec, manda el spec.

## Antes de publicar

Se comprueba **antes de fusionar cada PR**, porque fusionar publica:

1. La rama está al día con `main`.
2. `bun run test` y `bun run build` en verde, y la CI del PR también: la CI avisa, pero no bloquea a Vercel.
3. `/odd:seguridad` sin hallazgos críticos o altos, si el carril lo pide.
4. La vista previa del PR revisada en móvil y escritorio, en `/` y `/en/`.
5. Luisander aprueba la fusión.

No hay migraciones ni respaldo: el sitio no tiene base de datos y cada despliegue anterior sigue disponible en Vercel.

## Pasos para publicar a producción

1. Fusionar el PR. Vercel construye y publica.
2. Verificar (abajo).
3. Registrar la versión con `/odd:publicar`, por cada PR o juntando varios: notas en `docs/versiones.md` con su PR y, al fusionarlo, tag `vX.Y.Z` sobre ese commit y push de la tag con confirmación.

## Verificar después de publicar

La lista de [deployment.md](deployment.md#verificación-posterior-al-despliegue), también en `/en/`.

## Revertir

1. Desde Vercel, volver al despliegue anterior ([pasos](deployment.md#volver-a-una-versión-anterior)).
2. `git revert` del commit problemático en una rama, con su PR; si no, el siguiente cambio lo vuelve a publicar.
3. Registrar la corrección como la siguiente versión. Una tag publicada nunca se borra ni se mueve.
