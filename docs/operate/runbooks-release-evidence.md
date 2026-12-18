---
title: "Runbooks: release evidence"
description: What has run, and what has never been verified.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/release.md
skills:
  - vpay-ops
---

# Release evidence

Part of [Release](/operate/runbooks-release). _Evidence:_ the workflow has run on `master` and on tags. `cosign verify` has never been run by anyone against anything this repository produced. The runbook at <Release /> records `notify-docs.yml` as run on every `v*` tag from v0.5.0 to v0.10.2, each followed by a `release-parity` dispatch here; this site's own runs show the same for v0.10.3, v0.10.4 and v0.11.0 ([How these docs stay current](/about/parity)).

[docs/runbooks/release.md](vpay:docs/runbooks/release.md) · background: [Deployment](/operate/deployment-release#the-release-pipeline)
