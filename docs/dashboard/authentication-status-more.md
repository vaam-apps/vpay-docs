---
title: "Dashboard authentication: status, the rest"
description: Single sign-on in the application, and what is not built.
status: partial
sources:
  - docs/flows/dashboard-auth/sso.md
skills:
  - vpay-dashboard
---

# Status, the rest

Part of [Status in this release](/dashboard/authentication-status).

- **Single sign-on in the application** <Status s="partial" />: two routes and the button, proven against a stubbed `fetch` and in jsdom; no browser has completed one and no end-to-end case exists.
- **The application holding a console key** <Status s="not-built" />: VP-6b: key generation, pairing, signing, and which credential wins when a browser holds both.
- **vaam's pairing side of `/svc/v1`** <Status s="not-built" />: vaam's own work.
- **`staff remove`, `staff disable`, `staff reset-password`** <Status s="not-built" />: SQL only, from the runbook.
- **Linking an existing member to SSO** <Status s="not-built" />: members come only from a first SSO sign-in.
- **Signing-key rotation, other credential kinds** <Status s="not-built" />: `hotp`, `magic_link`, `email_otp`, `phone_otp`, `webauthn` are declared with no verifier.
- **Running in a deployment** <Status s="not-built" />: no pod running the dashboard or its backend tier is on record.

The full record is [dashboard-auth.md § Status](vpay:docs/flows/dashboard-auth.md#status), [human-login.md](vpay:docs/flows/dashboard-auth/human-login.md) and [sso.md § Status](vpay:docs/flows/dashboard-auth/sso.md#status).
