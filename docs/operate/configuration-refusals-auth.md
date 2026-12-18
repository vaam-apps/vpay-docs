---
title: "Configuration: refusals, auth and the console"
description: auth.methods, misplaced keys and the dashboard tenant.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-ops
---

# Refusals: auth and the console

Part of [Rules that refuse to boot](/operate/configuration-refusals). Each is exit `78`.

- **`auth.methods`: not empty or null, known names, no duplicates, at least one way into `/v1`, a block only with its method, `mcp` only with `machine_tokens`.** Each its own `ConfigError` and fixture. A dormant block is how an operator comes to believe a door is shut.
- **No `auth` key below the top level, and no near miss such as `auth_methods:`, a bare `methods:` or `Auth:`.** Fixed in <Release />: an `auth` key at any depth, under `deployment:`, `checkout:` or a merchant entry, was otherwise dropped in silence (`MisplacedAuthKey`, `NearMissKey`).
- **`dashboard.merchant_id` names a registered merchant, and the same one as `dashboard_client.merchant_id` when both are written.** Otherwise the console reads an empty tenant that looks like a merchant with no payments.
