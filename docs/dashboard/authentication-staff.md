---
title: "Staff sign-in"
description: How staff sign in to the merchant dashboard with human_login, and who is an admin.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/flows/dashboard-auth/sso.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-dashboard
---

# Staff sign-in

Part of [Dashboard authentication](/dashboard/authentication). Where `human_login` is served, a person signs in against a staff table vpay owns, and the dashboard application's own server runs an OAuth authorization-code grant with PKCE against vpay's **in-process** OpenID Provider.

- [The sign-in, step by step](/dashboard/authentication-staff-login)
- [The password](/dashboard/authentication-staff-password)
- [The code grant and the token](/dashboard/authentication-staff-token)
- [The session](/dashboard/authentication-staff-session), [its cookie](/dashboard/authentication-staff-cookie)
- [One answer for every refusal, and rate limits](/dashboard/authentication-staff-limits)
- [Single sign-on](/dashboard/authentication-staff-sso), [in the application](/dashboard/authentication-staff-sso-app)
- [Recovering a member, and admins](/dashboard/authentication-staff-members)
