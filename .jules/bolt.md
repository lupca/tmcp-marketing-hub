## 2024-05-24 - [WorksheetsPage Rendering Optimization]
**Learning:** In React, placing expensive list filtering directly inside the component body, combined with keeping modal form state in the same component, causes the entire list filtering operation to execute on every keystroke within the modal. This creates noticeable typing latency for users.
**Action:** Always wrap list filtering logic in `useMemo`, and hoist expensive invariant operations (like `search.toLowerCase()`) outside the inner loop.
