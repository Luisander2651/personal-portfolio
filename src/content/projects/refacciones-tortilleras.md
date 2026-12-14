---
name: "Refacciones Tortilleras — AI Function-Calling Parts Catalog"
order: 2
status: "in-production"
featured: false
stack:
  - "Cloudflare Workers"
  - "Hono"
  - "React"
  - "Cloudflare D1"
  - "Drizzle ORM"
  - "zod"
  - "MCP"
  - "OAuth"
---

- Desarrollé, para un negocio familiar de refacciones con precios desactualizados, un catálogo y un panel de administración en Cloudflare Workers (Hono, React, D1, Drizzle, zod) sin costo de infraestructura; 74 archivos de pruebas.
- Construí un servidor MCP remoto con OAuth: Claude busca refacciones aunque haya erratas y propone cambios de precio por lote, altas y bajas; el servidor hace los cálculos y nada cambia hasta que el administrador lo aprueba.
