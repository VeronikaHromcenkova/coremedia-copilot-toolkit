---
applyTo: "**/*.{js,jsx,ts,tsx,css,scss,mdx,ftl}"
---

# Frontend Rules

- Follow existing component/module structure.
- Reuse existing design system/component library before creating new UI primitives.
- Match existing data-access patterns and state management.
- Preserve accessibility and responsive behavior.
- Avoid adding dependencies unless clearly justified.

## Storybook
When a project uses Storybook:
- create or update stories for new states and variants
- keep stories near existing story conventions
- run available storybook checks/build when relevant

## Explain fit
For non-trivial frontend changes, explain why the implementation fits project conventions.
