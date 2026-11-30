# Vantage Storefront

Clothing e-commerce application built with Next.js App Router, TypeScript, Tailwind CSS, Supabase, and Paystack.

> Status: foundation only. Storefront, accounts, cart, checkout, payments, and admin features are not implemented yet.

## Prerequisites

- Node.js `>=20.9.0` (local development currently uses Node 24)
- npm
- Docker Desktop for local Supabase (`supabase start`), or a hosted Supabase development project
- Supabase and Paystack test accounts for the features that use them

## Setup

```bash
npm install
```

Create the local environment file:

```bash
# macOS/Linux
cp .env.example .env.local

# Windows PowerShell
Copy-Item .env.example .env.local
```

Fill in the values in `.env.local`. Never commit `.env.local`.

Start the app:

```bash
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting |
| `npm test` | Run unit tests once |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:coverage` | Run unit tests with coverage |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run test:e2e:ui` | Open the Playwright UI |
| `npm run db:start` | Start local Supabase |
| `npm run db:stop` | Stop local Supabase |
| `npm run db:reset` | Reset the local database and apply migrations |
| `npm run db:types` | Generate TypeScript types from the local database |

## Project documentation

- [Project plan](../PROJECT_PLAN.md)
- [Architecture](../ARCHITECTURE.md)
- [Database schema](../DATABASE_SCHEMA.md)
- [Feature checklist](../FEATURES.md)
- [Development log](../DEVELOPMENT_LOG.md)

## Repository layout

- `vantage/` — this Next.js application
- `essentials/` — design mockups and sliced assets, not imported directly by the app
- `AGENTS.md` — repository-specific instructions for coding agents
