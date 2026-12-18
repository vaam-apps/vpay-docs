---
title: Status of the frontend and infrastructure
description: Checkout page, dashboard, demo shop, images, compose and Helm.
status: partial
sources:
  - docs/status/frontend.md
  - docs/status/infrastructure.md
skills:
  - vpay-docs-status
---

# Status of the frontend and infrastructure

Part of [What works today](/guide/status).

**Frontend** (checkout page, dashboard, demo shop): <Status s="partial" />. Built, and walked by a real browser against a stub rail. Since <Release /> the dashboard application signs a staff member in with a password and an authenticator code (and offers single sign-on where configured) only where vpay serves `human_login`, and lands on an account page. **It reads nothing from `/dash/v1`**: its payments and list pages were deleted and are not rebuilt, and it cannot hold a console key (VP-6b).

**Infrastructure** (images, compose, Helm, migrations): <Status s="partial" />. Boots in compose and in CI. **No pod run is on record.** Detail: [status/infrastructure.md](vpay:docs/status/infrastructure.md).
