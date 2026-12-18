---
title: "Dashboard authentication: status in this release"
description: Console keys and the server side of the staff sign-in.
status: partial
sources:
  - docs/status/verification/2026-10-30-vpa5a-dashboard-sign-in.md
skills:
  - vpay-dashboard
---

# Status in this release {#status-in-this-release}

Part of [Dashboard authentication](/dashboard/authentication). More: [the rest](/dashboard/authentication-status-more).

- **Console keys: pairing, revoking, the signed surface** <Status s="built" />: `console_pairing.rs`, `dashboard_read_surface.rs`, `dashboard_procedure_transport.rs` against a real Postgres, each guard broken in turn.
- **Password, TOTP, sessions, the PKCE grant on the server** <Status s="built" />: `staff_sign_in.rs` (28 cases) on a real socket over Postgres, including a session and a console key both reading `/dash/v1`; a real `serve` on a management pod in `tests/cli.rs`.
- **The application's password sign-in, in a real browser** <Status s="built" />: `dashboard-human-login.cy.ts` against the compose stack, which serves `human_login`: 7 of 7 on CI's first `e2e (compose)` run.
- **Single sign-on on the server** <Status s="partial" />: `staff_sso.rs` against a simulated provider; `staff_sso_keycloak.rs` ran against a real Keycloak 26.6.1 before 0056 and was only compiled when VPA-4 restored SSO.
