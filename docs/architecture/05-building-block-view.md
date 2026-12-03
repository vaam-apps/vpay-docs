---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 5. Building block view

```mermaid
flowchart LR
  pages["Pages<br/>[docs/**/*.md]<br/>One topic each, with sources: and status: frontmatter"]
  lock["Lock<br/>[vpay.lock.json]<br/>The vpay tag and vpay-skills commit the pages were verified against"]
  site["Site<br/>[.vitepress/: config, markdown, theme]<br/>Builds the pages, resolves vpay: and skill: links"]
  parity["Parity gate<br/>[tools/verify-parity.mjs]<br/>Fails a page that lags vpay, in both directions"]
  notes["Release notes<br/>[tools/sync-release-notes.mjs]<br/>Writes docs/releases/index.md from vpay's changelog"]
  bump["Lock bump<br/>[tools/bump-lock.mjs]<br/>Points the lock at a new tag, unsigned"]
  site -->|Reads| pages
  site -->|Reads| lock
  parity -->|Reads| pages
  parity -->|Reads| lock
  bump -->|Writes| lock
  notes -->|Writes| pages
```

| Block         | Path                           | What it does                                                                                                         |
| ------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Pages         | `docs/`                        | The site's Markdown, the VitePress `srcDir`. `docs/public/` holds the images                                         |
| Site config   | `.vitepress/config.ts`         | Navigation, sidebar, theme seed colours; fails the build on a link to a page that does not exist                     |
| Link schemes  | `.vitepress/markdown.ts`       | Resolves `vpay:` links to vpay's file at the locked tag and `skill:` links to the skill at the locked commit         |
| Page chrome   | `.vitepress/theme/components/` | `PageStatus` (the status strip), `PageProvenance` (sources and skills), `Status`, `Release`, `SkillTable`, `Mermaid` |
| Parity gate   | `tools/verify-parity.mjs`      | Checks vpay → docs, docs → vpay, docs ↔ skills and, with `--release`, the stale pages                                |
| Release notes | `tools/sync-release-notes.mjs` | Generates `docs/releases/index.md`, which is never committed                                                         |
| Lock bump     | `tools/bump-lock.mjs`          | What `release-parity.yml` runs before it opens a draft pull request                                                  |
| Page length   | `tools/check-page-length.mjs`  | Fails on a Markdown page over 2,400 words                                                                            |
| Agent guide   | `tools/context-budget.mjs`     | Keeps `AGENTS.md` within 400 words                                                                                   |
| Workflows     | `.github/workflows/`           | `verify.yml` on every pull request and push; `release-parity.yml` on a schedule and on vpay's dispatch               |
