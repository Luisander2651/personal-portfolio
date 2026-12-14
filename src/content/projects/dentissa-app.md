---
name: "DentissaApp — Dental Practice Management Platform"
order: 1
status: "completed"
featured: true
stack:
  - "Laravel 12"
  - "PostgreSQL"
  - "Redis"
  - "Laravel Queues"
  - "Laravel Sanctum"
  - "Brevo"
  - "DigitalOcean"
  - "Cloudflare"
  - "Cloudflare R2"
  - "PHPUnit"
  - "Pest"
  - "GitHub Actions"
---

- Diseñé un monolito modular con Laravel 12 y PostgreSQL, con capas Domain, Application e Infrastructure por módulo y autenticación SPA con Sanctum.
- Implementé notificaciones asíncronas con Laravel Queues sobre Redis: correos con Brevo y mensajes automáticos de WhatsApp con Twilio (retirados después para cumplir los requisitos de privacidad de Meta).
- Desplegué la plataforma en producción en DigitalOcean detrás de Cloudflare, con HTTPS (Let's Encrypt), firewall UFW y almacenamiento en Cloudflare R2; más de 200 archivos de pruebas con PHPUnit y Pest se ejecutan en GitHub Actions.
