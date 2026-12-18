---
title: "Stripe compatibility: using the browser client"
description: Confirming a mobile-money payment and waiting for it from the payer's page.
status: built
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Using it

Part of [The browser client](/sdks/stripe-js).

From the package README. The server creates the intent and renders the publishable key and `client_secret` into the page; the browser confirms and waits.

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

![confirmMobileMoneyPayment posts the confirm, the rail prompts the payer, waitForPaymentIntent polls](/images/sdks-stripe-js.svg){.diagram}

The final outcome the page shows is still a UI fact. Your server fulfils from the signed webhook ([Webhooks](/api/webhooks)).
