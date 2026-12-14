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

- Designed a modular monolith in Laravel 12 and PostgreSQL with Domain, Application and Infrastructure layers per module and Sanctum SPA authentication.
- Built async notifications with Redis-backed Laravel Queues: Brevo emails and automated WhatsApp messages via Twilio (later retired to comply with Meta's privacy requirements).
- Deployed the platform to production on DigitalOcean behind Cloudflare with HTTPS (Let's Encrypt), a UFW firewall and Cloudflare R2 storage; 200+ PHPUnit and Pest test files run in GitHub Actions.
