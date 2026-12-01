# CoreMedia Copilot Toolkit

Reusable, repository-based AI toolkit for CoreMedia projects in local VS Code + GitHub Copilot.

This toolkit is designed to be:
- version-controlled
- cloneable into other projects
- architecture-aware via config
- safe for frontend developers working across frontend and backend boundaries

No hosted backend, no custom authentication service, and no mandatory external infrastructure are required.

## Supported Architectures

- React + CoreMedia Headless Server + GraphQL
- CoreMedia Blueprint + CAE + FreeMarker + Java
- Mixed repositories (for example Blueprint repo with optional headless modules)

## What This Toolkit Includes

- Agent definition:
  - .github/agents/coremedia-developer.agent.md
- Instruction packs:
  - .github/instructions/*.instructions.md
- Reusable prompts:
  - .github/prompts/*.prompt.md
- Config schema + examples:
  - config/project-config.schema.json
  - config/examples/*.yml
- CoreMedia knowledge hub:
  - knowledge/coremedia/
- Spec and reporting templates:
  - templates/*.md
- Installer:
  - scripts/init.mjs
  - scripts/init.sh
- Initial profiles from inspected repositories:
  - profiles/initial/*.yml

## Installation

## Option 1: Local script (recommended for v1)

From this toolkit repository:

```bash
node scripts/init.mjs init --target /path/to/target-repo
```

Useful flags:

```bash
--profile auto|react-headless|freemarker-blueprint
--mode init|update
--with-bridges true|false
--export-prompts true|false
```

Behavior:
- Installs centralized content into target repo:
  - .ai/coremedia-copilot-toolkit/
- Creates bridge instructions without overwriting existing ones.
- Generates:
  - .ai/coremedia-copilot-toolkit/project-config.local.yml

## Option 2: npm-style command (after publishing)

```bash
npx coremedia-copilot-toolkit init --target /path/to/target-repo
```

## Option 3: Manual copy

Copy this whole folder into your target repo and place it under:

```text
.ai/coremedia-copilot-toolkit
```

Then add or update a bridge instruction file in .github to point to:
- .ai/coremedia-copilot-toolkit/.github/instructions/
- .ai/coremedia-copilot-toolkit/project-config.local.yml

## Centralized Layout In Target Repo

The installer intentionally centralizes toolkit assets in one location:

```text
.ai/coremedia-copilot-toolkit/
```

This keeps AI assets discoverable and easy to maintain.

## Configuration Model

Main config file:

```text
.ai/coremedia-copilot-toolkit/project-config.local.yml
```

Use this to define:
- project type and architecture
- command set for startup/build/lint/test
- Storybook and test framework usage
- content flow and backend touchpoints
- allowed modification scope
- integration availability (Figma/Jira/browser/spec)

Schema:
- config/project-config.schema.json

## Initial Project Profiles Included

Generated from repository inspection:
- profiles/initial/nobilia-next.profile.yml
- profiles/initial/storybook-nobilia.profile.yml
- profiles/initial/prh-service-blueprint-tf.profile.yml
- profiles/initial/prh-service-blueprint-tf.frontend.profile.yml

Unresolved values are explicitly marked.

## Agent Workflow

The coremedia-developer agent follows this sequence:
1. Read project config.
2. Inspect repository files.
3. Identify architecture.
4. Apply relevant instruction packs.
5. Explain current behavior before changing it.
6. Plan non-trivial work.
7. Implement minimal coherent changes.
8. Update/generate tests.
9. Run validation commands.
10. Report evidence and risks.

## Validation Rules

The toolkit enforces evidence-based reporting:
- Do not claim success for tests/builds/browser checks that were not run.
- Explicitly list not-run checks and reasons.

## Backend Safeguards For Frontend Developers

- Backend changes should be proposed before applying.
- Keep backend edits small and scoped.
- Flag backend changes requiring Java/CoreMedia reviewer approval.
- Avoid broad backend refactoring without explicit approval.

## Figma Workflow

- Ask per project whether work is based on Dev Mode or Design Mode.
- Reuse existing design system/component library first.
- Map Figma elements to existing components.
- Run tests and optional browser validation.
- Report visual gaps requiring manual review.

## Browser Validation

If browser tooling/MCP is available:
- navigate key paths
- check console errors
- validate interactions/responsive states
- capture evidence of failures

If not available, report browser validation as not performed.

## Jira Workflow

Jira is optional and not required for toolkit operation.

When Jira integration is unavailable:
- paste ticket content directly into chat
- use prompt .ai/coremedia-copilot-toolkit/.github/prompts/implement-ticket.prompt.md

When Jira integration becomes available:
- configure approved connector/MCP in your environment
- keep fallback path as pasted ticket content

## Specification-Driven Development

Supported modes:
- OpenSpec (if already used in project)
- existing project format
- lightweight markdown templates in templates/

Default recommended loop:
1. understand request
2. inspect repository
3. create/update spec
4. define acceptance criteria
5. identify affected areas
6. plan
7. implement in small steps
8. validate
9. update spec with final behavior

## CoreMedia Knowledge Management

See:
- knowledge/coremedia/README.md
- knowledge/coremedia/documentation-links.md
- knowledge/coremedia/add-documentation-process.md

The toolkit stores links and summaries, not copied licensed manuals.

## Questions To Ask Backend Team (for unknown validation/run details)

Use these when frontend developers need backend guidance:

1. What is the minimal authoritative Maven command set for local validation after backend changes?
2. Which modules must pass for a typical frontend-impacting backend change?
3. Which profiles are required in local/dev pipelines (for example skipContent, with-content)?
4. What is the recommended local startup path for CAE/content-server/headless-server dependencies?
5. Which services are mandatory for local preview vs optional?
6. What environment variables/secrets are needed for local startup?
7. Which backend tests are considered blocking for merge?
8. When should frontend developers avoid touching backend code and request backend pairing?
9. Is headless-server actively used by frontend features in this project, or mainly CAE delivery?
10. What is the rollback plan for backend changes affecting content delivery?

## Limitations

- Does not auto-provision external systems (Studio, DB, remote services).
- Does not replace team architecture decisions.
- Requires project-specific profile completion for best results.

## Extending To Another CoreMedia Project Type

1. Copy the closest example config from config/examples/.
2. Add a new instruction file for project-specific constraints.
3. Add corresponding prompt(s) if workflow differs.
4. Add a profile under profiles/initial/.
5. Update this README with architecture and command conventions.
