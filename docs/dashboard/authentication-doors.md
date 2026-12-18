---
title: "Dashboard authentication: which door a deployment has"
description: What the deployment writes decides what /dash/v1 and /login do.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-dashboard
---

# Which door a deployment has {#which-door-a-deployment-has}

Part of [Dashboard authentication](/dashboard/authentication). Boot rules: [next](/dashboard/authentication-doors-rules).

- **Neither `dashboard:` nor the `human_login` blocks.** `/dash/v1` takes nothing: it and `/svc/v1` are the honest `404`. `/login` has nothing.
- **`dashboard:`** (and `service_clients:` to let a service pair keys). `/dash/v1` takes console keys only; an unsigned request is the coarse `401`. `/login` says "This console signs in with a paired key", no field.
- **`human_login` served: `staff_auth` and `dashboard_client` both written.** `/dash/v1` takes a console key **or** a staff access token, never both. `/login` is the sign-in.
