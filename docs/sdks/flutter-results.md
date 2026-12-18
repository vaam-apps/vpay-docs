---
title: "Flutter checkout plugin: the five outcomes"
description: VpayCheckoutResult, its five variants and what to do with each.
status: built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Handle all five outcomes

Part of [Flutter checkout plugin](/sdks/flutter).

`VpayCheckoutResult` is a sealed class, so the compiler makes you handle each:

<!-- prettier-ignore -->
| Result | Meaning | What to do |
| --- | --- | --- |
| `VpayCheckoutSucceeded` | The device observed `succeeded` | Show a receipt; **fulfil from the webhook** |
| `VpayCheckoutFailed` | The rail declined; carries `code` and the rail's own `providerMessage` | Show the rail's words beside yours |
| `VpayCheckoutCanceled` | The intent is terminally canceled | Back to the cart |
| `VpayCheckoutPending` | Still moving when the budget ran out | Never an error; the webhook will settle it |
| `VpayCheckoutUnresolved` | We could not find out: window never opened, network, expired session | No money moved on this side of the call |

**`VpayCheckoutSucceeded` is a UI fact, not a settlement.** A payer's device is not an authority on whether you were paid. Ship when your server receives and verifies `payment_intent.succeeded` ([Webhooks](/api/webhooks)).

How a result is reached: [the states](/sdks/flutter-states).
