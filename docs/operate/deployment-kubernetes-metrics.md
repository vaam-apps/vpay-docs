---
title: "Deployment on Kubernetes: metrics"
description: Fifteen metric names, and the callback verdict counter.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# Fifteen metrics

Part of [Probes, ports and shutdown](/operate/deployment-kubernetes-probes). vpay emits fifteen metric names. The fifteenth, new in v0.12.0, is `vpay_provider_callbacks_total{provider,verdict}`: one count per rail callback that names a charge, with the rail's check's verdict (`verified`, `verified_previous`, `not_checked`, `no_secret`, `invalid`, `unavailable`). A steady `invalid` with no `verified` beside it is the deployment's own signing secret gone stale, and `verified_previous` stops increasing once a rotation can end. No alert reads it yet.
