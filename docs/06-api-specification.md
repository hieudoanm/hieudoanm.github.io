# 06 — API Specification

No public API. The contracts are workspace + release surfaces:

## Workspace commands (turbo)

`pnpm dev | build | test | lint | typecheck | format` — fan out across
`packages/**`; `test` runs serially.

## Release naming

`app-<platform>-<category>-<name>-latest` tags/artifacts (e.g.
`app-hybrid-utilities-docs-latest`) — legacy releases only; the README
"Open Releases" table links to them.

## Agent validation

`python3 .agents/scripts/validate.py` — checks agent metadata, local
links, workflow routes, and the agent tree.
