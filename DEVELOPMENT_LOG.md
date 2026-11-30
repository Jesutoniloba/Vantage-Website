# Development Log

## 2026-11-30 — Plan approved, F01 scaffolded

### Planning

- Inspected the repository:
  - `vantage/` is a default Next.js 16.4.6 App Router app with React 19.3.0, TypeScript strict, and Tailwind CSS v4.
  - `essentials/` contains 1080×1350 design mockups and sliced PNG assets. These are references only.
  - No Supabase, Paystack, test framework, or Git repository existed.
  - `vantage/node_modules/` was incomplete (`.bin/` and `next/package.json` missing).
- The master project plan was approved.

### F01 decisions

- Keep a single Next.js application in `vantage/`; do not introduce a separate backend or monorepo.
- Use server actions for mutations, route handlers for webhooks/cron, and Supabase for Postgres/Auth/Storage.
- Store money as integer minor units.
- Use a signed `HttpOnly` cookie for guest carts and database carts for authenticated customers.
- Keep project documentation at the repository root so it is discoverable alongside `AGENTS.md`.
- Use Vitest for unit/integration tests and Playwright for E2E tests.
- Keep environment validation lazy so builds do not require every secret until a feature uses it.

### F01 files created or modified

Repository root:

- `.gitignore`
- `.github/workflows/ci.yml`
- `PROJECT_PLAN.md`
- `ARCHITECTURE.md`
- `DATABASE_SCHEMA.md`
- `FEATURES.md`
- `DEVELOPMENT_LOG.md`
- `AGENTS.md` (updated)

Application (`vantage/`):

- `package.json` — scripts, engine, Zod, server-only, Vitest, Playwright, Supabase CLI
- `.gitignore` — env example exception, Playwright/coverage/Supabase temp ignores
- `.env.example`
- `README.md`
- `eslint.config.mjs` — ignores for generated/test artifacts
- `vitest.config.ts`
- `vitest.setup.ts`
- `playwright.config.ts`
- `lib/env.ts`
- `lib/env.public.ts`
- `lib/utils/money.ts`
- `lib/supabase/README.md`
- `types/server-only.d.ts`
- `tests/unit/money.test.ts`
- `tests/e2e/smoke.spec.ts`

### Verification status

F01 is **not complete** yet.

Blocked by:

- `npm install` failed twice with `ECONNRESET` from the npm registry. No `package-lock.json` was generated.
- The existing `node_modules/` remains incomplete.
- Docker Desktop is not installed, so local Supabase (`supabase start`) and database integration tests cannot run yet.

Git:

- Initialized the repository at the workspace root.
- Committed the F01 scaffold as `dc30df9` (`chore: scaffold project foundation and tooling`).

Manual check completed:

- Compiled `lib/utils/money.ts` with the locally available TypeScript compiler and ran assertions for formatting and parsing. All checks passed.

Not yet run:

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run test:e2e`

### Next steps

1. Restore dependencies with a stable network connection.
2. Generate and commit `package-lock.json`.
3. Run lint, typecheck, unit tests, build, and the Playwright smoke test.
4. Fix any scaffolding issues.
5. Mark F01 done in `FEATURES.md` only after verification passes.
6. Decide whether to install Docker Desktop or use a hosted Supabase development project before F03.
