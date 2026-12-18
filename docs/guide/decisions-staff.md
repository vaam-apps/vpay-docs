---
title: Decisions on staff sign-in
description: ADRs 0017, 0018, 0019 and 0030.
status: partial
sources:
  - docs/adr/0017-staff-authentication.md
  - docs/adr/0018-cross-tenant-admin-reads.md
  - docs/adr/0019-credential-model.md
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
skills:
  - vpay-conventions
---

# Decisions on staff sign-in

Part of [Architecture decisions](/guide/decisions).

- [0017](vpay:docs/adr/0017-staff-authentication.md) **How a staff member signs in.** Superseded by 0036. A `staff_members` table, two mandatory factors: argon2id password with a deployment pepper, and RFC 6238 TOTP. 0037 decision 8 restored it where a deployment serves `human_login`.
- [0018](vpay:docs/adr/0018-cross-tenant-admin-reads.md) **A cross-tenant admin role.** Accepted. `staff_members.is_admin`, re-read on every request, not a claim in a token.
- [0019](vpay:docs/adr/0019-credential-model.md) **Credentials are their own object.** Accepted, amends 0017. One `credentials` table, generic over kind and subject. Federated identity is keyed on `(iss, sub)`, never email. R1 (`oidc`) and R2 to R4 were taken in 0030.
- [0030](vpay:docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md) **Staff sign-in federates to an OIDC provider.** Superseded by 0036, restored under 0037. `staff_auth.sso` lets the human step use a provider such as Keycloak. vpay verifies the id_token, requires a second factor, gates on a group, keeps roles local.
