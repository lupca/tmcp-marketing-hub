## 2024-05-01 - Calendar Render Performance Grid Update
**Learning:** In a codebase featuring grid/calendar views (e.g. `CalendarPage.tsx`), we discovered an anti-pattern: filtering an array of events (`O(N)`) inside the render loop for each cell (`42` cells). This leads to `O(42 * N)` operations on every render, causing sluggishness when event counts grow.
**Action:** Replace `O(N)` filtering inside render loops with an `O(1)` map lookup. Compute a Hash Map (`Map<string, Event[]>`) in an `O(N)` pass using `useMemo()`. Ensure date strings match keys correctly.
