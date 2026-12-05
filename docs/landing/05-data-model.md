# 05 — Data Model

Content is compile-time TypeScript data modules — no database, no API.

- **`routes/resume/*`** — `ResumeProfile`, `ResumeExperience`,
  `ResumeSkillGroup`, `ResumeProject`, `ResumeEducation` interfaces + data
  (`profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`, `education.ts`,
  `data.ts` barrel).
- **`routes/projects/data.ts`** — `Project` entries: `slug`, `title`, `emoji`,
  `description`, `url`, `repo`, `section` (Data Science / Applications /
  Showcase / Companion Apps).
- **Assets** — `public/projects/<slug>.png` screenshots (1280×640).
