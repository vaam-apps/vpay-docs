---
title: "Tauri checkout: the five results"
description: What start returns, and why to fulfil from the webhook.
status: partial
sources:
  - sdks/tauri
skills:
  - vpay-sdks
---

# The five results

Part of [Using it](/checkout/tauri-using). `start` **never rejects**. The result is a discriminated union, so a `switch` over it is exhaustive at compile time:

```ts
switch (result.kind) {
  case "succeeded":
    return showThankYou();
  case "failed":
    return showFailure(result.code, result.providerMessage);
  case "canceled":
    return showCanceled();
  case "pending":
    return showStillProcessing(); // poll your own order
  case "unresolved":
    return showTryAgain(result.error);
}
```

| `kind`       | Meaning                                                                      |
| ------------ | ---------------------------------------------------------------------------- |
| `succeeded`  | The poll saw `succeeded`, a UI fact, not a settlement                        |
| `failed`     | `requires_payment_method` **with** a `last_payment_error`: the rail declined |
| `canceled`   | The intent itself says `canceled`                                            |
| `pending`    | The poll budget ran out with the intent still moving, **not a failure**      |
| `unresolved` | The plugin could not observe an outcome at all, **not a failure either**     |

::: danger Fulfil from the webhook
A `succeeded` here is what the payer's browser and one API read showed. Ship the goods when your server receives `payment_intent.succeeded` and verifies its signature. See [Webhooks](/api/webhooks).
:::
