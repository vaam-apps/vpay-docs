---
title: How these docs stay current
description: What pins this site to a vpay release, and what the parity check refuses.
sources:
  - CHANGELOG.md
  - release-please-config.json
  - docs/README.md
skills:
  - vpay-docs-status
  - vpay-tooling
---

# How these docs stay current

Every page here describes **one vpay release**: the one named in the top bar and in [`vpay.lock.json`](https://github.com/vaam-apps/vpay-docs/blob/main/vpay.lock.json). Every link into vpay points at that tag, not `master`. When vpay releases again, a check compares the new release with the lock and lists every page it made stale.

- [The release loop](/about/parity-loop)
- [What the check refuses](/about/parity-refuses)
- [A real run](/about/parity-dry-run)
- [When a bump is merged unsigned](/about/parity-unsigned)
- [How a page declares what it covers](/about/parity-declare)
- [What the check cannot see](/about/parity-blind)
- [Run it yourself](/about/parity-run)

See [vpay's CHANGELOG](vpay:CHANGELOG.md), the source of [release notes](/releases/), [vpay's release configuration](vpay:release-please-config.json), and [vpay-docs-status](skill:vpay-docs-status), the skill an agent loads to finish a vpay change.
