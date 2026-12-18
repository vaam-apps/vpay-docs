---
title: A direct browser integration
description: The server creates the intent and renders the key and secret; the browser confirms and polls.
status: partial
sources:
  - examples/checkout-browser
skills:
  - vpay-checkout
---

# A direct integration, step by step

Part of [Browser checkout](/checkout/browser). The merchant's **server** creates the intent and renders the key and the secret into the page. The **browser** confirms and polls.

![A direct integration: server, browser, vpay and the rail](/images/checkout-browser-direct.svg){.diagram}

1. The merchant server creates `POST /v1/payment_intents` (merchant token). vpay returns the intent with its `client_secret`.
2. The page carries the publishable key and `client_secret`.
3. The browser reads `GET /v1/browser/payment_intents/{id}?key&client_secret`: `requires_payment_method`.
4. It confirms with type `mtn_momo` and the `msisdn`. vpay submits the charge and answers `processing`.
5. It polls, every couple of seconds, jittered, until `succeeded`.
6. vpay also sends the signed webhook, the authority on the outcome.

The server half, from the package README:

```ts
// server (Node, @vaam-apps/vpay-sdk, which signs every /v1 call)
const intent = await vpay.paymentIntents.create({
  amount: 5000,
  currency: "xaf",
  payment_method_types: ["mtn_momo"],
});
res.render("checkout", {
  publishableKey: process.env.VPAY_PUBLISHABLE_KEY,
  clientSecret: intent.client_secret,
});
```

The browser half:

```ts
// browser
import { loadStripe } from "@vaam-apps/vpay-stripe-js";

const stripe = await loadStripe(publishableKey, {
  baseUrl: "https://api.vpay.example",
});

const confirmed = await stripe.confirmMobileMoneyPayment(clientSecret, {
  type: "mtn_momo",
  msisdn: "237690000000",
});
if (confirmed.error) {
  show(confirmed.error.message);
} else {
  // The payer now approves the push on their handset. Poll until the intent
  // stops moving — three minutes by default, every two seconds, jittered.
  const settled = await stripe.waitForPaymentIntent(clientSecret);
  show(settled.error ? settled.error.message : settled.paymentIntent.status);
}
```

`examples/checkout-browser` is exactly this as a plain HTML page, and `frontends/tests/e2e/cypress/e2e/checkout.cy.ts` drives it against the compose stack.
