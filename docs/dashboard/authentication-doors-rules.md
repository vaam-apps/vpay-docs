---
title: "Dashboard authentication: the boot rules"
description: Permitted versus served, one tenant, and the well-known probe.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# The boot rules

Part of [Which door a deployment has](/dashboard/authentication-doors).

`human_login` is permitted by default (an absent `auth.methods` permits all four methods) but **served** only where both its blocks are written. Half a sign-in is refused at boot (`AuthMethodNotConfigured`), and so is either block on a deployment whose explicit `auth.methods` leaves the method out (`AuthMethodDisabled`). When `dashboard.merchant_id` and `dashboard_client.merchant_id` are both written they must name the same tenant: `/dash/v1` reads exactly one. A request that is signed **and** carries an `Authorization` header is a `400`.

The dashboard application asks vpay which methods it serves, `GET /.well-known/vpay-auth`, on every render of `/login`. If vpay cannot be asked it says sign-in is not reachable, with the request id, and never falls through to "paired key".
