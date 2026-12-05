# 06 — API Specification

No public API. The contract is the route surface:

| Route         | Content           |
| ------------- | ----------------- |
| `/`           | Resume            |
| `/projects`   | Projects catalog  |
| `/robots.txt` | Robots directives |

Canonical URLs are root-relative (no `basePath`); `metadataBase` is
`https://hieudoanm.github.io/`.
