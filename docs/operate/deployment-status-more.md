---
title: "Deployment: status, the rest"
description: The management tier, SSO values, the mcp surface and backups.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
  - docs/adr/0013-database-backups-and-retention.md
skills:
  - vpay-ops
---

# Status, the rest

Part of [Status in this release](/operate/deployment-status).

- **Management tier and autoscaling (ADR-0022)** <Status s="unproven" />: rendered and guarded; the ADR is Proposed.
- **As a subchart of another chart** <Status s="partial" />: a `file://` parent that sets `global` lints and renders in `just helm-check`.
- **Staff SSO configuration and IdP egress** <Status s="unproven" />: renders byte-identical without the block; never booted in a cluster or against a real IdP.
- **Envelope keys, `/svc/v1` peers, dashboard sign-in values** <Status s="unproven" />: rendered and guarded; never applied to a cluster.
- **The `mcp` surface** <Status s="not-built" />: nothing in the chart or compose sets it.
- **Database backups** <Status s="not-built" />: ADR-0013 proposed; no backup has ever been taken.

The full record is the Status section of [docs/flows/deployment.md](vpay:docs/flows/deployment.md#status) and the chart's own [README](vpay:deploy/helm/vpay/README.md).
