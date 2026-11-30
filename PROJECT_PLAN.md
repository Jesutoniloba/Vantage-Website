# Vantage Clothing Store — Project Plan

## 1. Purpose

Build a professional clothing e-commerce platform with a customer storefront and an administrative dashboard. The project is delivered one feature at a time using the "build the forest one tree at a time" principle.

## 2. Development Philosophy

- Build one feature at a time.
- Plan before coding, then wait for approval.
- Test each feature before moving on.
- Verify that existing features still work.
- Prefer maintainable, modular code over premature complexity.
- Never sacrifice functionality for visual appearance.
- Do not invent brand identity, product information, or business rules. Use clearly marked placeholders until real information is available.

## 3. Technology Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File storage | Supabase Storage |
| Payments | Paystack |
| Validation | Zod |
| Unit/integration tests | Vitest |
| End-to-end tests | Playwright |
| Version control | Git + GitHub |
| Deployment | Vercel |

## 4. Scope Summary

### Storefront
Homepage, navigation/footer, hero and promotional banners, featured products, new arrivals, best sellers, categories, shop page, search, filters, sorting, product details, image gallery, size/colour selection, stock availability.

### Shopping experience
Cart, quantity updates, cart totals, wishlist, checkout, delivery information, order summary, confirmation, order history, order tracking.

### Customer accounts
Registration, login/logout, password recovery, profile, saved addresses, previous orders, wishlist management, guest checkout where appropriate.

### Administration
Secure admin authentication, dashboard overview, sales/order/product statistics, product CRUD, image uploads, category management, size/colour management, inventory, order management, customer information, status updates, discounts, promotional banners.

### Payments and orders
Paystack initialization, verification, status management, bank transfer where supported, unique order IDs, notifications, cancellation, payment failure handling.

### Additional features
Discount coupons, reviews, ratings, related products, recently viewed products, newsletter, WhatsApp contact, social links, About, Contact, FAQ.

### Quality and security
Responsive design, validation, error/loading/empty states, secure authentication, role-based authorization, database security, input sanitization, SEO, performance, accessibility, testing, deployment.

## 5. Architecture Summary

- Single Next.js application at `vantage/`.
- Storefront and admin live in the same app behind route groups.
- Server Components handle reads; server actions handle mutations.
- Route handlers handle Paystack webhooks and scheduled jobs.
- Supabase provides Postgres, Auth, and Storage.
- RLS is the final data boundary; server-side role checks are also required.
- Guest cart uses a signed `HttpOnly` cookie; authenticated cart uses database rows.
- Orders store immutable snapshots of product, price, address, and shipping data.
- Paystack payments are initialized and verified on the server. Browser success is never trusted.
- Public catalog data can be cached; cart, checkout, account, and admin data must remain dynamic.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for details.

## 6. Development Phases

| Phase | Focus | Features |
|---|---|---|
| 0 | Foundation | F01 Project foundation, F02 Design system/shell, F03 Data foundation, F04 Authentication, F05 Admin access |
| 1 | Catalog | F06 Categories, F07 Products/variants, F08 Homepage, F09 Shop, F10 Product detail, F11 Wishlist |
| 2 | Commerce | F12 Cart, F13 Addresses, F14 Shipping/tax, F15 Discounts, F16 Checkout/orders, F17 Paystack, F18 Notifications, F19 Order history |
| 3 | Admin operations | F20 Orders, F21 Inventory, F22 Customers, F23 Dashboard, F24 Banners |
| 4 | Engagement | F25 Reviews, F26 Content pages, F27 Newsletter/social, F28 SEO |
| 5 | Launch | F29 Quality, security, deployment |

## 7. Feature Index

| ID | Feature | Phase | Primary dependencies |
|---|---|---|---|
| F01 | Project foundation and tooling | 0 | None |
| F02 | Design system and shell | 0 | F01 |
| F03 | Supabase data foundation | 0 | F01 |
| F04 | Authentication and accounts | 0 | F03 |
| F05 | Admin authorization and shell | 0 | F03, F04 |
| F06 | Category management | 1 | F03, F05 |
| F07 | Product and variant management | 1 | F06 |
| F08 | Homepage and merchandising | 1 | F02, F07, F24 |
| F09 | Shop search, filters, sorting | 1 | F07 |
| F10 | Product detail page | 1 | F07, F12, F25 |
| F11 | Wishlist | 1 | F04, F07 |
| F12 | Shopping cart | 2 | F04, F07, F10 |
| F13 | Customer addresses | 2 | F04 |
| F14 | Shipping and tax | 2 | F05, F13 |
| F15 | Discount codes | 2 | F05, F12, F16 |
| F16 | Checkout and order creation | 2 | F12, F13, F14, F15 |
| F17 | Paystack payments | 2 | F16 |
| F18 | Order confirmation and notifications | 2 | F16, F17 |
| F19 | Order history and tracking | 2 | F04, F16, F17 |
| F20 | Admin order management | 3 | F05, F17, F19 |
| F21 | Inventory management | 3 | F07, F16, F20 |
| F22 | Customer management | 3 | F05, F19, F20 |
| F23 | Admin dashboard overview | 3 | F20, F21 |
| F24 | Promotional banner management | 3 | F05, F07, F08 |
| F25 | Reviews and ratings | 4 | F10, F19, F20 |
| F26 | About, Contact, FAQ | 4 | F02 |
| F27 | Newsletter, WhatsApp, social | 4 | F02, F26 |
| F28 | SEO and structured data | 4 | F08, F09, F10, F26 |
| F29 | Quality, security, deployment | 5 | All features |

Detailed acceptance criteria and status are tracked in [FEATURES.md](./FEATURES.md).

## 8. Implementation Order

1. F01 — Project foundation and tooling
2. F02 — Design system and application shell
3. F03 — Supabase schema, RLS, storage, generated types
4. F04 — Authentication and customer accounts
5. F05 — Admin authorization and dashboard shell
6. F06 — Categories
7. F07 — Products, variants, and images
8. F08 — Homepage
9. F09 — Shop catalog
10. F10 — Product detail page
11. F11 — Wishlist
12. F12 — Cart
13. F13/F14/F15 — Addresses, shipping/tax, discounts
14. F16/F17/F18/F19 — Checkout, Paystack, notifications, order history
15. F20/F21/F22/F23/F24 — Admin operations
16. F25/F26/F27/F28 — Engagement and content
17. F29 — Hardening and deployment

Do not start catalog pages before products exist. Do not start checkout before cart totals are trustworthy. Do not start payment before order creation and inventory reservation are correct.

## 9. Feature Workflow

For every feature:

1. Explain what will be built.
2. List files to create or modify.
3. Explain architectural fit.
4. Identify dependencies.
5. Present the implementation plan.
6. Wait for approval.
7. Implement only that feature.
8. Test it.
9. Fix issues.
10. Verify existing features still work.
11. Summarize.
12. Update documentation and `FEATURES.md`.
13. Wait for the next instruction.

## 10. Open Business Decisions

These must be answered before the relevant feature:

- Final brand name, logo, fonts, colours, and design coverage.
- Market, currency, language, and enabled Paystack channels.
- Shipping zones, fees, free-shipping threshold, and delivery estimates.
- Tax rates and whether displayed prices include tax.
- Product/category/variant model and initial product data source.
- Guest checkout policy and order lookup method.
- Admin roles, MFA requirement, and refund authority.
- Email provider, sending domain, WhatsApp number, and newsletter provider.
- Return, exchange, refund, and cancellation policies.
- Domain, GitHub repository, Supabase region, and Vercel team.

Until these are confirmed, placeholders must be clearly identified and must not be presented as production business rules.
