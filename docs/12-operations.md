# 12 — Operations

See [`operations.md`](operations.md) for the runbook.

- **Lockfile:** `pnpm-workspace.yaml` owns `allowBuilds`/`overrides` —
  change those, never hand-edit `pnpm-lock.yaml` for them.
- **Agent system health:** run `python3 .agents/scripts/validate.py`
  after touching `.agents/` or `.skills/`.
- **Release naming:** keep `app-<platform>-<category>-<name>` consistent
  across CI, README table, and Pages links.
- **Port clashes:** turbo `test` is serialised deliberately — don't
  parallelise it back.
- **Rollback:** Pages redeploys from `master`; releases are immutable
  tags — publish a new tag rather than mutating old ones.
