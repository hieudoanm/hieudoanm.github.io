# hieudoanm.github.io — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Agent-facing conventions live in
> [`AGENTS.md`](../AGENTS.md) and the `.agents/`/`.skills/` trees — where they
> disagree with the numbered documents on implementation detail, the numbered
> documents govern.

## Normative documents

| #   | Document                                                 | Governs                                              |
| --- | -------------------------------------------------------- | ---------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                             |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements               |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                               |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                  |
| 04  | [`04-architecture.md`](04-architecture.md)               | Workspace layout, app/module boundaries, build graph |
| 05  | [`05-data-model.md`](05-data-model.md)                   | App/module/data-packages model                       |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Workspace commands, release naming contract          |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | App UI conventions, agent-facing docs                |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy           |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria           |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                 |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, GitHub Pages, releases                           |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback           |

---

## 1. Product vision

The `hieudoanm` GitHub organization hub: a pnpm + Turborepo monorepo that
hosts the personal site (`packages/landing` — the resume at `/`),
shared modules, and runnable example configs. It also hosts the agent
persona/workflow/skill system (`.agents/`, `.skills/`) used across the
org's repos.

## 2. Target users

| Persona   | Primary need                       | Desired outcome                |
| --------- | ---------------------------------- | ------------------------------ |
| Visitor   | View the resume/portfolio          | `hieudoanm.github.io/` landing |
| Developer | Reuse modules / follow conventions | `packages/modules`, `.skills/` |
| Agent     | Work consistently across the org   | Personas, workflows, skills    |

## 3. Scope and priorities

- **P0** — Workspace builds (`pnpm build|test|lint|typecheck`), the
  landing site deploys to GitHub Pages.
- **P1** — More modules/data packs, expanded skill coverage.

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — View the site

1. Visit `hieudoanm.github.io/` → read the resume and portfolio.

### Journey B — Develop in the workspace

1. `pnpm install` → `pnpm dev|build|test` across `packages/**`.

## 6. Application surface

| Surface               | Purpose                                        |
| --------------------- | ---------------------------------------------- |
| `packages/landing`    | Personal site (resume) → Pages at `/`          |
| `packages/modules`    | Shared libraries (`css`, `frontend`, `lodash`) |
| `packages/cli`        | CLI tooling (`jack`)                           |
| `packages/data`       | Data packs (`github`, `world.bank`, ML, …)     |
| `examples/`           | Runnable Docker/CI/nginx configs               |
| `.agents/` `.skills/` | Agent personas, workflows, tech playbooks      |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md) and [`architecture.md`](architecture.md).

## 8. Current implementation status

Workspace live with the landing site + modules packages; the site is
published to GitHub Pages; agent system (`.agents`, `.skills`,
`examples`) in place with a validator
(`python3 .agents/scripts/validate.py`).

## 9. Non-functional requirements

See [`01-requirements.md`](01-requirements.md).

## 10. Design and UX

See [`07-ui-ux-design.md`](07-ui-ux-design.md).

## 11. Testing strategy

See [`09-testing-strategy.md`](09-testing-strategy.md).

## 12. Deployment

See [`11-deployment.md`](11-deployment.md) and [`12-operations.md`](12-operations.md).

## 13. Contributing

See [`AGENTS.md`](../AGENTS.md), [`CONTRIBUTING.md`](../CONTRIBUTING.md).

## 14. License

See [LICENSE](../LICENSE) (GPLv3).
