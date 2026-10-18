---
name: "DentissaApp — Dental Practice Management Platform"
order: 1
status: "completed"
featured: true
stack:
  - "Laravel 12"
  - "PostgreSQL"
  - "Vite"
  - "Redis"
  - "Laravel Queues"
  - "Cloudflare R2"
  - "DigitalOcean"
  - "Cloudflare"
  - "Let's Encrypt"
  - "UFW"
  - "PHPUnit"
  - "Pest"
  - "Mockery"
---

- Diseñé y desarrollé un backend modular con Laravel 12 y PostgreSQL siguiendo los principios de Clean Architecture para desacoplar la lógica de negocio de los frameworks externos.
- Integré Vite y Redis para optimizar la entrega de recursos y el almacenamiento en caché de sesiones, garantizando baja latencia en la programación de citas y la actualización de expedientes de pacientes.
- Desplegué la plataforma en producción en DigitalOcean con HTTPS (Let's Encrypt), Cloudflare y firewall UFW, y almacené en Cloudflare R2 el contenido gestionado de la galería y las certificaciones.
- Implementé colas de Laravel para enviar en segundo plano mensajes automáticos de WhatsApp con plantillas y correos de restablecimiento de contraseña.
- Escribí pruebas unitarias y de integración con PHPUnit, Pest y Mockery.
