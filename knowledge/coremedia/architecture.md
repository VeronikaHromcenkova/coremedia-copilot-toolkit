# CoreMedia Architecture Notes

## React + Headless pattern
- Frontend fetches content via GraphQL from Headless Server.
- Rendering commonly uses content type and variant dispatching.
- Strongly typed queries/fragments reduce regression risk.

## Blueprint + CAE + FreeMarker pattern
- Studio content is resolved via content server and mapped to content beans.
- CAE renders FreeMarker templates server-side.
- Frontend JS enhances rendered HTML modules.

## Mixed projects
Some Blueprint repositories still include headless-server modules.
Treat active frontend delivery path as a repository-specific fact to verify per project.
