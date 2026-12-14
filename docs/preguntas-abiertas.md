# Preguntas abiertas

Lo que falta decidir. Cada pregunta lleva número fijo (`P-01`, `P-02`…) y se cruza con el índice de specs (`docs/specs/LEEME.md`, columna "Preguntas"):

- **Bloquea:** specs que **no se pueden redactar** sin la respuesta (por ejemplo, falta definir la tabla que crean). Quedan en **Bloqueado**.
- **Afecta con supuesto:** specs que se redactan tomando el supuesto de la última columna; si la respuesta es otra, se revisan.

Una pregunta que no bloquea ni afecta a ningún spec dice "—" y por qué sigue abierta. Cuando se responde, se mueve a "Respondidas" con la decisión que la cerró, y los specs que bloqueaba pasan a **Por redactar** (`odd:spec`).

| #    | Pregunta | A quién | Bloquea | Afecta con supuesto | Supuesto mientras tanto |
| ---- | -------- | ------- | ------- | ------------------- | ----------------------- |
| P-01 | ¿Se puede publicar el nombre del cliente de Digie y el detalle de su ERP interno? | Luisander (y Digie) | — | 016 | No: "el sistema POS de un cliente" y "el ERP de la empresa" |

## Respondidas

| #    | Pregunta | Respuesta | Decisión | Specs que se desbloquearon |
| ---- | -------- | --------- | -------- | -------------------------- |
| P-02 | ¿Qué estado llevan los plugins ai-dd y odd? | "En producción": odd se usa a diario en Digie | 003 | Ninguno bloqueado (afectaba a 016) |
