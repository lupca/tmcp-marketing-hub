## 2024-05-18 - [Optimization] Memoized List Filtering in SocialAccountsPage.tsx
**Learning:** `SocialAccountsPage.tsx` filtering logic was calculating the `filtered` list un-memoized on each render and repeatedly doing `.toLowerCase().trim()` inside the O(N) array iteration for each list item. This creates latency during typing.
**Action:** When filtering lists using local search inputs, always wrap the array generation in `useMemo` (e.g. `const filtered = useMemo(...)`), hoist operations like `.toLowerCase()` outside the loop, and return the original array directly if search is empty.
