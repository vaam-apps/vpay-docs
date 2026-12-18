---
title: "Deployment: what the release pipeline has done"
description: What ran, what never has, and the docs notification.
status: partial
sources:
  - docs/flows/deployment.md
  - .github/workflows/notify-docs.yml
skills:
  - vpay-ops
---

# What the pipeline has done

Part of [The release pipeline](/operate/deployment-release). The workflow has run on `master` and on tags, pushed and signed images, and published and signed a chart. What has **not** happened: nobody has run `cosign verify` against anything this repository produced, nobody has pulled an image, and GHCR package visibility is unmeasured. The [release runbook](/operate/runbooks-release#release) is the procedure.

A `v*` tag also triggers [`notify-docs.yml`](vpay:.github/workflows/notify-docs.yml), a separate workflow that tells this documentation site a release landed (a `repository_dispatch` of type `vpay-release` to vaam-apps/vpay-docs). It has no `needs:` and no shared concurrency with `release.yml`, so it cannot hold up or fail a release, and a release that leaves these docs stale still ships. The release runbook at <Release /> records it as run on every `v*` tag from v0.5.0 to v0.10.2, each run followed by a `release-parity` dispatch here; this site's own runs show the same for v0.10.3, v0.10.4 and v0.11.0 ([How these docs stay current](/about/parity)).

Installing from the registry takes the shape the chart README gives:

```bash
helm upgrade --install vpay oci://ghcr.io/vaam-apps/charts/vpay --version "$VERSION" -f your-values.yaml
```
