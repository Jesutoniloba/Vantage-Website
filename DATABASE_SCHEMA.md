# Database Schema

> Status: design only. Migrations begin in F03. This document is the source of truth for the intended schema and must be updated when migrations change.

## 1. Conventions

- Primary keys are `uuid` unless noted.
- Timestamps are `timestamptz`.
- Money is stored as integer **minor units** (for example, kobo) plus a currency code.
- Public URLs use unique `slug` columns.
- `created_at` and `updated_at` are maintained consistently; `updated_at` uses a trigger.
- Never store card data, raw secrets, or unnecessary personal information.
- Use `text` with explicit checks for status-like fields, or PostgreSQL enums when the values are stable.

## 2. Relationship Overview

```text
auth.users 1─1 profiles
profiles 1─* addresses
categories 1─* products
products 1─* product_images
products 1─* product_variants *─1 colors
product_variants *─1 sizes
products 1─* reviews
profiles 1─* carts 1─* cart_items *─1 product_variants
profiles 1─* orders 1─* order_items *─1 product_variants
orders 1─* payments
orders 1─* order_status_history
orders 1─* refunds
discounts 1─* discount_redemptions *─1 orders
shipping_zones 1─* shipping_methods
```

## 3. Tables

### Identity and access

| Table | Columns |
|---|---|
| `profiles` | `id` PK → `auth.users`, `full_name`, `phone`, `role` (`customer`, `staff`, `admin`), `created_at`, `updated_at` |
| `addresses` | `id`, `user_id` → `profiles`, `label`, `full_name`, `phone`, `line1`, `line2`, `city`, `state`, `postal_code`, `country`, `is_default`, timestamps |
| `admin_audit_logs` | `id`, `actor_id` → `profiles`, `action`, `entity_type`, `entity_id`, `metadata jsonb`, `created_at` |

Role rules:

- Customers may update their own profile fields but not `role`.
- Column-level privileges and RLS prevent self-escalation.
- Only the service role changes roles.
- `security definer` helpers must set a fixed `search_path`.

### Catalog

| Table | Columns |
|---|---|
| `categories` | `id`, `name`, `slug`, `description`, `image_path`, `parent_id` → `categories`, `sort_order`, `is_active`, timestamps |
| `products` | `id`, `category_id` → `categories`, `name`, `slug`, `short_description`, `description`, `status` (`draft`, `active`, `archived`), `base_price_minor`, `compare_at_price_minor`, `currency`, `is_featured`, `is_new_arrival`, `is_best_seller`, `seo_title`, `seo_description`, `published_at`, timestamps |
| `product_images` | `id`, `product_id`, `storage_path`, `alt_text`, `sort_order`, `is_primary` |
| `colors` | `id`, `name`, `slug`, `hex`, `is_active` |
| `sizes` | `id`, `name`, `slug`, `sort_order`, `is_active` |
| `product_variants` | `id`, `product_id`, `color_id`, `size_id`, `sku`, `price_minor` nullable, `stock_on_hand`, `stock_reserved`, `stock_available` generated, `low_stock_threshold`, `is_active` |
| `inventory_movements` | `id`, `variant_id`, `delta`, `reason`, `reference_type`, `reference_id`, `note`, `created_by`, `created_at` |
| `reviews` | `id`, `product_id`, `user_id`, `order_item_id`, `rating` 1–5, `title`, `body`, `status` (`pending`, `approved`, `rejected`), timestamps |

Catalog rules:

- Product slug and variant SKU are unique.
- Variant combinations are unique per product, colour, and size.
- `stock_available = stock_on_hand - stock_reserved`.
- Stock may never go negative.
- Archiving a product hides it from public queries without deleting order history.

### Commerce

| Table | Columns |
|---|---|
| `carts` | `id`, `user_id`, `status` (`active`, `converted`, `abandoned`), `currency`, timestamps |
| `cart_items` | `id`, `cart_id`, `variant_id`, `quantity`, `created_at` |
| `orders` | `id`, `order_number`, `user_id` nullable, `email`, `phone`, `status`, `payment_status`, `currency`, `subtotal_minor`, `discount_minor`, `shipping_minor`, `tax_minor`, `total_minor`, shipping/billing JSON snapshots, shipping method snapshot, `notes`, `reservation_expires_at`, `paid_at`, `cancelled_at`, timestamps |
| `order_items` | `id`, `order_id`, `variant_id` nullable, `product_id` nullable, `product_name`, `variant_label`, `sku`, `unit_price_minor`, `quantity`, `line_total_minor`, `image_path` |
| `payments` | `id`, `order_id`, `provider`, `reference` unique, `amount_minor`, `currency`, `status`, `channel`, `gateway_response`, `raw_response jsonb`, `verified_at`, `created_at` |
| `payment_events` | `id`, `provider`, `event_id` unique, `event_type`, `reference`, `payload jsonb`, `processed_at` |
| `order_status_history` | `id`, `order_id`, `from_status`, `to_status`, `note`, `changed_by`, `created_at` |
| `refunds` | `id`, `order_id`, `payment_id`, `amount_minor`, `reason`, `status`, `provider_reference`, timestamps |

Commerce rules:

- Order items snapshot product/price data at purchase time.
- `order_number` and payment `reference` are unique.
- Payment events are deduplicated by provider event ID.
- Only verified payments mark orders as paid.
- Cart items are unique per cart and variant.

### Promotions and configuration

| Table | Columns |
|---|---|
| `discounts` | `id`, `code` unique, `type` (`percentage`, `fixed`), `value`, `min_subtotal_minor`, `max_discount_minor`, `starts_at`, `ends_at`, `usage_limit`, `per_customer_limit`, `applies_to jsonb`, `is_active` |
| `discount_redemptions` | `id`, `discount_id`, `order_id`, `user_id`, `email`, `amount_minor`, `created_at` |
| `shipping_zones` | `id`, `name`, `country`, `state`, `city`, `is_active` |
| `shipping_methods` | `id`, `zone_id`, `name`, `description`, `fee_minor`, `free_threshold_minor`, `estimated_days_min`, `estimated_days_max`, `is_active` |
| `tax_rates` | `id`, `name`, `country`, `state`, `rate_basis_points`, `is_inclusive`, `is_active` |
| `store_settings` | `key` PK, `value jsonb`, `updated_at`, `updated_by` |

### Content and engagement

| Table | Columns |
|---|---|
| `banners` | `id`, `title`, `subtitle`, `image_path`, `href`, `placement`, `starts_at`, `ends_at`, `is_active`, `sort_order` |
| `newsletter_subscribers` | `id`, `email` unique, `status` (`pending`, `confirmed`, `unsubscribed`), `source`, `confirmed_at`, `created_at` |
| `contact_messages` | `id`, `name`, `email`, `subject`, `message`, `status`, `created_at`, `handled_by` |
| `faqs` | `id`, `question`, `answer`, `category`, `sort_order`, `is_published` |
| `content_pages` | `id`, `slug` unique, `title`, `body`, `seo_title`, `seo_description`, `is_published`, timestamps |
| `notifications_outbox` | `id`, `type`, `recipient`, `payload jsonb`, `status`, `attempts`, `sent_at`, `created_at` |

## 4. Key Constraints and Indexes

- Unique: `products.slug`, `categories.slug`, `content_pages.slug`, `product_variants.sku`, `orders.order_number`, `payments.reference`, `discounts.code`, `newsletter_subscribers.email`.
- Unique: `(product_id, color_id, size_id)` on variants; `(cart_id, variant_id)` on cart items; `(user_id, product_id)` on reviews.
- Partial unique: one default address per user.
- Check: stock values non-negative; ratings between 1 and 5; order totals non-negative.
- Search: `pg_trgm` and full-text index on product name/description.
- Catalog: index active products by category and published date.
- Orders: index by user and date, status, email, and order number.
- Banners: index by placement and active date window.
- Reviews: index `(product_id, status)`.

## 5. RLS Summary

| Table | Public | Customer | Admin |
|---|---|---|---|
| Active catalog/content | Read | Read | Full |
| Approved reviews | Read | Insert eligible review | Moderate |
| Profiles | None | Own select/update (no role) | Full |
| Addresses | None | Own CRUD | Read for orders |
| Carts/items | None | Own CRUD | Support read |
| Wishlist | None | Own CRUD | None |
| Orders/items | None | Own read | Full |
| Payments/refunds | None | None | Full |
| Discounts | None | Validation only | Full |
| Newsletter/contact | Insert via server action | Own status | Full |
| Audit logs | None | None | Read |

RLS is mandatory on every table. Public read policies must filter to active/published rows. Service-role access is server-only.

## 6. Migration Workflow

- Migrations live in `vantage/supabase/migrations/`.
- Generate types with `npm run db:types`.
- Reset locally with `npm run db:reset`.
- Never edit generated types by hand.
- Every schema change must include RLS policies and indexes in the same migration.
- Document schema changes in this file and `DEVELOPMENT_LOG.md`.
