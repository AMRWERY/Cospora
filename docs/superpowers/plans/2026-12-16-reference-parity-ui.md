# Reference-parity UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the reference theme's missing storefront UI (frontend only, mock data) to the Nuxt 3 app.

**Architecture:** Mock data lives in `data/*.js`, read through `composables/use*.js` so the backend can replace them later. Client-only state lives in Pinia stores persisted to `localStorage` (guarded by `import.meta.client`). New components follow existing folders; all text goes through `$t()`.

**Tech Stack:** Nuxt 3, Vue 3 `<script setup>` (JS), Pinia, Tailwind (+ `tailwindcss-rtl`), `@nuxtjs/i18n`, `@nuxt/icon`, HeadlessUI.

**Spec:** `docs/superpowers/specs/2026-12-16-reference-parity-ui-design.md`

## Recon corrections to the spec (already in the codebase)
- Announcement bar + countdown exists in `components/layouts-components/navbar.vue` (top `<nav>`); currency menu markup exists but only shows USD and does nothing.
- Collection sort / items-per-page dropdowns and grid/list toggle exist in `components/products/filter-products.vue`, but sort/per-page are inert (`route: ''`), and `products-cards.vue` hardcodes `perPage = 5`. Compare is a local `isCompare` array in `products-cards.vue`.
- Product page (`pages/collections/[id].vue`) has static "sold in last 18 hours" text; no tabs.
- Footer and navbar links for Blog/About/Contact/FAQs/Lookbook/Search/Find a Store use `to=""`.

## Global Constraints
- JS only (no new TypeScript); `<script setup>`; Tailwind classes matching existing pages; RTL-safe utilities (`ms-/me-/ps-/pe-/start-/end-`, never `ml-/mr-/left-/right-`).
- Every new user-visible string is added to BOTH `locales/en.json` and `locales/ar.json` under a new top-level key per feature; no hardcoded English in templates.
- No Firebase reads/writes in new code. Do not touch `authStore`, `checkoutStore`, `usersStore`, dashboard pages.
- Own copy and mock content; no lorem ipsum, no demo branding.
- Optional product fields (`colors`, `soldOut`, `preOrder`) may be absent; UI must render without them.
- Repo has no test runner. Verification = `npx nuxi build` (must pass) plus a dev-server check of the listed URL. Do not add a test framework.

## Review Focus
- Arabic locale: new pages/components render RTL without overflow and with no missing-key warnings.
- Empty search query / no results shows an empty state, not a blank page.
- Compare list caps at 4; adding a 5th shows a message and does not add.
- Persisted state with a corrupted or unknown value (bad currency code, invalid JSON) falls back to defaults.
- Products lacking `colors`/`soldOut`/`preOrder`/`createdAt`/`price` still sort and render.
- Blog slug / FAQ lookups that don't exist show a not-found state.

---

### Task 1: Preferences store, currency switcher, cookie banner
**Files:**
- Create: `data/currencies.js`, `stores/preferencesStore.js`, `composables/useCurrency.js`, `components/layouts-components/cookie-banner.vue`
- Modify: `components/layouts-components/navbar.vue` (currency menu, lines ~26-70), `layouts/default.vue` (mount banner), `components/products/products-cards.vue`, `pages/collections/[id].vue`, `pages/shopping-cart.vue` (price display), `locales/en.json`, `locales/ar.json`

**Interfaces:**
- Produces: `CURRENCIES: { code: 'USD'|'EUR'|'GBP'|'CHF', symbol: string, rate: number }[]` (USD rate 1); `usePreferencesStore()` state `{ currency: 'USD', cookiesAccepted: boolean }`, actions `setCurrency(code)`, `acceptCookies()`; `useCurrency(): { currency: Ref<string>, format(amountUsd: number|string): string }`.

- [ ] **Step 1:** Create `data/currencies.js` with the four currencies and fixed illustrative rates.
- [ ] **Step 2:** Create `stores/preferencesStore.js`; hydrate from `localStorage` key `cospora-prefs` inside `import.meta.client`, ignore unknown currency codes, persist on every action.
- [ ] **Step 3:** Create `useCurrency.js` (`format` = `Intl.NumberFormat(locale, {style:'currency', currency})` of `amountUsd * rate`; locale from `useI18n`).
- [ ] **Step 4:** Make the navbar currency menu list `CURRENCIES`, show the selected code, call `setCurrency`.
- [ ] **Step 5:** Replace literal `$` + price in product cards, product detail, cart with `format(...)`.
- [ ] **Step 6:** Create `cookie-banner.vue` (`i18n` keys `cookie.*`: message, accept, privacy); shows until `cookiesAccepted`; mount in `layouts/default.vue`.
- [ ] **Step 7:** Verify: `npx nuxi build` passes; in dev, switching to EUR changes prices on `/collections/accessories`; accepting cookies hides the banner after reload.
- [ ] **Step 8:** Commit `feat: currency switcher and cookie banner`.

### Task 2: Recent-purchase popup
**Files:** Create `data/recentPurchases.js`, `components/layouts-components/recent-purchase-popup.vue`; modify `layouts/default.vue`, locales.

**Interfaces:** Consumes `useCurrency` not needed. Produces component `<recent-purchase-popup />`.

- [ ] **Step 1:** `data/recentPurchases.js`: ≥6 `{ name, city, product, image, minutesAgo }`.
- [ ] **Step 2:** Component cycles one entry every ~12s (first after 6s), dismissible, `fixed bottom-4 start-4`, clears its timers in `onUnmounted`; keys `recent_purchase.*` with `{name}/{city}/{minutes}` interpolation.
- [ ] **Step 3:** Mount in default layout. Verify build + popup appears and dismisses in dev. Commit.

### Task 3: Working sort / items-per-page and card badges + swatches
**Files:** Create `stores/collectionViewStore.js`, `components/products/product-badges.vue`, `components/products/color-swatches.vue`; modify `components/products/filter-products.vue` (script lines 419-440 + dropdown handlers), `components/products/products-cards.vue` (use store; remove `perPage = 5`; both grid and table views), locales.

**Interfaces:**
- Produces: `useCollectionViewStore()` state `{ sortBy: 'featured'|'price-asc'|'price-desc'|'name-asc'|'name-desc'|'date-asc'|'date-desc'|'best-selling', perPage: 12|16|20|24|30|50 }`, action `setSort(key)`, `setPerPage(n)`, and exported `sortProducts(list, sortBy): list` (pure, non-mutating, tolerant of missing `price`/`createdAt`/`sold`).
- `<product-badges :product>` renders Sale, New, Sold out (`product.soldOut`), Pre-order (`product.preOrder`). `<color-swatches :colors>` takes `string[]` of CSS colors, renders nothing when empty/absent.

- [ ] **Step 1:** Implement the store and `sortProducts`; default `perPage` 12, reset `currentPage` to 1 when sort/perPage change.
- [ ] **Step 2:** Give each dropdown option a stable `key`; mark `current` from the store; clicking calls the setters.
- [ ] **Step 3:** In `products-cards.vue` apply `sortProducts` after category filtering, paginate by `perPage`.
- [ ] **Step 4:** Create badge and swatch components; use in grid and list cards (replace inline Sale/New markup).
- [ ] **Step 5:** Verify: build passes; in dev, "Price, low to high" reorders `/collections/accessories`, choosing 12 vs 24 changes page size. Commit.

### Task 4: Compare
**Files:** Create `stores/compareStore.js`, `components/compare/compare-bar.vue`, `pages/compare.vue`; modify `products-cards.vue` (replace `isCompare`/`toggleCompare`), `layouts/default.vue`, locales.

**Interfaces:** `useCompareStore()` state `{ items: Product[] }` (persisted key `cospora-compare`), getters `count`, `has(id)`, actions `toggle(product): 'added'|'removed'|'full'`, `remove(id)`, `clear()`; max 4.

- [ ] **Step 1:** Implement store with cap and `'full'` result.
- [ ] **Step 2:** Cards call `toggle`, show toast/inline message on `'full'`, heart-style icon state from `has`.
- [ ] **Step 3:** `compare-bar.vue`: fixed bottom bar listing thumbnails with remove buttons and a "Compare" link to `/compare`; hidden when empty.
- [ ] **Step 4:** `pages/compare.vue`: table with rows Image, Name, Price, Description, Availability, Category, remove button; empty state with link to `/collections/accessories`.
- [ ] **Step 5:** Verify build + add 5 products in dev (5th is refused). Commit.

### Task 5: Product page tabs, reviews, social proof, promo countdown
**Files:** Create `data/reviews.js`, `composables/useReviews.js`, `composables/useCountdown.js`, `components/products/product-tabs.vue`, `components/products/promo-countdown.vue`; modify `pages/collections/[id].vue`, locales.

**Interfaces:** `useReviews(productId): { reviews: Ref<Review[]>, average: ComputedRef<number>, add(r: {name, rating, comment}): void }` (adds to in-memory/local state only; seed data for every product id when none exist); `useCountdown(endsAt: Date): { days, hours, minutes, seconds: Ref<number>, expired: Ref<boolean> }` (clears interval on unmount).

- [ ] **Step 1:** Data + composables; `add` validates rating 1-5 and non-empty comment.
- [ ] **Step 2:** `product-tabs.vue` with HeadlessUI `TabGroup`: Description (existing description), Customer Reviews (average stars, list, UI-only form with validation messages), Shipping & Returns (own copy: shipping times, 30-day returns).
- [ ] **Step 3:** `promo-countdown.vue` ("Limited-time offer ends in") using `useCountdown`; place above the price; end date = next midnight so it never shows expired.
- [ ] **Step 4:** Keep the existing "sold in last hours" line but move numbers into i18n interpolation; add "N customers viewing" line.
- [ ] **Step 5:** Verify build + `/collections/<an id>` shows tabs, submitting a review appends it. Commit.

### Task 6: Search
**Files:** Create `composables/useProductSearch.js`, `pages/search.vue`; modify `components/layouts-components/navbar.vue` (search icon → search drawer/input navigating to `/search?q=`), locales.

**Interfaces:** `useProductSearch(query: Ref<string>): { results: ComputedRef<Product[]>, loading: Ref<boolean> }` — case-insensitive match on title/subtitle/category over `useNewProductsStoreStore().products` (fetch if empty, same as `products-cards.vue`).

- [ ] **Step 1:** Composable; blank/whitespace query → empty results.
- [ ] **Step 2:** `pages/search.vue` reads `route.query.q`, shows "N results for 'q'" using existing product card markup (reuse `<product-badges>`), with empty state and a trending-terms row (static i18n list).
- [ ] **Step 3:** Wire navbar search (input submits `router.push({ path: '/search', query: { q } })`).
- [ ] **Step 4:** Verify build + `/search?q=` empty state and a known term. Commit.

### Task 7: Content pages
**Files:** Create `data/posts.js`, `data/faqs.js`, `data/stores.js`, `composables/useBlog.js`, `pages/blog/index.vue`, `pages/blog/[slug].vue`, `pages/about-us.vue`, `pages/contact-us.vue`, `pages/faqs.vue`, `pages/lookbook.vue`, `pages/find-a-store.vue`; modify `components/layouts-components/footer.vue`, `navbar.vue`, `components/home-components/recent-posts.vue` (real links), locales.

**Interfaces:** `useBlog(): { posts: Post[], getBySlug(slug: string): Post | undefined }`, `Post = { slug, title, excerpt, body: string[], image, date, author, tags: string[] }`. Mock `data/` files hold own-copy content (≥3 posts, ≥6 FAQs in 3 groups, ≥3 stores with address/hours/phone).

- [ ] **Step 1:** Data files + `useBlog`.
- [ ] **Step 2:** Blog list (cards, tag chips) and post page (not-found state for unknown slug; reuse `<social-media-sharing>`).
- [ ] **Step 3:** About (story, values, team), Contact (form with client-side validation and success message only; no submission), FAQs (HeadlessUI `Disclosure` accordion), Lookbook (image grid linking to collections), Find a Store (store cards with hours and a "get directions" link).
- [ ] **Step 4:** Replace every `to=""` for these destinations in footer/navbar (Blog, About, Contact, Help & FAQs, Lookbook, Find a Store, Search terms → `/search`, Shipping & Returns → `/faqs`).
- [ ] **Step 5:** Verify build and visit each route in dev in both locales. Commit.

### Task 8: i18n parity and final check
- [ ] **Step 1:** Run a one-off script (scratchpad, not committed) comparing key sets of `locales/en.json` and `locales/ar.json`; fix any asymmetry.
- [ ] **Step 2:** `npx nuxi build` passes; dev-server pass over every new route in `ar` (RTL) with no console warnings about missing keys.
- [ ] **Step 3:** Write `docs/superpowers/backend-followups.md` listing the backend/security items found (auth guards, card data in Firestore, order fields, mock-data composables to swap, 5s skeleton delay in `app.vue`). Commit.

---

## Addendum (requested during execution)
Cross-cutting changes the user added mid-run; all new code is TypeScript and uses VueUse where it fits.

- **Task 9 (done): locale-prefixed URLs** — `strategy: 'prefix'` (`/en`, `/ar`), `NuxtLinkLocale` for links, `localePath` for programmatic navigation, `<html lang dir>` from the active locale.
- **Task 9b (done): remove admin** — dashboard, orders, users, categories and product-management pages, dashboard layout and components, their stores, apexcharts, admin-email checks.
- **Task 10: dark / light mode.** `useColorMode` (VueUse, class strategy, persisted, `auto` follows OS) in `composables/useTheme.ts`; sun/moon toggle in the navbar; `.dark` overrides for the shared palette classes in `assets/css/tailwind.css` so every existing page is covered, then hand-tuned `dark:` classes on navbar, footer, product cards, product page, cart, checkout, new pages. No flash of wrong theme on load.
- **Task 11: animations and transitions.** `v-reveal` scroll-reveal directive (IntersectionObserver, plugin `plugins/reveal.client.ts`), `TransitionGroup` for product grid / compare / cart / wishlist, consistent hover and press transitions on cards and buttons, smoother dialogs, skeleton-to-content fade (shorten the hard-coded 5 s skeleton to 1.2 s), everything disabled under `prefers-reduced-motion`.
