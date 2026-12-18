---
title: "Deployment: the worker and the Node images"
description: The worker is the server image with one argument; numeric USER.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# The worker, and the Node images

Part of [What ships](/operate/deployment-images).

**The worker is the server image with one argument.** `vpay-server` serves HTTP; `vpay-server worker` runs the job loop. In compose that is `command: ["worker"]`; in the chart it is `args: ["worker"]`, never `command:`, which in Kubernetes replaces the entrypoint (measured: that spelling exits 127). A separate `vpay-worker` image existed until it was retired; its GHCR package is frozen and nothing publishes to it.

**The two Node images run as the numeric `USER 1000:1000`.** Each Deployment sets `runAsNonRoot` with no UID of its own, and the kubelet cannot verify a _named_ user against it: on 2026-10-18, on a real cluster with chart 0.6.0 and `dashboard.enabled: true`, it refused the image that said `USER node`. Both stages now say `USER 1000:1000`. No dashboard or checkout pod has yet been seen starting under `runAsNonRoot: true`; `docker run`, which makes no such check, is all the evidence so far.
