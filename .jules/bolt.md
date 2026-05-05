## 2024-05-24 - O(N) Array Filter in Render Loop Pattern
**Learning:** Found a common anti-pattern in `CalendarPage.tsx` where an array was being repeatedly filtered `O(N)` for every rendered UI cell (42 cells * N items), causing potential severe lag for larger event datasets.
**Action:** Always extract sequential or looped UI filtering operations (like matching events to calendar dates) into a single `useMemo` hash map generation step `O(N)` beforehand to enable O(1) lookups during rendering.
