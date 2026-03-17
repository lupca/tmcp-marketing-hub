## 2024-03-17 - Context Optimization and Stale Closures
**Learning:** Context Providers must wrap their `value` object in `useMemo` and exposed functions in `useCallback` to prevent unnecessary re-renders in consumers. Also, calling state-dependent functions immediately after state updates leads to stale closure bugs.
**Action:** Fix stale closures by updating dependent states directly with newly generated data within the same function execution.
