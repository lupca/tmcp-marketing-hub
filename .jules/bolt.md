## 2024-04-15 - React Render Loop Grid/Calendar Optimizations
**Learning:** Rendering calendar/grid UI components where every cell calls `.filter()` on the entire dataset inside a loop creates an O(N * C) bottleneck (where C is the number of cells, e.g., 42).
**Action:** Replace `array.filter` inside render loops with a single `useMemo` pass that creates an O(1) hash map (like a `Map<string, Item[]>`) based on the target key (e.g., date), reducing algorithmic complexity to O(N + C).
