---
title: "Dashboard authentication: go deeper"
description: vpay's own documents on the console key and the staff sign-in.
status: partial
sources:
  - docs/flows/dashboard-auth.md
  - docs/adr/0009-dashboard-oidc-provider.md
  - docs/adr/0017-staff-authentication.md
  - docs/adr/0019-credential-model.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-dashboard
---

# Go deeper {#go-deeper}

Part of [Dashboard authentication](/dashboard/authentication).

- [Dashboard authentication: the console key](vpay:docs/flows/dashboard-auth.md)
- [Staff sign-in (`human_login`)](vpay:docs/flows/dashboard-auth/human-login.md) · [Single sign-on](vpay:docs/flows/dashboard-auth/sso.md)
- [ADR-0036: the console is a signed message under a paired key](vpay:docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md)
- [ADR-0037: authentication methods are deployment configuration](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)
- [ADR-0009](vpay:docs/adr/0009-dashboard-oidc-provider.md), [ADR-0017](vpay:docs/adr/0017-staff-authentication.md), [ADR-0018](vpay:docs/adr/0018-cross-tenant-admin-reads.md), [ADR-0019](vpay:docs/adr/0019-credential-model.md), [ADR-0030](vpay:docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md)
- [What the application built, measured](vpay:docs/status/verification/2026-10-30-vpa5a-dashboard-sign-in.md)
- [The staff dashboard](/dashboard/), [Signed requests](/api/signed-requests)
- Skill: [vpay-dashboard](skill:vpay-dashboard)
