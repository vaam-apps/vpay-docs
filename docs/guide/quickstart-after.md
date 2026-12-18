---
title: After the demo
description: The demo shop, the dashboard, and running two demos on one machine.
status: partial
sources:
  - docs/runbooks/demo/dashboard-sign-in.md
skills:
  - vpay-tooling
---

# After the demo

Part of [Run it locally](/guide/quickstart).

**The shop.** `vpay-shop` is a demo storefront on `http://localhost:3001`. Buy with either rail. An order turns `paid` only when the shop's own webhook handler has verified a delivery. See [Hosted checkout](/checkout/hosted) and [`docs/runbooks/checkout.md`](vpay:docs/runbooks/checkout.md).

**The dashboard.** There is no sign-up. Run `just demo-staff`, then sign in on `http://localhost:3000`, not another name for the machine: the `__Host-` session cookie is `Secure`. You enrol TOTP, replace the password, and land on an account page naming the **shop's** tenant. **It shows no payments**: the application reads nothing from `/dash/v1` in <Release />. Reading them needs a console key paired by `vpay-server staff pair-key`, as vpay's [demo runbook](vpay:docs/runbooks/demo/dashboard-sign-in.md) shows. See [Dashboard authentication](/dashboard/authentication).

## Two demos on one machine

These `just` variables move the Compose project and ports: `demo_project`, `demo_port`, `demo_receiver_port`, `demo_orange_port`, `demo_checkout_port`, `demo_shop_port`, `demo_dashboard_port`. The server still binds 8080 in its container.

```bash
just demo_port=18080 demo_receiver_port=18083 demo
just demo_project=vpay-demo demo-down          # teardown needs no port
```
