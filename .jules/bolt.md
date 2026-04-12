
## 2024-05-19 - Safe Date Extraction for PocketBase
**Learning:** PocketBase datetime string formats (e.g., `event_date`) typically include a space separating date and time (YYYY-MM-DD HH:mm:ss), but may use an ISO 'T' separator depending on upstream integrations.
**Action:** When extracting just the date portion (YYYY-MM-DD) for hash keys or comparisons, use `.substring(0, 10)` instead of `.split(' ')[0]` to guarantee stable extraction regardless of the time separator.
