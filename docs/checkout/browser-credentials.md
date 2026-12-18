---
title: The browser credential model
description: A publishable key names the tenant; the client_secret authorises one intent.
status: built
sources:
  - docs/flows/browser-checkout.md
skills:
  - vpay-checkout
---

# The credential model

Part of [Browser checkout](/checkout/browser).

- **Publishable key**, `pk_test_…` or `pk_live_…`. Not a secret. Listed per merchant in YAML (`merchant_clients[].publishable_keys`), never derived.
- **Intent `client_secret`**, `pi_…_secret_…`. 160 random bits minted once at `create`. Authorises reading and confirming **one** intent for its whole life. No rotation endpoint: a retry is a new intent.

Neither is a bearer token and neither can be exchanged for one. A payer holding both can read one intent and confirm it once. The secret is compared in constant time and redacted from every `Debug` output.

The `client_secret` is returned only by `create`, `retrieve`, the browser routes and the checkout-session read: never on a list item and never in a webhook body. One exception to "lives as long as the intent": if the intent has a checkout session and its newest session is no longer `open`, the confirm is refused with `409 checkout_session_expired`.

Publishable keys are validated at boot: a duplicate across merchants, a malformed key, or a `pk_live_` key on a test deployment (or the reverse) stops the server. An empty list, the default, means that merchant has no browser checkout.
