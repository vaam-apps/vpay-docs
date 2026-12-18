---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 5.1 Tools and workflows

Part of [Building block view](05-building-block-view.md).

- **Parity gate** (`tools/verify-parity.mjs`): fails a page that lags vpay, in both directions. It checks vpay to docs, docs to vpay, docs and skills, and with `--release` the stale pages.
- **Release notes** (`tools/sync-release-notes.mjs`): writes `docs/releases/index.md` from vpay's changelog. The file is never committed.
- **Lock bump** (`tools/bump-lock.mjs`): points the lock at a new tag, unsigned. What `release-parity.yml` runs before it opens a draft pull request.
- **Page length** (`tools/check-page-length.mjs`): fails on a Markdown page over 2,400 words.
- **Agent guide** (`tools/context-budget.mjs`): keeps `AGENTS.md` within 400 words.
- **Workflows** (`.github/workflows/`): `verify.yml` on every pull request and push, `release-parity.yml` on a schedule and on vpay's dispatch.
