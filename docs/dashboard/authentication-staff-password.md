---
title: "Staff sign-in: the password"
description: argon2id with a pepper, and the credentials table.
status: partial
sources:
  - docs/flows/dashboard-auth/human-login.md
  - docs/status/verification/2026-10-26-argon2-0-6.md
  - docs/adr/0019-credential-model.md
skills:
  - vpay-dashboard
---

# The password

Part of [Staff sign-in](/dashboard/authentication-staff).

The password is hashed with argon2id at OWASP's first parameter set (19 MiB, two passes, one lane), with a deployment pepper as argon2's secret input. The `argon2` crate is 0.6 since v0.15.0; a hash 0.5.3 wrote still verifies ([verification](vpay:docs/status/verification/2026-10-26-argon2-0-6.md)).

Credentials live in one `credentials` table: three of its eight declared kinds are implemented (`password`, `totp` and `oidc`, the last keyed on `(issuer, subject)` and never on email).
