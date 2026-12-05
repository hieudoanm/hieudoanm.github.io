# 09 — Testing Strategy

- **Unit (Jest + Testing Library):** component render tests colocated in
  `__tests__/` next to sources.
- **E2E (Playwright):** `e2e/home.spec.ts` — title + screenshot at `/`.
- **Static checks:** `tsc --noEmit`, `eslint`, `prettier`.
- **Acceptance:** `pnpm build` produces a complete static `out/` with only
  intended routes (`/`, `/_not-found`, `/robots.txt`, `/projects`).
