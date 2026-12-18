---
title: "Authentication: why no sk_live keys"
description: Why vpay has no Stripe-shaped bearer keys, and what that costs.
status: built
sources:
  - docs/adr/0010-merchant-auth-private-key-jwt.md
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# Why no `sk_live_` keys

Part of [Authentication](/api/authentication).

vpay originally planned Stripe-shaped `sk_live_`/`sk_test_` bearer keys. [ADR-0010](vpay:docs/adr/0010-merchant-auth-private-key-jwt.md) reversed that in favour of the token handshake. ADR-0035 then made `/v1` a signed message, so ADR-0010 is superseded for `/v1` itself. The token door it designed is kept for any deployment that permits `machine_tokens`.

Both ways share what mattered about the reversal:

- **No shared secret exists anywhere.** Not in a table, not in an environment variable, not on the wire. vpay holds only public keys, so a stolen vpay database does not let anyone impersonate a merchant.
- **No refresh token.** A token client re-authenticates with a fresh assertion instead, as RFC 6749 §4.4.3 recommends for this grant.
- **One grant only.** `authorization_code`, `refresh_token` and the device grant are refused with `unauthorized_client` before any store is touched.
