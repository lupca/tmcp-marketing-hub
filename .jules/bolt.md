## 2026-04-23 - [Memoizing List Filtering]
**Learning:** When components manage internal state (modals, forms) and also render filtered lists, omitting useMemo for list filtering causes O(N) re-calculations on every render. Hoisting toLowerCase() outside the filter callback further prevents O(N) string creations per render cycle.
**Action:** Always wrap .filter() logic in useMemo and hoist invariant transformations (like toLowerCase) outside the loop in React list components.
