## 2024-04-20 - Replace O(N) array filtering in calendar render loops with O(1) hash map lookups
**Learning:** In UI grids like calendar views that render recurring categorical data (e.g., matching events to 42 calendar cells), using `events.filter` inside the cell render loop creates an O(N*M) bottleneck.
**Action:** Replace the O(N) array filtering inside the render loop with an O(1) hash map lookup generated once via `useMemo`. This significantly improves rendering efficiency.
