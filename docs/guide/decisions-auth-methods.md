---
title: Decision on authentication methods
description: ADR 0037 makes the ways to authenticate deployment configuration.
status: partial
sources:
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-conventions
---

# Decision on authentication methods

[0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md): Accepted. `auth.methods` lists `keypair`, `machine_tokens`, `hmac_webhooks` and `human_login`; absent means all four. `/v1` takes a signature or a token, one per request, where both are permitted. A block for a method that is off is refused at boot.

<Status s="partial" /> Proven by unit, fixture and router tests. The token round trip against real tables is CI's. The SDKs have no token mode.

Context: [signed messages](/guide/decisions-signed).
