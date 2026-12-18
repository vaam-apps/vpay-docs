---
title: "Deployment on Kubernetes: the console and the staff sign-in"
description: The chart's part in the signed console.
status: partial
sources:
  - docs/flows/dashboard-auth.md
skills:
  - vpay-ops
---

# The console and the staff sign-in {#the-console-and-the-staff-sign-in}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes). Since <Release /> the console is a signed surface ([Dashboard authentication](/dashboard/authentication)), and the chart's part in it is small:

- **`/svc/v1`, where a registered service pairs console keys, is served by `-server`**, the business tier, at the in-cluster origin vaam already dials. With `networkPolicy.enabled`, list the calling service in `networkPolicy.serviceIngress.peers`; a guard refuses a peer that selects everything. No HTTPRoute or Ingress publishes `/svc/v1`.
- **The management tier loads the envelope keys too**: its `/dash/v1` answers are sealed with the same pair as `/v1`'s.
- **A proxy in front of the management pod must not add an `Authorization` header**: a signed request that carries one is a `400`.
- **The dashboard's sign-in values**, `dashboard.clientId`, `dashboard.redirectUri`, `dashboard.scope` and `dashboard.ssoIssuer`, are rendered only when set, and must equal the overlay's `dashboard_client` and `staff_auth.sso`. They matter only where the overlay serves `human_login`.
- **The merchant MCP endpoint is not in the chart.** Nothing in its values, NetworkPolicy, Ingress or compose sets the `mcp` surface; an `-mcp` workload is ADR-0033 step 6, not built ([MCP for agents](/api/mcp)).
