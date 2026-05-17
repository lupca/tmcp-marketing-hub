## 2024-05-18 - Unmemoized Filtering
**Learning:** React re-evaluates variables defined inside a component on every render, which includes calculating array filters dynamically with properties like `.toLowerCase()`. This logic can trigger latency, particularly on user input actions inside modals embedded in pages listing content.
**Action:** Always wrap list filtering calculations inside `useMemo` on view pages that manage state, ensuring recalculations only occur when dependencies (`search`, `items`) change.
