
## 2024-03-18 - [Optimize filtering and grouping in ContentBriefsPage]
**Learning:** Hardcoding keys in a fallback dict or explicitly enforcing a fallback inside grouping logic can slightly change edge case behavior (e.g. creating unexpected bucket keys if the underlying schema allows unmatched keys).
**Action:** Always derive the grouping structure dynamically directly from the existing constants (like `FUNNEL_STAGES.reduce()`) rather than re-declaring hardcoded structures, to ensure the optimization is 100% functionally transparent to edge cases.
