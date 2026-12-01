---
applyTo: "**"
---

# Testing And Validation Rules

- Detect existing toolchain first; do not replace by default.
- Run relevant checks based on touched areas:
  - formatting
  - lint
  - type check
  - unit tests
  - integration tests
  - frontend build
  - Java build/tests
  - Storybook build/tests
  - browser tests (Playwright/Cypress) when available

- If checks cannot run, state why.
- Never report success for commands that were not executed.

## Recommendations
If important quality practices are missing, provide a separate recommendation section instead of silently changing the stack.
