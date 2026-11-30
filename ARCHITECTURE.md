# Architecture

## 1. System Overview

```text
Browser
  │
  ├── Server Components ──► public catalog queries ──► Supabase Postgres (RLS)
  ├── Client Components ──► server actions ─────────► Supabase (user session + RLS)
  └── Checkout/auth ─────► route handlers ─────────► Paystack API
                                            └──────► Paystack webhook
                                                       │
                                                       ▼
                                             Server-side verification
                                                       │
                                             orders / payments / stock
```

The application is a single Next.js App Router project in `vantage/`. There is no separate backend service. Supabase provides the database, authentication, and file storage; Next.js provides the server runtime and API boundary.

## 2. Directory Responsibilities

| Path | Responsibility |
|---|---|
| `app/(store)` | Public storefront routes |
| `app/(auth)` | Login, registration, password recovery |
| `app/account` | Authenticated customer area |
| `app/admin` | Protected back-office area |
| `app/api` | Webhooks and scheduled jobs only |
| `components/ui` | Design-system primitives |
| `components/store` | Storefront-specific components |
| `components/admin` | Admin-specific components |
| `actions` | Server actions grouped by domain |
| `lib/supabase` | Supabase clients and generated types |
| `lib/data` | Data-access queries |
| `lib/services` | Order, inventory, discount, and payment business logic |
| `lib/paystack` | Paystack API and webhook verification |
| `lib/validation` | Shared Zod schemas |
| `lib/email` | Transactional email templates and sending |
| `supabase` | Migrations, seed data, local configuration |
| `tests` | Unit, integration, and end-to-end tests |

## 3. Rendering and Data Flow

### Public catalog

- Server Components query a cookie-less Supabase client.
- Catalog queries may use `'use cache'` and cache tags.
- Admin mutations call `revalidateTag` for affected catalog data.
- No personalized data is cached.

### Authenticated areas

- Server Components use a request-scoped Supabase client with cookies.
- Cart, checkout, account, and admin pages remain dynamic.
- Do not call `cookies()` inside cached catalog functions.

### Mutations

- Use server actions for forms, cart operations, checkout, and admin changes.
- Server actions validate input with Zod, check authorization, and return typed results.
- Use route handlers for Paystack webhooks and cron jobs because they need raw request bodies and dedicated methods.

## 4. Authentication and Authorization

- Supabase Auth handles registration, login, logout, email verification, and password recovery.
- `profiles.role` supports `customer`, `staff`, and `admin`.
- Authenticated users can update their own profile but not the `role` column.
- Role changes happen only through the service role.
- Admin pages and server actions perform explicit role checks.
- RLS is the final database boundary.
- Middleware/proxy handles session refresh and a first-pass admin redirect; it is not the only authorization check.

## 5. Guest Cart and Wishlist

- Guest cart is stored in a signed, `HttpOnly`, `SameSite=Lax` cookie.
- The cookie contains variant IDs and quantities only. Prices are always recalculated from the database.
- Authenticated carts are stored in `carts` and `cart_items`.
- On login, the guest cart merges into the user cart.
- Guest wishlist uses local storage; authenticated wishlist uses the database.
- Guest checkout creates an order directly from the validated cookie cart.

## 6. Orders and Inventory

- Orders store immutable snapshots of product names, variant labels, SKUs, unit prices, line totals, addresses, and shipping method.
- Order numbers are human-readable and unique.
- Stock is reserved at order creation in a database transaction with row locks.
- Reservations expire if payment is not completed.
- A scheduled job releases expired reservations and cancels unpaid orders.
- Successful payment commits the reservation and records an inventory movement.
- Cancellation or refund releases or restores stock according to the order state.

### Order status flow

```text
pending_payment ──► paid ──► processing ──► shipped ──► delivered
       │                         │
       └──► cancelled            └──► cancelled / refunded
```

Payment status is tracked separately: `pending`, `success`, `failed`, `refunded`.

## 7. Payments

1. Checkout validates the cart and calculates totals on the server.
2. An order is created with reserved stock and a pending payment state.
3. The server initializes Paystack with the server-calculated amount.
4. The customer is redirected to Paystack.
5. Paystack redirects back to the callback route.
6. The server verifies the transaction through the Paystack API.
7. Paystack sends a webhook. The server verifies the signature and processes the event idempotently.
8. Only a verified, matching transaction marks the order paid.

Verification checks:

- Reference matches a known payment attempt.
- Amount equals the order total in minor units.
- Currency matches the order currency.
- Status is successful.
- The webhook event has not been processed before.

## 8. Email and Notifications

- Transactional email uses an outbox table for reliability.
- Events include order confirmation, payment failure, shipment, delivery, cancellation, refund, and admin new-order alerts.
- Password reset emails are handled by Supabase Auth.
- Newsletter signup uses double opt-in and signed unsubscribe tokens.

## 9. Caching

The existing `next.config.ts` enables `cacheComponents` and `partialPrefetching`.

Rules:

- Cache only public catalog and content data.
- Never cache cart, checkout, account, or admin data.
- Use cache tags per entity.
- Revalidate tags after admin mutations.
- Keep the public Supabase client free of cookies.
- Verify every feature with `npm run build`.

## 10. Environment Variables

Public variables are safe to expose to the browser. Server variables must never be prefixed with `NEXT_PUBLIC_`.

Public:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

Server-only:

- `SUPABASE_SERVICE_ROLE_KEY`
- `PAYSTACK_SECRET_KEY`
- `CART_COOKIE_SECRET`
- `EMAIL_API_KEY`
- `EMAIL_FROM`
- `CRON_SECRET`

Validation lives in `lib/env.ts` and `lib/env.public.ts`.

## 11. Testing Architecture

- Unit tests cover pure logic: money, discounts, shipping, tax, validation, signatures, and state transitions.
- Integration tests run against local Supabase and cover RLS, RPCs, reservations, and redemptions.
- Component tests cover interactive UI.
- Playwright covers critical customer and admin journeys.
- CI runs lint, typecheck, unit tests, build, and E2E smoke tests.

## 12. Current Constraints

- Local Docker is not currently installed; `supabase start` and database integration tests require it.
- The repository has no committed lockfile yet.
- The current `node_modules/` is incomplete and must be restored with `npm install`.
