---
title: "Tauri checkout: using it"
description: Start a checkout from the app with a session URL.
status: partial
sources:
  - sdks/tauri
skills:
  - vpay-sdks
---

# Using it {#using-it}

Part of [Tauri checkout](/checkout/tauri). Your server creates a hosted session (`ui_mode: "hosted"`, a `success_url`, a `cancel_url`, on your secret key) and hands the app `session.url`, which is `{base}/c/{cs_id}?key={pk}#{cs_secret}`. The app starts the checkout:

```ts
import { VpayCheckout } from "@vaam-apps/vpay-tauri-checkout";

const checkout = new VpayCheckout({
  baseUrl: "https://api.vpay.example",
  publishableKey: "pk_live_…",
});

const result = await checkout.start(sessionUrl);
```

Next: [the five results](/checkout/tauri-results).
