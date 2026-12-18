---
title: "Staff sign-in: single sign-on"
description: Federating the human step to an OpenID Connect provider.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/flows/dashboard-auth/sso.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-dashboard
---

# Single sign-on {#single-sign-on}

Part of [Staff sign-in](/dashboard/authentication-staff). More: [in the application](/dashboard/authentication-staff-sso-app).

With `staff_auth.sso` written, the human step can federate to an OpenID Connect provider such as Keycloak ([ADR-0030](vpay:docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md)). It is served exactly when `human_login` is: there is no switch of its own, and a provider that cannot be built is a boot refusal. Password and TOTP stay mounted beside it as the break-glass path.

**Only the human step federates.** vpay redeems the provider's code, verifies its id_token (signature from the provider's published keys, `iss`, `aud`, `azp`, `exp`, `iat`, the flow's `nonce`), requires the person to be in `required_group`, and requires a second factor: the token's `amr` must intersect `accepted_amr`, or its `acr` be in `accepted_acr`. For Keycloak the rule is `accepted_amr: [otp]`. When the second factor is the token's only defect, vpay sends the browser back to the provider once with `prompt=login`. A successful callback ends in the same `authenticated` session the TOTP step ends in.
