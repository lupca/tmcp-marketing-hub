## 2023-11-06 - [Frontend Optimization] useMemo for Derived Lists
**Learning:** Found multiple dashboard and list pages defining `filtered` array variables via array `.filter()` inside the React render body. This is an anti-pattern as it recalculates the filtered list on every state change (e.g., input typing, loading spinners), causing O(N) operations and unnecessary re-renders.
**Action:** Always wrap derived list computations in `useMemo` with appropriate dependency arrays (`[items, search]`) to cache the result across renders when the underlying data or search query has not changed.
