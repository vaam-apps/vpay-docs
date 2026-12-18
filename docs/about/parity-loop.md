---
title: The release loop
description: From a vpay tag to a draft pull request that a person signs off.
sources:
  - release-please-config.json
skills:
  - vpay-docs-status
---

# The release loop

Part of [How these docs stay current](/about/parity).

![The release loop](/images/about-parity-pipeline.svg){.diagram}

1. vpay tags vX.Y.Z (release-please). Its `notify-docs` workflow sends a dispatch.
2. The `release-parity` workflow runs on that dispatch, or every 3 hours if the dispatch is lost.
3. If the lock already names vX.Y.Z, there is nothing to do.
4. Otherwise the `vaam-apps` app opens a draft PR: lock to vX.Y.Z, `verifiedAt` cleared.
5. The PR's `verify` check fails and lists every stale page.
6. A person re-reads each page, fixes what changed and writes the dates back.
7. `verify` goes green, the PR is marked ready and merged, and the site deploys to GitHub Pages.

**vpay's release is never blocked by this.** Its images, chart and SDKs publish on their own schedule. What the loop blocks is this site _claiming_ a release it has not been re-read against. Until someone bumps the lock, the site says "verified against" the older tag, which is still true.

More: [who opens the PR](/about/parity-bot).
