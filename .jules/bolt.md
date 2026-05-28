## 2024-05-28 - Optimization in WorksheetsPage.tsx
**Learning:** Moving `.toLowerCase()` outside a `.filter()` array method in React significantly speeds up the loop by preventing redundant string allocations and conversions on each item.
**Action:** When looping over text for search filtering, always lower-case the search string once before the loop and use `useMemo`.
