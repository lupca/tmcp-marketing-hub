## 2024-05-24 - [O(N) Hash Map Lookup Optimization in Calendar Iterations]
**Learning:** Found an anti-pattern in `src/pages/CalendarPage.tsx` where an O(N) `events.filter(...)` array lookup operation was placed inside the render loop for 42 calendar cells, leading to unnecessary overhead on every state update.
**Action:** Replaced O(N) sequential filtering with an O(1) hash map lookup populated once using `useMemo` based on `events` dependency, reducing the time complexity of event rendering from O(42*N) to O(N).
