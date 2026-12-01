# Contributing

## Goals
- Keep toolkit reusable across CoreMedia architectures.
- Prefer configuration changes over duplicating agent logic.
- Keep instructions practical and evidence-driven.

## Contribution Workflow

1. Propose change scope (issue or markdown note).
2. Update relevant files in:
   - .github/agents
   - .github/instructions
   - .github/prompts
   - config
   - knowledge
   - templates
   - scripts
3. Add or update profiles if behavior affects architecture detection.
4. Run validation checks listed below.
5. Document assumptions and unresolved items.

## Validation Checklist

- Validate JSON schema syntax.
- Validate installer runs on at least one sample repo in init mode.
- Confirm installer does not overwrite existing copilot-instructions.md.
- Confirm generated project-config.local.yml is created.
- Confirm prompt/instruction paths referenced in docs exist.

## Style

- Keep markdown concise and operational.
- Mark unknown values explicitly as unresolved.
- Never claim command success unless it was executed.

## Security

- Do not commit secrets.
- Do not include licensed manual content unless explicitly approved.
- Keep external docs as links by default.
