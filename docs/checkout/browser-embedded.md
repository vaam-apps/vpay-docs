---
title: Embedded checkout in a browser integration
description: A checkout session rendered in an iframe, with the frame protocol.
status: partial
sources:
  - docs/runbooks/checkout.md
skills:
  - vpay-checkout
---

# Embedded checkout

Part of [Browser checkout](/checkout/browser). Embedded checkout is a **checkout session** (`ui_mode: "embedded"`) rendered in an iframe. The merchant's server creates it and returns its `client_secret`. The merchant's page hands a function that fetches it to `initEmbeddedCheckout`. From the runbook's example, `examples/shop`:

![Embedded checkout: the page, the iframe and vpay](/images/checkout-browser-embedded.svg){.diagram}

```tsx
const stripe = await loadStripe(publishableKey, {
  baseUrl: apiBaseUrl,
  checkoutBaseUrl,
});
const checkout = await stripe.initEmbeddedCheckout({
  fetchClientSecret: async () => {
    const result = await trpc.orders.embeddedSecret.mutate({ orderId });
    return result.clientSecret; // from YOUR server; the browser never sees a merchant credential
  },
  onComplete: () => {
    // A message from an iframe: a CUE, not evidence. Navigate to a page that
    // reads your own database, which only the webhook writes.
    router.push(`/orders/${orderId}/return`);
  },
});
checkout.mount("#vpay-embedded-checkout");
```

The page fetches the secret, mounts the iframe `/e/{cs_id}` with the secret in the fragment, and the frame reads the session, sends `vpay:resize`, confirms and polls. On a redirect rail it sends `vpay:redirect` and the parent navigates top level. It ends with `vpay:complete` carrying the session id and status: a cue only, the webhook is the evidence.

The frame's origin is checked twice: by `Content-Security-Policy: frame-ancestors`, built from `checkout_origins`, and by the page itself. The handle `{ mount, unmount, destroy }` is type-compatible with Stripe's `StripeEmbeddedCheckout`, but the session model is vpay's, so a Stripe Checkout integration does **not** port by changing an import. See [Hosted and embedded checkout](/checkout/hosted).
