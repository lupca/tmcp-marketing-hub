
## 2024-05-20 - [Memoizing page-level list filters]
**Learning:** Found multiple top-level page components (Campaigns, Worksheets, etc.) that filter large main data sets `items.filter(...)` directly inside the render body. When these components re-render (due to unrelated state changes, like opening a modal), this triggers an `O(N)` string comparison loop.
**Action:** Always wrap top-level array filtering logic in `useMemo`, and hoist `toLowerCase()` operations outside the inner filter loops to save string allocation and execution time. Ensure these operations are verified via `cat` or tests.
