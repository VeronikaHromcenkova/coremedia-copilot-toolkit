---
applyTo: "**/*.{ftl,java,xml,properties,js,ts}"
---

# FreeMarker + Blueprint Rules

- Treat CAE server-side rendering and FreeMarker templates as first-class architecture.
- Keep business logic out of templates when possible.
- Reuse existing brick/theme/module patterns.
- Verify content bean type and template naming conventions before edits.
- Use existing settings mechanisms (for example bp.setting-style patterns) where project already does so.

## Typical content flow
Studio content -> Content Server -> CAE/content beans -> FreeMarker templates -> HTML -> frontend JS enhancement.

## Safe change strategy for frontend-focused developers
- explain affected template + JS + backend touchpoints
- propose backend-side changes before applying
- keep backend edits minimal and reviewable
