## 2024-05-19 - [Package-lock modification during optimization]
**Learning:** During optimization processes, running `npm install` to resolve missing dependencies for tests can unintentionally modify `package-lock.json` with unrelated changes (like stripping `peer: true`), making the PR noisy and less focused.
**Action:** Revert changes to `package-lock.json` after running `npm install` if they are unrelated to the current performance PR, and ensure only intended source code files are staged for commit.
