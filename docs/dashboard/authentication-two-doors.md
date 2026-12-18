---
title: "Dashboard authentication: the two doors"
description: The console key and the staff sign-in, in full.
status: partial
sources:
  - docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-dashboard
---

# The two doors

Part of [Dashboard authentication](/dashboard/authentication). <Release /> rebuilt how a person reaches `/dash/v1`, twice in one release. It has two doors, one credential per request:

- **A console key.** Every request is a COSE_Sign1 message signed by a P-256 key a person's browser generated, registered in `console_keys` for one staff member and good for 30 days. This is the `keypair` method, and on a deployment that permits nothing else (vaam's) it is the only door ([ADR-0036](vpay:docs/adr/0036-the-console-is-a-signed-message-under-a-paired-key.md)).
- **A staff sign-in**, served only where `auth.methods` serves `human_login`: a password and a mandatory TOTP code, or single sign-on through an OpenID Connect provider, then vpay's own authorization-code grant, ending in a short-lived access token. It was deleted with the console key's arrival and restored behind the method in the same release ([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md), decision 8).
