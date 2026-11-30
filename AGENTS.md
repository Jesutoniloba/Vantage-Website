# AGENTS.md

## Repository layout
- `vantage/` — the Next.js app. There is **no `package.json` at the repo root**, so run every npm/node command from `vantage/`.
- `essentials/` — design source material only. `design.jpg` / `Artboard 1.png` are the 1080×1350 mockups; `Asset 1-8.png` are sliced assets. Nothing here is imported by the app.
- Design images must be copied into `vantage/public/` before use — Next cannot serve or import files from `../essentials`.
- Project docs live at the root: `PROJECT_PLAN.md`, `ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, `FEATURES.md`, `DEVELOPMENT_LOG.md`.

## Setup
- Node `>=20.9.0` (local development currently uses Node 24).
- Run `npm install` from `vantage/` before trusting any script. The original `node_modules/` was incomplete and F01 installation is still pending, so `package-lock.json` is not committed yet.
- Docker Desktop is **not installed**. Local Supabase (`npm run db:start`) and database integration tests need it, or a hosted Supabase development project.
- Copy `vantage/.env.example` to `vantage/.env.local`; never commit `.env.local`.

## Commands (run from `vantage/`)
- `npm run dev` — dev server at http://localhost:3000
- `npm run build` then `npm start` — production build/serve
- `npm run lint` — ESLint flat config (`next/core-web-vitals` + TypeScript); it does not autofix. Use `npx eslint . --fix`.
- `npm run typecheck` — `tsc --noEmit`. `next-env.d.ts` imports generated `.next/types`, so run `npm run dev` or `npm run build` once first.
- `npm test` / `npm run test:watch` / `npm run test:coverage` — Vitest unit tests.
- `npm run test:e2e` / `npm run test:e2e:ui` — Playwright; install browsers with `npx playwright install chromium` first.
- `npm run db:start` / `db:stop` / `db:reset` / `db:types` — Supabase CLI workflows.

## Toolchain quirks
- Next.js 16 App Router, React 19, TypeScript strict mode.
- Tailwind CSS v4 via `@tailwindcss/turbopack`. There is **no `tailwind.config.*`**; theme tokens belong in `app/globals.css` under `@theme inline`.
- `next.config.ts` enables non-default behavior: `cacheComponents`, `partialPrefetching`, and `experimental.agentFeedback`. Run `npm run build` after changing data fetching or route rendering; `cacheComponents` enforces caching rules at build time.
- Cache only public catalog/content data. Never cache cart, checkout, account, or admin data.
- Import alias `@/*` maps to the `vantage/` root (e.g. `@/components/foo` → `vantage/components/foo`).
- `next-env.d.ts`, `.next/`, and `lib/supabase/database.types.ts` are generated; do not edit them.
- Money is stored and passed as integer minor units (kobo), never floats.

## Feature workflow
- Build one feature at a time. Present the feature plan and file list, then wait for approval before coding.
- Do not silently combine features or rewrite unrelated code.
- After each feature: test it, verify existing features, update `FEATURES.md` and `DEVELOPMENT_LOG.md`, then stop.
- Current progress and open business decisions are in `FEATURES.md` and `PROJECT_PLAN.md`.
