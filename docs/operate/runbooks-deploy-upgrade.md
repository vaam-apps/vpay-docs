---
title: "Runbooks: deploying the v0.16.0 changes"
description: Staff credentials deleted by the upgrade, and the new Secrets.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/deploy-and-rollback.md
skills:
  - vpay-ops
---

# Deploying the v0.16.0 changes

Part of [Deploy and rollback](/operate/runbooks-deploy).

- **Upgrading from v0.15.0 deletes staff passwords and authenticators** unless you export them first: migration 0056 deletes the `password` and `totp` credentials and 0058 restores the tables empty. The runbook has the export and the restore, and the test that holds them to the statements it ran. Keep the staff pepper and TOTP key unchanged. `oidc` links survive. See [Dashboard authentication](/dashboard/authentication-upgrade#upgrading-from-v0-15-0).
- The server now needs two more Secrets' worth of keys, vpay's Ed25519 response keys (`envelopeKeys.existingSecret`), and a proxy in front of the management pod must not add an `Authorization` header to a signed request.
