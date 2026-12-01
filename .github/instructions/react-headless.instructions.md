---
applyTo: "**/*.{ts,tsx,graphql}"
---

# React + Headless + GraphQL Rules

- Validate available schema/queries/fragments before proposing fields.
- Prefer existing GraphQL fragments and typed documents.
- Keep `__typename` and view-dispatch conventions when applicable.
- Reuse existing view/component mapping patterns.
- If GraphQL schema changes are needed, separate frontend assumptions from backend requirements.

## Typical content flow
URL/path -> link resolution endpoint -> content id -> GraphQL query -> view dispatcher -> React components.

## Validation focus
- type check/build
- unit tests
- route-level behavior checks
- optional browser checks for key interactions
