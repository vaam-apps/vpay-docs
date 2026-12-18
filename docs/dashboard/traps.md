---
title: "Dashboard: deployment traps"
description: Token minting, the network policy, a proxy header and the public gateway.
status: partial
sources:
  - docs/flows/dashboard.md
skills:
  - vpay-dashboard
---

# Deployment traps, already documented

Part of [The staff dashboard](/dashboard/). See also [Deployment](/operate/deployment).

::: warning Deployment traps
The management tier does **not** serve `POST /v1/oauth/token`, which mints merchant credentials; the staff grant is `/dash/v1/oauth/token`, mounted only where `human_login` is served. Publishing `/dash/v1` through the chart's HTTPRoute with `networkPolicy.enabled` requires the Gateway's namespace in `networkPolicy.managementIngress.namespaceSelector`, and a chart guard refuses the combination. A proxy in front of the management pod must not add an `Authorization` header: a signed request that carries one is a `400`. Whether this tier should face a public gateway at all is an open maintainer decision.
:::
