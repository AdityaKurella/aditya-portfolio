# Aditya Kurella — AI Automation Developer Portfolio

A light-theme, Swiss-editorial portfolio website built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion. It presents Aditya Kurella's work in AI-powered workflow automation, n8n orchestration, WhatsApp Cloud API systems, and PostgreSQL-backed backend integrations.

## Featured Projects & Boundaries

1. **AI Lead Intelligence & Acquisition Suite** — [Source Repository](https://github.com/AdityaKurella/ai-lead-intelligence-suite.)
   - 11 native n8n 2.22.6 workflows, 15-table PostgreSQL 16 state machine, 9 PL/pgSQL procedures, explainable 6-dimension scoring, SHA-256 human approval tokens, and 5 documented test suites.
   - *Boundary*: Prototype with deterministic mock AI adapters, synthetic enrichment signals, and `DRY_RUN_MODE=true` email delivery; not a live production deployment.

2. **Bakery WhatsApp Ordering System** — [Source Repository](https://github.com/AdityaKurella/bakery-whatsapp-ordering-system)
   - 6 modular n8n 2.22.6 workflows (`A`–`F`), raw-body HMAC-SHA256 webhook verification, transactional cart/order state in PostgreSQL, notification outbox with retry handling, and 179 JavaScript unit assertions.
   - *Boundary*: Repository documents static validation (`tools/validate.py`), local unit tests, and a SQL smoke test with demo data; live production customer deployment is not claimed.

3. **Lead Management System** — [Source Repository](https://github.com/AdityaKurella/lead-management-system)
   - 4 modular n8n workflows (`01`–`04`) integrating Google Sheets, Gmail, and Gemini API for lead qualification, human-approved sending, scheduled follow-ups, and reply detection.
   - *Boundary*: Exported workflow JSON files require the user's own credentials, sheet/URL configuration, and isolated end-to-end testing before live use.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (custom light-theme palette: warm ivory, electric cobalt, terracotta coral, sage)
- **Motion & Icons**: Framer Motion + Lucide React

## Local Development

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Vercel Deployment

1. Push the target branch (or merge into `main`) on GitHub (`AdityaKurella/aditya-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/) — Vercel auto-detects Next.js (`npm run build`).
3. No custom environment variables are required for this static/SSR portfolio.
4. Trigger deployment and verify the live URL.

## Contact

- **GitHub**: [https://github.com/AdityaKurella](https://github.com/AdityaKurella)
- **LinkedIn**: [https://www.linkedin.com/in/aditya-kurella/](https://www.linkedin.com/in/aditya-kurella/)
- **Email**: [shivaaditya227@gmail.com](mailto:shivaaditya227@gmail.com)
