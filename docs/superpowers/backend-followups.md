# Backend follow-ups

The storefront UI is done; these items need the backend (or are known problems that were deliberately left alone).

## Replace mock data (swap the composable internals, pages stay unchanged)
- `useBlog` / `data/posts.ts`: blog posts
- `useReviews` / `data/reviews.ts`: reviews (new reviews are saved in localStorage only)
- `data/faqs.ts`, `data/stores.ts`: FAQs and store locations
- `data/recentPurchases.ts`: "someone recently bought" popup (should come from real orders)
- `data/currencies.ts`: fixed illustrative exchange rates (use live rates)
- `useSocialProof`: "sold in last N hours" / "N customers viewing" are generated numbers
- `useProductSearch`: filters products already in the client store (use a server query)
- `pages/contact-us.vue`: the form validates but does not send anything
- `stores/compareStore.ts`, `stores/preferencesStore.ts`: localStorage only
- Product fields the UI already reads but Firestore does not store yet: `colors`, `soldOut`, `preOrder`, `createdAt`, `sold`

## Known problems left untouched
- Orders: `checkoutStore.saveCheckoutData` saves **card number, expiry and CVV** to Firestore. Never store these; use a payment provider.
- Orders do not save cart items, user id, total or status; `order-summary.vue` generates a new order id on load instead of reading the saved order.
- `authStore`: state kept in `sessionStorage`, no `onAuthStateChanged`; `signInWithGoogle` calls `getDocs` where a lookup/`addDoc` was intended; duplicate `users` docs on Google sign-up. The `isBlocked` check on login remains, but there is no longer any UI to block users.
- No Firestore security rules in the repo.
- `product` images are hotlinked from `justfields.com`.
- Both `package-lock.json` and `yarn.lock` exist; `yarn.lock` still lists the removed `apexcharts` packages. Pick one package manager.

## Removed in this branch
- The whole admin side: dashboard, orders list, users, categories and product management pages, the dashboard layout and components, their stores (`productsStore`, `categoriesStore`, `usersStore`, `sidebar`), the apexcharts plugin and packages, the admin-email checks. The Firestore `products` collection is now read-only from this app, so products must be added another way until an admin tool is rebuilt.
