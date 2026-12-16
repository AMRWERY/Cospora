# Cospora reference-parity UI (frontend only)

## Intent
Bring the Nuxt 3 storefront in line with the reference theme (https://cospora-theme.myshopify.com/) by adding its missing UI features. Frontend only; backend comes later.

## Goals
- Add: announcement bar + countdown, currency switcher, cookie banner, recent-purchase popup, Find a Store, Search, Blog (+post), About, Contact, FAQs, Lookbook, Compare, collection sort / items-per-page / grid-list, card badges + swatches, product-page Reviews and Shipping & Returns tabs, social proof, promo countdown.
- Every new string in `locales/en.json` and `locales/ar.json`; RTL-safe layouts.

## Non-goals / anti-goals
- No backend, Firebase writes, auth guards, checkout/order data fixes, or security fixes (tracked for later).
- Do not copy the demo's lorem ipsum or its leaked developer text.

## Constraints
- Nuxt 3, Tailwind, Pinia, existing component folders and auto-import (`pathPrefix: false`).

## Approaches
- A. Mock data in `data/*.js` behind composables (`useBlog`, `useReviews`, ...); client-only state in Pinia stores persisted to localStorage. **Chosen.**
- B. Hardcoded per page: faster but forces page rewrites later.
- C. Fake REST layer (json-server / server/api): more machinery than UI-only needs.

## Build order
1. Global extras  2. Collection controls + card badges/swatches  3. Compare + product tabs + social proof  4. Search  5. Content pages.
Build check after each batch.

## Left to the builder
Exact visual styling (follow existing Tailwind patterns), mock data content, component naming.
