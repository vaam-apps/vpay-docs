---
title: "Dashboard authentication: the rest of the upgrade"
description: Keeping the sign-in, serving keys, the proxy header and Helm values.
status: partial
sources:
  - docs/flows/dashboard-auth.md
skills:
  - vpay-dashboard
---

# The rest of the upgrade

Part of [Upgrading from v0.15.0](/dashboard/authentication-upgrade).

- **To keep the sign-in**, keep both `staff_auth` and `dashboard_client` in the configuration. v0.16.0 accepts them as `human_login`'s blocks. (The changelog's breaking-change note says both keys are refused at boot; that was true of the commits between VP-6a and VPA-3 inside this release, and is not true of the tag.)
- **To serve a console with keys**, add `dashboard:` naming the tenant, and `service_clients:` for the service that pairs keys.
- **A proxy in front of the management pod must not add an `Authorization` header** to a signed request: that is now a `400`.
- **Helm**: `dashboard.clientId`, `dashboard.redirectUri`, `dashboard.scope` and `dashboard.ssoIssuer` are rendered into the dashboard's environment only when set. See [Deployment](/operate/deployment).
