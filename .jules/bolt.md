## 2024-05-18 - Safe Grouping Pattern
**Learning:** When grouping arrays by dynamic keys (like funnel stages) into a dictionary, doing a raw `if (groups[item.stage])` can crash the app if the database returns a string matching a JS object prototype method (like `"constructor"`).
**Action:** Always validate dynamic keys against an allowed list (e.g., `FUNNEL_STAGES.includes(item.stage)`) or use `Object.hasOwn()` when assigning to standard objects to prevent unexpected runtime prototype lookups.
