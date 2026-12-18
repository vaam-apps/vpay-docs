---
title: "Staff sign-in: the cookie"
description: A __Host- cookie needs a secure origin.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
skills:
  - vpay-dashboard
---

# The cookie needs a secure origin

Part of [The session](/dashboard/authentication-staff-session). The application keeps the session in `__Host-vpay_dash_session` (and an enrolment secret in `__Host-vpay_dash_enrolment`): `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, no `Domain`. A browser stores those over `https`, and over `http` only on `localhost`. Reached over plain `http` on any other host, the sign-in succeeds and does not stick. Put the dashboard behind TLS. The rename from `vpay_dash_session` signs out any browser that held the old name.
