---
title: "Deployment: what can go wrong"
description: A profile typo, a ConfigMap mount, connection budgets, key rollback and callbacks.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-ops
---

# What can go wrong {#what-can-go-wrong}

Part of [Deployment](/operate/deployment).

- **A profile typo boots on sandbox configuration and reports healthy.** The overlay is merged only if the file exists; a wrong `VPAY_PROFILE` gives WireMock rail hosts and placeholder merchant keys with no error. Check the rendered mount path against `VPAY_PROFILE` in `helm template` output.
- **Mounting a ConfigMap _at_ `/config` deletes the baked base file.** The overlay must be a single-file `subPath` mount; the chart does this, and adds a checksum annotation so an edit rolls the pods (a `subPath` mount never updates in place).
- **An autoscaler can exhaust Postgres connections before CPU.** Each process holds a pool of 10 connections; the `connection-budget` guard compares `(maxReplicas + management + worker) × 10` against the database's budget.
- **Rolling the signing-key Secret back to a retired key crash-loops the server with exit 78.** Roll forward instead.
- **An un-upgraded cluster keeps pulling the frozen `vpay-worker` image** against a newer server and schema. Deleting that package is an open maintainer action.
- **Every rail callback 404s if `/provider` is not routed.** The chart now routes it by default and a guard refuses to turn it off silently.
