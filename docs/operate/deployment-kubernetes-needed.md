---
title: "Deployment on Kubernetes: what must exist before a pod can start"
description: The inputs both modes refuse to start without.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# What must exist before a pod can start {#what-must-exist-before-a-pod-can-start}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes). Both modes refuse to start rather than start half-configured:

- **`VPAY_CONFIG`**: baked `ENV` in the image. Missing, exit 78.
- **`DATABASE_URL`**: Secret (`database.existingSecret`). Missing, exit 78, both modes.
- **Every `${VAR}` the config names**: Secret via `envFrom` (`rails.existingSecret`). Missing, exit 78, both modes.
- **The RS256 signing key**: Secret mounted as a **file** (`signingKey.existingSecret`). Missing, exit 78, server only.
- **The two Ed25519 envelope keys**: Secret mounted as **files** (`envelopeKeys.existingSecret`). Missing, exit 78, wherever `/v1` or the management surface is mounted.
- **Postgres**, reachable and migratable: outside the chart. Missing, exit 69.
- **`worker.concurrency` ≤ 5**: chart value. Over, exit 78, worker only, and a chart guard refuses it first.

The signing keys are files, never environment values, and the worker mounts none: it issues no tokens and seals no answers. The chart generates no envelope key and fails the render unless `envelopeKeys.existingSecret` holds two **different** seeds. Rotating the keys is a swap with no flag day ([Signed requests](/api/signed-rotation)). [Configuration](/operate/configuration) explains the `${VAR}` rules.
