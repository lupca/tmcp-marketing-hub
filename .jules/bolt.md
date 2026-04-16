
## 2025-05-15 - React Render Loop O(N) Array Filter Optimization
**Learning:** This application heavily relies on grouping/filtering related PocketBase data inside map functions (e.g., inside calendar grids or Kanban boards). In `CalendarPage.tsx`, performing a `.filter` based on `date.startsWith(dateStr)` on an array of events 42 times for every calendar cell on every render creates massive performance overhead as event arrays grow. The `substring(0,10)` on `YYYY-MM-DD HH:mm:ss` strings is perfectly safe for dates coming from PocketBase.
**Action:** Always replace nested `.filter` operations inside render maps with a one-time `useMemo` hash map generation (`O(N)`) and subsequent `O(1)` map lookups when displaying calendar cells, timeline items, or funnel stages.
