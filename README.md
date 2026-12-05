# Commerce Studio

Editorial retail storefront for fashion, training gear and studio electronics — dispatched from one warehouse — with a merchant admin panel and a theme customisation studio.

**[Open the live demo →](https://shahid0219.github.io/commerce-studio/)** · works on desktop and mobile browsers, no install or sign-in required.

| | |
| --- | --- |
| Storefront | https://shahid0219.github.io/commerce-studio/ |
| Merchant admin | https://shahid0219.github.io/commerce-studio/admin |
| Customisation studio | https://shahid0219.github.io/commerce-studio/studio |
| Mobile build | https://shahid0219.github.io/commerce-studio/mobile |

> **Status:** self-contained front-end demonstration. Every screen works and is click-through ready, but there is no server, database or payment processor behind it. See [Demonstrations vs. production integrations](#demonstrations-vs-production-integrations) before treating any figure or action as real.

---

## Quick start

**Requirements:** [Bun](https://bun.sh/) 1.0+ (recommended). Node.js 20+ with `npm` also works — every script is plain `vite`/`tsc`.

```bash
bun install
bun run dev
```

The dev server is pinned to loopback and prints its URL (default `http://127.0.0.1:5173/`).

No environment variables, secrets, database or external services are needed. A fresh clone is runnable with `bun install && bun run dev`.

### Scripts

| Script | What it does |
| --- | --- |
| `bun run dev` | Vite dev server on `127.0.0.1` (default port 5173). Override with `bun run dev -- --port 5174`. |
| `bun run build` | TypeScript check (`tsc --noEmit`) followed by a production build into `dist/`. |
| `bun run preview` | Serves the built `dist/` on `127.0.0.1` (default port 4173). |
| `npx tsc --noEmit` | Type check only. |

### Serving the production build

```bash
bun run build          # writes dist/
bun run preview        # http://127.0.0.1:4173/
```

`dist/` is a static bundle: `index.html` plus `assets/` and the copied `public/` folder. It can be served by any static host. Because routing is client-side, a host must rewrite unknown paths to `index.html` (or the app must be entered from `/`).

### Deployment (GitHub Pages)

The live demo is a static build published by `.github/workflows/deploy.yml` on every push to `main`:

```bash
bun run build:pages   # same build, with base path /commerce-studio/
```

Pages has no server-side rewrites, so the workflow copies `index.html` to `404.html`. A deep link such as `/product/merino-overshirt` is answered with that file and the router resolves the route in the browser. `src/lib/asset.ts` prefixes `public/` image paths with the deployment base, which is why product photography loads on Pages and in local development alike.

---

## Routes

| Route | Screen |
| --- | --- |
| `/` | Storefront homepage (mobile layout below 768 px) |
| `/search` | Catalog with search, category filter, price cap and sorting |
| `/product/:id` | Product detail — gallery, colour/size, add to bag |
| `/bag` | Shopping bag, quantities, promo code |
| `/checkout` | Delivery address, delivery method, payment step |
| `/orders` | Order history with tracking timeline |
| `/admin` | Merchant dashboard (sales overview, recent orders) |
| `/admin/products` | Product catalog table + edit dialog |
| `/admin/inventory` | Stock levels, restock actions |
| `/admin/categories` | Category list, visibility, create/edit |
| `/admin/customers` | Customer directory, search, CSV export |
| `/admin/discounts` | Discount codes, status tabs, create form |
| `/studio` | Customisation studio (palette, type, sections, preview) |
| `/mobile/*` | Mobile-only versions of the storefront screens (`/mobile`, `/mobile/search`, `/mobile/product`, `/mobile/bag`, `/mobile/checkout`, `/mobile/orders`) |

Demo promo code: **AUTUMN15** (15% off). Free express shipping over **₹15,000**.

---

## Project layout

```
src/
  main.tsx                   # React entry
  App.tsx                    # Routes + desktop/mobile switch
  index.css                  # Tailwind layers + component classes
  lib/
    catalog.ts               # The 7-product catalog (single source of truth)
    cart.tsx                 # Cart context + localStorage persistence
    hooks.ts                 # Media query, reveal, currency formatting
  components/
    StorefrontShell.tsx      # Announcement bar, header, nav, footer
    AdminShell.tsx           # Merchant sidebar + top bar
    MobileShell.tsx          # Mobile header + bottom tab bar
    ProductCard.tsx, Button.tsx, StatCard.tsx, Reveal.tsx, PageTransition.tsx
  pages/
    storefront/              # Home, Search, ProductDetail, ShoppingBag,
                             # Checkout, OrderHistory
    admin/                   # Dashboard, Products, Inventory, Categories,
                             # Customers, Discounts
    mobile/                  # Same six storefront screens, mobile layout
    studio/CustomizationStudio.tsx
public/assets/               # Product and editorial photography (local, ~7 MB)
screenshots/                 # Reference captures (see below)
design-reference/            # Original design system notes and screens
```

Stack: React 19, React Router 7, Vite 8, Tailwind CSS 3, TypeScript 7.

---

## Demonstrations vs. production integrations

This project is a **UI/UX demonstration**. Nothing here talks to a server — there are no `fetch`/XHR calls anywhere in `src/`.

| Area | What exists | What a production build needs |
| --- | --- | --- |
| Catalog (7 products, prices, badges, copy) | Static fixtures in `src/lib/catalog.ts` | Product API / CMS |
| Storefront sections (categories, promos, bundles) | Hand-authored markup with local images | CMS or merchandising service |
| Search, category filter, price cap, sort | Client-side over the 7 fixtures | Search service or indexed API |
| Bag | React state, persisted to `localStorage` under `commerce-studio.cart.v1` on this device only | Server cart tied to a session or account |
| Promo codes (`AUTUMN15`) | Constant in the bag screen, applied locally | Discount service with server-side validation |
| Checkout → **Place order** | Validates the form, shows a payment step, then navigates to `/orders`. **No order is created and no payment is taken.** | Payment gateway (Razorpay/Stripe), order API, webhooks |
| Payment methods | Static options (card / UPI / cash on delivery / wallet) | Tokenised gateway integration |
| Orders & tracking timeline | Demo order records rendered from in-page data | Orders API + carrier tracking |
| Admin dashboard figures | Illustrative numbers (₹12,84,500 revenue, 1,482 orders, 304 SKUs, 96.4 % health) | Real warehouse/analytics data — not business results |
| Admin products / inventory / categories / customers / discounts | Edits and toggles mutate React state in the page. They work visually but **reset on reload**. | Admin API with persistence, validation and audit log |
| CSV export (orders, customers) | Builds a CSV in the browser and downloads it via a Blob | Server-generated export if the data set grows |
| Customisation studio **Save draft** / **Publish** | Simulated progress then a success state; the chosen palette/type/sections are **not persisted or applied globally** | Theme store (DB + object storage for uploads) and a publish pipeline |
| Hero image upload (studio) | Object URL preview in the browser session | Upload service with storage |
| Accounts, login, permissions | None. `/admin` and `/studio` are open routes | Authentication, roles, route guards |
| Analytics, email, errors | Not present | Analytics, transactional email, error reporting |

All customer names, orders, revenue figures and customer counts are invented sample data for presentation purposes.

---

## Screenshots

`screenshots/` holds reference captures of the finished build. The current set (1440 px desktop, 390 px mobile):

| File | Screen |
| --- | --- |
| `homepage-desktop-final-v2.png` | Homepage — full page |
| `product-listing-desktop-final-v2.png` | Catalog / search results |
| `product-detail-desktop-final-v2.png` | Product detail — Merino Wool Overshirt |
| `shopping-bag-desktop-final-v2.png` | Shopping bag with the seed bag |
| `admin-dashboard-desktop-final-v2.png` | Merchant dashboard |
| `admin-products-desktop-final-v2.png` | Product catalog table |
| `mobile-homepage-final.png` | Mobile homepage (390 px) |

Older `*-final.png`, `before-*` and `after-*` files are kept as a record of earlier iterations and are not part of the current presentation set.

---

## Repository

- Remote: `https://github.com/shahid0219/commerce-studio`
- Branch: `main`
- History is linear and preserved; earlier work (including the initial Stitch-derived design pass) is intact in `git log`.
