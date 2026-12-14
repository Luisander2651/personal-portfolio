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

- Developed, for a family parts business with outdated prices, a catalog and admin panel on Cloudflare Workers (Hono, React, D1, Drizzle, zod) at zero infrastructure cost; 74 test files.
- Built a remote MCP server with OAuth: Claude searches parts despite typos and proposes batch price changes, new products and removals; the server does the math and nothing changes until the admin approves.
