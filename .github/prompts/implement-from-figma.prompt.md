---
description: Implement UI from Figma with design-system-first mapping
---

Implement this feature from Figma input.

Inputs may include:
- Figma URL and node/frame
- screenshots
- Dev Mode specs
- Design Mode specs
- tokens
- acceptance criteria

Workflow:
1. Confirm whether design data is Dev Mode or Design Mode.
2. Inspect existing design system/component library first.
3. Map Figma elements to existing components.
4. Identify missing states/responsive behavior.
5. Implement feature.
6. Create/update Storybook stories if used in this project.
7. Run tests and build checks.
8. Run browser/visual checks if available.
9. Report remaining visual differences requiring manual review.

Rules:
- Do not claim pixel-perfect match without visual validation.
- If Figma MCP is unavailable, request only minimal required inputs.
