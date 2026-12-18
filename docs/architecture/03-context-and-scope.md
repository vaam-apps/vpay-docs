---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 3. Context and scope

The site reads two other repositories at fixed points, builds static pages and publishes them. Nothing on it is served by vpay itself.

- **Reader** (person): evaluates, integrates or operates vpay; reads the pages over HTTPS from GitHub Pages.
- **vpay-docs** (VitePress): pages verified against one vpay release. It deploys the build from `main` to **GitHub Pages**, which serves vpay-oss.vaam.store.
- **vpay** (GitHub repository): the gateway, its docs and its changelog. The site reads files and `CHANGELOG.md` at the locked tag, by git. vpay sends the `vpay-release` dispatch on each tag.
- **vpay-skills** (GitHub repository): skills for coding agents. The site reads skills at the locked commit, by git.

More: [what crosses each boundary](03-neighbours.md).
