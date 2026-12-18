---
title: "Dashboard: status in this release"
description: The backend, the password sign-in and single sign-on.
status: partial
sources:
  - docs/status/frontend.md
  - docs/status/verification/2026-10-30-vpa5c-dashboard-e2e.md
skills:
  - vpay-dashboard
---

# Status in this release {#status-in-this-release}

Part of [The staff dashboard](/dashboard/). More: [the rest](/dashboard/status-more).

- **`/dash/v1` boundary, the two payment reads, the five searches** <Status s="built" />: `dashboard_read_surface.rs` and `dashboard_procedure_transport.rs` over a booted server and real Postgres, signed by console keys; `staff_sign_in.rs` reads it with a session too.
- **The application's password sign-in and account page** <Status s="built" />: `dashboard-human-login.cy.ts` in a real browser against the compose stack: 7 of 7 on CI's first `e2e (compose)` run.
- **The application's single sign-on** <Status s="partial" />: built, proven against a stubbed `fetch`; no browser has completed one.
