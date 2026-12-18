---
title: "Runbooks: release"
description: Cutting a tag, verifying a signature, pinning a digest.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/release.md
  - .github/workflows/notify-docs.yml
skills:
  - vpay-ops
---

# Release {#release}

Part of [Runbooks](/operate/runbooks). Evidence: [release evidence](/operate/runbooks-release-evidence).

**When:** cutting a `v*` tag, verifying an image or chart signature, pinning a digest in Helm values.

- A tag builds three images natively on two architectures, signs each manifest list with keyless cosign, publishes the Helm chart to `oci://ghcr.io/vaam-apps/charts/vpay`, and publishes the npm packages.
- Before tagging: `master` green, and `Chart.yaml`'s `version:`, `appVersion` and the tag in agreement, or `publish-chart` refuses.
- Pin by digest; there is no `latest`. A failed run is re-run, never re-tagged.
- The same tag push runs `notify-docs.yml`, a separate workflow that tells vaam-apps/vpay-docs a release landed; it cannot block or fail the release, and `gh workflow run notify-docs.yml -R vaam-apps/vpay -f tag=vX.Y.Z` re-sends the announcement by hand. vpay-docs also polls every 3 hours, so a missed dispatch costs only latency.
