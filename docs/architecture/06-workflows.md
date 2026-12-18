---
parity:
  exempt: Describes this documentation site, not vpay.
---

# 6.1 The workflows

Part of [Runtime view](06-runtime-view.md). Two workflows run the check:

- [`verify.yml`](../../.github/workflows/verify.yml) runs on every PR and push. It does the parity check, prettier and a production build against exactly what the lock names. On `main` it deploys to Pages.
- [`release-parity.yml`](../../.github/workflows/release-parity.yml) runs every 3 hours, and on the `vpay-release` dispatch vpay's `notify-docs` workflow sends when a tag lands (merged in [vaam-apps/vpay#246](https://github.com/vaam-apps/vpay/pull/246); it has dispatched on each vpay tag since v0.5.0). When vpay's latest release is newer than the lock, it opens **one draft PR** for that release, using the org's `vaam-apps` App token so the PR gets CI. The PR points the lock at the new tag and **clears both `verifiedAt` dates**, so its `verify` check fails and lists every stale page. **It never blocks vpay's release and never signs the lock off.** A person re-reads the pages on that branch and writes the dates back.
