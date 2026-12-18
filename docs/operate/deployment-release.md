---
title: "Deployment: the release pipeline"
description: What release.yml publishes, tags, signing and the chart version rule.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/runbooks/release.md
skills:
  - vpay-ops
---

# The release pipeline {#the-release-pipeline}

Part of [Deployment](/operate/deployment). `.github/workflows/release.yml` is the only thing that publishes.

```mermaid
flowchart TD
  M["merge to master"] --> B["build each image natively, amd64 and arm64"]
  T["push a v* tag"] --> B
  B --> MG["merge job: manifest list, tags, cosign sign keyless"]
  M -.->|"tags edge, sha-40hex"| MG
  T -.->|"tags 1.2.3, 1.2, sha-40hex"| MG
  MG --> PC["publish-chart, tags only"]
  PC --> OCI["oci://ghcr.io/vaam-apps/charts/vpay"]
  T --> NPM["publish-node-sdk, publish-stripe-js-sdk"]
  T -.->|"separate workflow, cannot block"| ND["notify-docs.yml: repository_dispatch to vpay-docs"]
```

There is deliberately no `latest` tag and no `edge` chart: a real deployment pins an image digest and a chart `--version`. Signing is keyless cosign over the GitHub OIDC token, so verification names the workflow, not a key, and only the manifest-list digest is signed, not the per-architecture children. The chart's `version:`, its `appVersion` and the git tag must all agree or `publish-chart` refuses; its republish guard distinguishes "already published and signed" (stop) from "published, not signed" (resume signing).
