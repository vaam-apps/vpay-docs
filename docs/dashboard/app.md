---
title: "Dashboard: the application today"
description: The routes the Next.js application serves in this release.
status: partial
sources:
  - docs/status/frontend.md
  - frontends/apps/dashboard
skills:
  - vpay-dashboard
---

# The application today {#the-application-today}

Part of [The staff dashboard](/dashboard/). In this release it signs a staff member in with a password and an authenticator code, or with single sign-on, and lands them on an account page that says who is signed in and which merchant they read. The Overview, the payments list and detail, and the refunds, deliveries, customers and checkouts lists that v0.15.0 shipped were **deleted** when the console moved to signed requests (VP-6a). They are not built; vpay's plans bring them back with VP-6b.

- **`/login`**: asks vpay which methods it serves, then shows an outage notice; "This console signs in with a paired key"; the variables to set; or the work email, then the password, with a single sign-on button where it is configured.
- **`/login/totp`**: the six-digit code; a first sign-in also shows the QR code, with the typed key in a bottom sheet.
- **`/login/password`**: while the one-time password is in force: the current, the new, the new again.
- **`/`**: the account page: who is signed in, which merchant, Sign out. If vpay will not mint this person a token, it says so here with the request id.
- **`/signed-out`**: forgets a dead session cookie, then `/login`.
- **`/healthz`**: "Next is answering"; probes nothing.
