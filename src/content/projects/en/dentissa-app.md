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

- Designed and developed a modular backend with Laravel 12 and PostgreSQL following Clean Architecture principles to decouple business logic from external frameworks.
- Integrated Vite and Redis to optimize asset delivery and session caching, ensuring low latency in appointment scheduling and patient record updates.
- Deployed the platform to production on DigitalOcean with HTTPS (Let's Encrypt), Cloudflare and a UFW firewall, and stored the managed gallery and certification content on Cloudflare R2.
- Implemented Laravel queues to send automated WhatsApp template messages and password reset emails in the background.
- Wrote unit and integration tests with PHPUnit, Pest and Mockery.
