---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 1.1 Quality goals and stakeholders

Part of [Introduction and goals](01-introduction-and-goals.md).

- **Truthful.** Every claim on a page is supported by vpay at the tag in `vpay.lock.json`. Checked by `tools/verify-parity.mjs` and a person's re-read.
- **Current.** A new vpay release opens one draft pull request listing every stale page. `.github/workflows/release-parity.yml`.
- **Linked.** A link to a page here, to vpay or to a skill resolves. `vitepress build` and `tools/verify-parity.mjs`.
- **Short.** No page is over 2,400 words, about a 10-minute read. `tools/check-page-length.mjs`.

## Stakeholders

- **Readers**: people evaluating, integrating or operating vpay.
- **Contributors**: the people who re-read the pages for each vpay release ([CONTRIBUTING.md](../../CONTRIBUTING.md)).
- **vpay's maintainers**: their release tags and `docs/` are the source these pages summarise.
