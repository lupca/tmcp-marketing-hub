## 2024-05-02 - Replaced client-side loop filtering with targeted PocketBase backend filtering
**Learning:** Performing multiple `getFullList({})` queries followed by client-side filtering (e.g. `items.filter(i => i.field === assetId)`) is an anti-pattern. PocketBase's `filter` mechanism is extremely effective for fetching isolated, relation-based data without incurring large network payload and client memory usage penalties.
**Action:** Always utilize PocketBase's `filter` parameters inside the query object (e.g., `{ filter: 'field = "value"' }`) rather than full un-filtered collection retrieval and filtering on the client, particularly for relation counts or cleanup verifications.

## 2024-05-02 - Parallelized independent PocketBase update queries
**Learning:** The cleanup loops in `mediaAssetService.ts` (`cleanupMediaAssetReferences`) sequentially processed PocketBase `.update` calls for multiple collections using a `for...of` loop with `await`. This sequentially blocked execution and suffered from N+1 query latency.
**Action:** Replace sequential `await` calls in data updates with array pushing into a `Promise[]`, followed by `await Promise.all(updatePromises)` to batch resolve independent async DB/API operations and maximize throughput.
