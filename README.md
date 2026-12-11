# Aditya Kurella — AI Automation Developer

A light, editorial-style portfolio for AI automation, workflow engineering and backend systems.

## Visual direction

- Warm paper canvas, cobalt blue and citrus-lime accents.
- Workflow-inspired hero illustration and project-specific visual panels.
- Responsive layout for desktop and mobile.
- Accessibility-minded reduced-motion handling and readable contrast.

## Featured work

### AI Lead Intelligence & Acquisition Suite
An n8n and PostgreSQL workflow suite for lead intake, account enrichment, explainable scoring, approval-gated drafting, delivery and lifecycle recovery.

Repository: https://github.com/AdityaKurella/ai-lead-intelligence-suite.

**Status boundaries:** The README documents deterministic mock AI inference, synthetic enrichment signals and dry-run outbound email. Do not describe it as a live production deployment.

### Bakery WhatsApp Ordering System
A WhatsApp ordering workflow with n8n, PostgreSQL, transactional order state, webhook verification and operational recovery.

Repository: https://github.com/AdityaKurella/bakery-whatsapp-ordering-system

**Status boundaries:** The repository documents static validation and local test evidence, including 179 JavaScript assertions. It does not establish a live customer deployment.

### Lead Management System
Four modular n8n workflow exports for lead capture, qualification, approval-gated sending, follow-ups and reply/status management.

Repository: https://github.com/AdityaKurella/lead-management-system

**Status boundaries:** Credentials, Google Sheet configuration and isolated end-to-end testing are required before live use.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run lint
npm run build
```

## Deployment

The project is a Next.js application and can be deployed to Vercel or another compatible host. The `light-ai-automation-v2` branch contains the new light visual version; the `main` branch retains the earlier version.

## Contact

- GitHub: https://github.com/AdityaKurella
- LinkedIn: https://www.linkedin.com/in/aditya-kurella/
- Email: shivaaditya227@gmail.com

© Aditya Kurella
