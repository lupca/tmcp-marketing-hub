## 2026-04-11 - O(N*M) Filtering bottleneck in ContentBriefsPage
**Learning:** The previous code iteratively passed the entire dataset through an O(N) `.filter` and immediately followed it with an O(N*M) `.reduce` where M is the number of funnel stages. Furthermore, the filter result was not memoized, causing extreme GC thrashing and UI jank on every keystroke during searches.
**Action:** Replaced sequential operations with a single-pass O(N) loop wrapped in `useMemo`.
