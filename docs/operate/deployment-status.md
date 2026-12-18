---
title: "Deployment: status in this release"
description: Images, the chart, compose and metrics.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/status/gates.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
skills:
  - vpay-ops
---

# Status in this release {#status-in-this-release}

Part of [Deployment](/operate/deployment). More: [the rest](/operate/deployment-status-more).

- **Images built, published, signed by `release.yml`** <Status s="partial" />: runs green on `master` and tags; no pull, no `cosign verify` ever.
- **Helm chart** <Status s="unproven" />: `just helm-check`: lint, renders, its named guards (two new in <Release />: the envelope-keys Secret and the `/svc/v1` ingress peers), kubeconform. Never applied to a cluster.
- **Chart published to OCI registry** <Status s="partial" />: published and signed on a tag; signature never verified.
- **Compose (local and CI)** <Status s="built" />: boots in CI's `e2e` job and `just demo`.
- **Metrics and alerts** <Status s="unproven" />: series emitted and asserted in tests; the six rules tested by `promtool` against synthetic series in CI; never scraped, never evaluated against vpay's own series.
