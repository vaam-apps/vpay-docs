---
title: "Mobile checkout: the five results"
description: The sealed VpayCheckoutResult, and why to fulfil from the webhook.
status: partial
sources:
  - sdks/flutter/vpay_checkout_flutter
skills:
  - vpay-sdks
---

# The five results

Part of [Using it](/checkout/mobile-using). `VpayCheckoutResult` is a sealed class, so the compiler makes the app handle all five outcomes:

- **`VpayCheckoutSucceeded`**: the intent reached `succeeded`, a UI fact, not a settlement.
- **`VpayCheckoutFailed`**: the rail declined; `providerMessage` carries the rail's own words.
- **`VpayCheckoutCanceled`**: the intent is terminally canceled.
- **`VpayCheckoutPending`**: still moving when the poll budget ran out, not a failure.
- **`VpayCheckoutUnresolved`**: the plugin could not find out (a typed `VpayError`), never a silent guess.

::: danger Fulfil from the webhook
`VpayCheckoutSucceeded` means the payer's device observed `succeeded`. Ship the goods when your server receives `payment_intent.succeeded` and verifies its signature. See [Webhooks](/api/webhooks).
:::
