---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 3. Context and scope

The site reads two other repositories at fixed points, builds static pages and
publishes them. Nothing on it is served by vpay itself.

```mermaid
flowchart LR
  reader["Reader<br/>[Person]<br/>Evaluates, integrates or operates vpay"]
  site["vpay-docs<br/>[Software system: VitePress]<br/>Pages verified against one vpay release"]
  vpay["vpay<br/>[Software system: GitHub repository]<br/>The gateway, its docs and its changelog"]
  skills["vpay-skills<br/>[Software system: GitHub repository]<br/>Skills for coding agents"]
  pages["GitHub Pages<br/>[External system]<br/>Serves vpay-oss.vaam.store"]
  reader -->|Reads, HTTPS| pages
  site -->|Deploys the build from main| pages
  site -->|Reads files and CHANGELOG.md at the locked tag, git| vpay
  site -->|Reads skills at the locked commit, git| skills
  vpay -->|Sends the vpay-release dispatch on each tag| site
```

| Neighbour                         | What crosses the boundary                                                                                         | Where                                                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| vpay, at the tag in the lock      | The files named in each page's `sources:`, the targets of `vpay:` links, and `CHANGELOG.md` for the release notes | `tools/verify-parity.mjs`, `tools/sync-release-notes.mjs` |
| vpay's `notify-docs` workflow     | A `vpay-release` dispatch when a tag lands                                                                        | `.github/workflows/release-parity.yml`                    |
| vpay-skills, at the locked commit | The skill names that `skills:` and `skill:` links refer to, and the rows of the skills page                       | `tools/verify-parity.mjs`, `docs/skills/`                 |
| The `vaam-apps` GitHub App        | A token that opens the parity pull request, so that pull request gets CI                                          | `.github/workflows/release-parity.yml`                    |
| GitHub Pages                      | The built site, deployed from `main`                                                                              | `.github/workflows/verify.yml`                            |
| `@vaam-apps/vitepress-md3`        | The Material 3 theme every page is drawn with                                                                     | `.vitepress/config.ts`                                    |
