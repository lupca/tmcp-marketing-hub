## 2024-04-29 - O(N*M) Render Blocking in Calendar Grid
**Learning:** Found an $O(N)$ array filter (`events.filter(e => e.event_date?.startsWith(dateStr))`) being called for every single cell in a calendar grid (M cells), turning into an $O(N \times M)$ operation blocking the React render cycle during month navigations.
**Action:** Always replace O(N) filtering inside UI grids/loops with an O(1) Map lookup. By generating the Map once via `useMemo` using a truncated `YYYY-MM-DD` string key (`.substring(0, 10)`), the per-cell lookup drops to O(1), restoring snappy render performance.
