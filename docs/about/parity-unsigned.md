---
title: When a bump is merged unsigned
description: A bot PR can be merged with its verifiedAt dates still null, and what the re-reads covered.
sources:
  - CHANGELOG.md
skills:
  - vpay-docs-status
---

# When a bump is merged unsigned

Part of [How these docs stay current](/about/parity). The loop has a gap a person has to close: a bot PR can be merged with its `verifiedAt` dates still `null`, and `verify` on `main` then stays red.

The v0.5.0 PR re-read every page it named but was merged with the dates `null`. The PRs for v0.6.0, v0.7.0, v0.8.0 and v0.9.0 were each merged unsigned with no re-read at all. Each new bump recorded only the release before it under `previous`, so the stale list named only what changed in the last release, while the pages had last been re-read against v0.5.0. The re-read that signed the lock against v0.9.0 therefore covered everything from v0.5.0 to v0.9.0, and added the pages those four releases needed: [Notch Pay](/rails/notchpay) and eight architecture decisions. The v0.9.1 PR was merged unsigned too. It moved `previous` to the signed v0.9.0, so its re-read covered only v0.9.1.

More: [v0.10 onward](/about/parity-unsigned-later).
