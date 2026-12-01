---
description: Validate a feature with explicit evidence
---

Validate this feature and produce evidence.

Run and report applicable checks:
- format/lint/type-check
- unit/integration tests
- frontend build
- Java build/tests
- Storybook checks
- browser checks (if available)

Output:
1. Commands executed
2. Pass/fail results
3. Not-run checks with reasons
4. Known risks and manual checks

Rules:
- Never imply unexecuted checks passed.
