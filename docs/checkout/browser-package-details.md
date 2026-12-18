---
title: The intent says which rail took the payment
description: payment_method_details on a PaymentIntent, and what the package leaves out.
status: partial
sources:
  - sdks/stripe-js

skills:
  - vpay-checkout
---

# The intent says which rail took the payment

Part of [What the package offers](/checkout/browser-package).

**The intent says which rail took the payment, since v0.14.0.** A `PaymentIntent` from `retrievePaymentIntent`, `confirmPayment` or `waitForPaymentIntent` carries `payment_method_details` (the `PaymentMethodDetails` type): `null` until the intent has a charge, then `{ type, rail }`, with `type` `null` where the charge recorded none. It is optional in the types, because a vpay before v0.14.0 omits it.

**Absent by construction, not stubbed:** Elements, cards, 3DS, Payment Element, Link, Payment Request, Apple Pay, Google Pay, `confirmCardPayment`, `createPaymentMethod`, ConfirmationTokens and SetupIntents. A missing method is a compile error on the merchant's page, not a surprise at the till. The type-compatibility claims are compile-time assertions in `src/compat.test.ts`: see [Stripe compatibility](/api/stripe-compat).
