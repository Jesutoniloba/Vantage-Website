# Feature Checklist

Status values: `Not started`, `In progress`, `Blocked`, `Done`.

> F01 is scaffolded but not verified because dependency installation is blocked by an npm registry connection error. It is not marked done.

## Phase 0 — Foundation

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F01 | Project foundation and tooling | In progress — verification blocked | Scripts/configs/tests/docs and initial commit exist; install and all checks still pending |
| F02 | Design system and application shell | Not started | Responsive header/footer, UI primitives, accessible states |
| F03 | Supabase data foundation, RLS, storage | Not started | Migrations reset cleanly; generated types; public/private access correct |
| F04 | Authentication and customer accounts | Not started | Register, verify, login, logout, reset, profile, session refresh |
| F05 | Admin authorization and dashboard shell | Not started | Customers blocked; admin role enforced server-side and in RLS |

## Phase 1 — Catalog

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F06 | Category management and browsing | Not started | Admin CRUD; active categories public; safe deletion rules |
| F07 | Product, variant, and image management | Not started | Product/variant CRUD, uploads, stock, active/archived visibility |
| F08 | Homepage and merchandising | Not started | Hero, featured, new arrivals, best sellers, categories, responsive |
| F09 | Shop search, filters, and sorting | Not started | URL-driven search/filter/sort/pagination; active products only |
| F10 | Product detail page | Not started | Gallery, variant selection, stock, add to cart, related, recently viewed |
| F11 | Wishlist | Not started | Guest local, auth persisted, merge on login, empty state |

## Phase 2 — Commerce

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F12 | Shopping cart | Not started | Guest cookie cart, auth DB cart, merge, server-side totals |
| F13 | Customer addresses | Not started | Own CRUD, one default, guest checkout address path |
| F14 | Shipping and tax configuration | Not started | Admin config; server-side fees/tax by destination |
| F15 | Discount codes | Not started | Admin CRUD; server validation; atomic redemption |
| F16 | Checkout and order creation | Not started | Server totals, stock reservation, idempotent order creation |
| F17 | Paystack payments | Not started | Initialize, verify, signed webhook, idempotent fulfilment |
| F18 | Order confirmation and notifications | Not started | Confirmation page, customer/admin emails, retries |
| F19 | Order history and tracking | Not started | Owner access, guest lookup, status timeline, cancellation rules |

## Phase 3 — Admin Operations

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F20 | Admin order management | Not started | Search/filter, status transitions, tracking, cancel/refund, audit |
| F21 | Inventory management | Not started | Stock/reserved/available, adjustments, movement history |
| F22 | Customer management | Not started | Search, profile, addresses, orders, minimal PII |
| F23 | Admin dashboard overview | Not started | Revenue, order/product stats, low stock, date ranges |
| F24 | Promotional banner management | Not started | CRUD, scheduling, ordering, storefront rendering |

## Phase 4 — Engagement and Content

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F25 | Reviews and ratings | Not started | Verified purchase, moderation, approved display, aggregates |
| F26 | About, Contact, FAQ | Not started | Responsive pages, contact storage, FAQ search |
| F27 | Newsletter, WhatsApp, social | Not started | Double opt-in, unsubscribe, configurable links |
| F28 | SEO and structured data | Not started | Metadata, canonical, sitemap, robots, JSON-LD, noindex private routes |

## Phase 5 — Launch

| ID | Feature | Status | Key acceptance |
|---|---|---|---|
| F29 | Quality, security, deployment | Not started | E2E green, a11y/performance targets, security review, deploy docs |

## Definition of Done

Every feature must satisfy:

- Acceptance criteria met.
- Unit/integration tests added and passing.
- E2E coverage for the main path where applicable.
- Loading, empty, error, and unauthorized states handled.
- Responsive at mobile, tablet, and desktop.
- Accessibility basics verified.
- No secrets or service-role keys in client code.
- Existing tests still pass.
- `PROJECT_PLAN.md`, `ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, `DEVELOPMENT_LOG.md`, and this file updated when relevant.

## Workflow

1. Explain the feature.
2. List files to create or modify.
3. Explain architectural fit.
4. Identify dependencies.
5. Present the implementation plan.
6. Wait for approval.
7. Implement only that feature.
8. Test it.
9. Fix issues.
10. Verify existing features.
11. Summarize.
12. Update documentation and this checklist.
13. Wait for the next instruction.
