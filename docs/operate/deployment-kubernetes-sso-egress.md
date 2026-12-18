---
title: "Deployment on Kubernetes: SSO egress"
description: The provider call, idpEgress and the dashboard button.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# Single sign-on: egress and the button

Part of [Staff single sign-on](/operate/deployment-kubernetes-sso).

- **The pod that serves `/dash/v1` now calls the provider over HTTPS**: `-management` when it is enabled, otherwise `-server`. A public provider on port 443 is already reachable under the chart's default egress rules. A provider on a private address, in the cluster or on another port needs `networkPolicy.idpEgress`, which renders on that one pod only. It was deleted with SSO during this release's development and is restored as it stood.
- **The dashboard draws the button only with `dashboard.ssoIssuer` set**, to the issuer exactly as `staff_auth.sso.issuer` writes it.

None of this is on record as having run in a cluster or against a real provider from this chart.
