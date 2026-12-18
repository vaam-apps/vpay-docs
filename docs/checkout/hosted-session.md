---
title: The checkout session object
description: A small vpay object that references a PaymentIntent and never creates one.
status: built
sources:
  - docs/flows/hosted-checkout.md
  - docs/api/README.md
skills:
  - vpay-checkout
---

# The checkout session

Part of [Hosted and embedded checkout](/checkout/hosted). `checkout.session` (`cs_…`) is one row in `checkout_sessions`. It **references** a PaymentIntent and never creates one. Amount, currency and the rails on offer stay on the intent.

```json
{
  "id": "cs_…",
  "object": "checkout.session",
  "livemode": false,
  "payment_intent": "pi_…",
  "ui_mode": "hosted",
  "status": "open",
  "payment_status": "unpaid",
  "success_url": "https://shop/ok?sid={CHECKOUT_SESSION_ID}",
  "cancel_url": "https://shop/cancel",
  "return_url": null,
  "url": "https://checkout.example/c/cs_…?key=pk_…#cs_…_secret_…",
  "expires_at": 1757000000,
  "created": 1756913600,
  "client_secret": "cs_…_secret_…"
}
```

The object is vpay's own and deliberately small: no `line_items`, no `mode`, no `amount_total`. Field names match Stripe's only where the meaning matches. `{CHECKOUT_SESSION_ID}` in a URL is a literal placeholder vpay substitutes when it forwards the payer: the only thing vpay ever writes into a merchant's URL.
