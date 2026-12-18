---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 3.1 Neighbours

Part of [Context and scope](03-context-and-scope.md). What crosses each boundary, and where:

- **vpay, at the tag in the lock.** The files in each page's `sources:`, the targets of `vpay:` links, and `CHANGELOG.md` for release notes. `tools/verify-parity.mjs`, `tools/sync-release-notes.mjs`.
- **vpay's `notify-docs` workflow.** A `vpay-release` dispatch when a tag lands. `.github/workflows/release-parity.yml`.
- **vpay-skills, at the locked commit.** The skill names `skills:` and `skill:` links refer to, and the rows of the skills page. `tools/verify-parity.mjs`, `docs/skills/`.
- **The `vaam-apps` GitHub App.** A token that opens the parity pull request, so it gets CI. `.github/workflows/release-parity.yml`.
- **GitHub Pages.** The built site, deployed from `main`. `.github/workflows/verify.yml`.
- **`@vaam-apps/vitepress-md3`.** The Material 3 theme every page is drawn with. `.vitepress/config.ts`.
