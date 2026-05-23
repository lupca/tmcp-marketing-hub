## 2024-05-24 - Memoize filtered list computation in modal-heavy list pages
**Learning:** List view pages that store modal form state within the same component cause the entire component structure, including list filtering, to re-render on every keystroke within the modal form, causing typing latency.
**Action:** Always memoize expensive list computations (like filtering) using `useMemo` on these pages and hoist constant calculations (e.g., `search.toLowerCase()`) outside the iteration loop to prevent significant typing latency and improve React rendering performance.
