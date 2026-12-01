---
applyTo: "**"
---

# CoreMedia Baseline

## Principles
- Preserve existing project architecture.
- Distinguish verified facts from assumptions.
- Prefer configuration over introducing new structural patterns.
- Do not invent content models, GraphQL fields, or CoreMedia behavior.
- Require developer review for important backend changes.

## Architecture discovery checklist
Before proposing implementation details, identify:
- delivery model (Headless GraphQL, CAE/Blueprint, or mixed)
- frontend entry points
- backend entry points
- how content reaches the UI
- test/build/lint commands actually present in the repo

## Reporting requirements
Always include:
- what was verified from code
- what remains unknown
- what assumptions were made
- which validations were executed vs not executed

## Documentation handling
- Do not copy licensed CoreMedia manuals into the repository unless explicitly allowed.
- Keep links to approved docs in `knowledge/coremedia/documentation-links.md`.
- Keep short local summaries in `knowledge/coremedia/`.
