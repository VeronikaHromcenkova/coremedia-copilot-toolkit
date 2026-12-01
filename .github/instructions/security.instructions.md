---
applyTo: "**"
---

# Security Rules

- Never expose secrets or credentials in generated output.
- Do not hardcode API keys or tokens.
- Preserve existing auth/session flows unless explicitly changing them.
- For middleware/API calls, reuse existing trusted access layers.
- Flag risky changes (auth, permissions, input validation, external calls) for manual review.

## Output safety
- Distinguish verified behavior from assumptions.
- Call out missing validation evidence for security-sensitive changes.
