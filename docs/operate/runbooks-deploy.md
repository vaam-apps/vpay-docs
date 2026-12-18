---
title: "Runbooks: deploy and rollback"
description: A helm upgrade, a rollback, or a pod exiting during a rollout.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/deploy-and-rollback.md
skills:
  - vpay-ops
---

# Deploy and rollback {#deploy-and-rollback}

Part of [Runbooks](/operate/runbooks). More: [upgrading from v0.15.0](/operate/runbooks-deploy-upgrade).

**When:** a `helm upgrade`, a rollback, or a pod exiting during a rollout.

- `helm upgrade --install … --atomic --timeout 10m`; the chart's `grace-period` guard keeps the kubelet from killing a draining process.
- Three things a rollback does not undo: a migration (there are no down-migrations), a signing-key rotation, and anything a rail already did.
- Exit 78 is configuration and restarting never fixes it; 69 is the database; 1 is a drain cut short.

_Evidence:_ none against a cluster; written from the chart and the binaries' shutdown code and tests. The credential export and restore is run against a real database by `a_credential_export_taken_before_0056_is_restored_after_0058`. [docs/runbooks/deploy-and-rollback.md](vpay:docs/runbooks/deploy-and-rollback.md)
