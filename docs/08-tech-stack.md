# 08 — Tech Stack

| Layer      | Technology                                                       |
| ---------- | ---------------------------------------------------------------- |
| Monorepo   | pnpm workspaces + Turborepo                                      |
| Framework  | Next.js 16 (App Router, static export, React Compiler)           |
| Language   | TypeScript (strict)                                              |
| Web        | Next.js (app variants), React 19, Tailwind CSS 4, DaisyUI 5      |
| UI         | react-icons (Phosphor `pi`), Be Vietnam Pro (`next/font/google`) |
| Modules    | Shared TS/CSS/lodash-style libs                                  |
| Examples   | Docker Compose, Dockerfiles, CI configs                          |
| Agent OS   | `.agents/` personas/workflows, `.skills/` playbooks              |
| Deploy     | GitHub Pages + tagged GitHub releases                            |
| Validation | `.agents/scripts/validate.py`                                    |
| Test       | Jest + Testing Library, Playwright (e2e)                         |
| Lint       | ESLint (`eslint-config-next`) + Prettier                         |

Landing dependencies stay minimal — no state libraries, no UI kits
beyond daisyUI, no analytics or telemetry.
