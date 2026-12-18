---
title: "Configuration: upgrading a v0.15.0 file"
description: dashboard_client moved out of the base file.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-ops
---

# Upgrading a v0.15.0 configuration

Part of [The console](/operate/configuration-console).

::: warning Upgrading a v0.15.0 configuration
`dashboard_client` used to be in the base file and is not any more. If your overlay relied on it for the dashboard, you now need `dashboard:` for the console, and **both** `dashboard_client` and `staff_auth` for a staff sign-in: one without the other is refused at boot. A `[keypair]`-only deployment must also delete the OAuth half (`jwks`, `grant_types`, `allowed_audiences`) of its merchant registrations, which are refused as dormant. The upgrade's database half is on [Dashboard authentication](/dashboard/authentication-upgrade#upgrading-from-v0-15-0).
:::
