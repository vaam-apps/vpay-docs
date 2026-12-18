---
title: "Deployment: what ships"
description: Three images, and why the backend image has no shell.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/adr/0004-musl-mimalloc.md
  - docs/adr/0014-builder-host-musl-triple.md
skills:
  - vpay-ops
---

# What ships {#what-ships}

Part of [Deployment](/operate/deployment). Three images, published to `ghcr.io/vaam-apps/vpay-{server,dashboard,checkout}`:

- **`vpay-server`**, base `scratch`: one static musl binary with mimalloc, plus `config/` baked at `/config`. Runs **both** backend workloads.
- **`vpay-dashboard`**, base `node:24-alpine`: the staff dashboard's Next.js standalone server.
- **`vpay-checkout`**, base `node:24-alpine`: vpay's own hosted/embedded payment page.

The backend image has no shell, no package manager and no writable path ([ADR-0004](vpay:docs/adr/0004-musl-mimalloc.md)). Everything is observed from outside the container: there is no `HEALTHCHECK` and no `kubectl exec`. It runs as the raw UID `65532` because `scratch` has no `/etc/passwd`. The binary is built for the builder's _own_ musl target triple, so amd64 and arm64 are both native builds rather than cross-compiles ([ADR-0014](vpay:docs/adr/0014-builder-host-musl-triple.md)).
