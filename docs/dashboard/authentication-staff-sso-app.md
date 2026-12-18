---
title: "Staff sign-in: single sign-on in the application"
description: New members, the button, the callback and what is not built.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/flows/dashboard-auth/sso.md
skills:
  - vpay-dashboard
---

# Single sign-on in the application

Part of [Single sign-on](/dashboard/authentication-staff-sso).

The first successful sign-in of a person in the group **creates the staff member**, bound to `dashboard_client.merchant_id` and never an admin; an email that already belongs to an unlinked member is refused, never linked. Members who signed in through SSO before this release kept their `oidc` credential and resolve to the same member again.

**In the dashboard application** a single sign-on button is drawn beside the email question only when vpay serves `human_login`, `GET /dash/v1/staff/sso` says `enabled: true`, and the container sets `VPAY_DASHBOARD_SSO_ISSUER`. A status read that fails says SSO could not be checked; the button is never hidden silently. The provider's redirect URI is the application's `/api/auth/sso/callback`, which `staff_auth.sso.redirect_uri` must name. A provider whose authorization endpoint is on another origin than its issuer (AWS Cognito, Entra ID v1, Azure AD B2C behind a custom domain) is refused.

**Not built:** linking an existing password member to an SSO identity, logout at the provider, a continuous group check, and any end-to-end case: no browser has completed an SSO sign-in, because the compose stack has no identity provider.
