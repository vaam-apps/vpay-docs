---
title: "Dashboard authentication: upgrading from v0.15.0"
description: Staff passwords and authenticators are deleted unless exported first.
status: partial
sources:
  - docs/status/verification/2026-10-26-argon2-0-6.md
skills:
  - vpay-dashboard
---

# Upgrading from v0.15.0 {#upgrading-from-v0-15-0}

Part of [Dashboard authentication](/dashboard/authentication). More: [the rest of the upgrade](/dashboard/authentication-upgrade-more).

::: danger Staff passwords and authenticators are deleted unless you export them
The upgrade runs migration 0056, which deletes every `password` and `totp` credential and drops the session, authorization-code and SSO-attempt tables, then 0058, which creates those tables again **empty**. Everyone is signed out, and every staff member who signed in with a password must be enrolled again, **unless** the rows were exported before the upgrade and restored after it, as vpay's [deploy runbook](vpay:docs/runbooks/deploy-and-rollback.md#keeping-staff-passwords-across-0056-and-0058) describes. Keep `staff_auth.password_pepper` and `staff_auth.totp_encryption_key` unchanged: an exported hash or seed verifies only under them. `oidc` links are kept, so SSO members resume.
:::
