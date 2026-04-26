## 2024-05-18 - ContentBriefsPage Filtering Bottleneck
**Learning:** In complex views like `ContentBriefsPage`, nested array filtering inside `.reduce` methods (e.g., separating items by `funnel_stage` *after* they are already filtered by `search`) runs sequentially on every render and state update.
**Action:** Combine multi-pass filtering and grouping logic into a single `useMemo` iteration. Doing so reduces time complexity from O(N*M) to O(N) and prevents unnecessary layout thrashing.
