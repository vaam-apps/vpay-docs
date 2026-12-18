---
title: "Deployment: go deeper"
description: vpay's own documents on deployment.
status: partial
sources:
  - docs/flows/deployment.md
  - deploy/helm/vpay/README.md
  - deploy/helm/vpay/values.yaml
  - docs/runbooks/migrations.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-ops
---

# Go deeper {#go-deeper}

Part of [Deployment](/operate/deployment).

- [docs/flows/deployment.md](vpay:docs/flows/deployment.md): images, boot, guards, observability
- [deploy/helm/vpay/README.md](vpay:deploy/helm/vpay/README.md): every rendered object and value
- [docs/runbooks/release.md](vpay:docs/runbooks/release.md): tagging, verifying, pinning
- [docs/runbooks/migrations.md](vpay:docs/runbooks/migrations.md): the immutability rule
- [ADR-0004](vpay:docs/adr/0004-musl-mimalloc.md), [ADR-0014](vpay:docs/adr/0014-builder-host-musl-triple.md), [ADR-0022](vpay:docs/adr/0022-surface-isolation-and-independent-scaling.md), [ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md)
- [Runbooks](/operate/runbooks): every operational procedure
- Skills: [vpay-ops](skill:vpay-ops), [vpay-tooling](skill:vpay-tooling)
