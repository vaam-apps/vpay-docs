---
title: "Stripe compatibility: the client"
description: How to build the sealing httpClient and the Stripe instance that uses it.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
  - examples/merchant-stripe-node
skills:
  - vpay-sdks
---

# The client

Part of [Stripe SDK compatibility](/api/stripe-compat).

```js
import { readFileSync } from "node:fs";
import Stripe from "stripe";
import { createStripeHttpClient } from "@vaam-apps/vpay-sdk/stripe";

const httpClient = createStripeHttpClient({
  baseUrl: "https://api.vpay.example",
  clientId: "acme-cameroon",
  privateKey: readFileSync("./merchant.seed", "utf8"), // an Ed25519 seed
  serverKeys: {
    current: process.env.VPAY_SERVER_KEY_CURRENT, // vpay's response keys, pinned
    next: process.env.VPAY_SERVER_KEY_NEXT,
  },
});

const stripe = new Stripe("unused", {
  httpClient,
  host: "api.vpay.example",
  port: "443",
  protocol: "https",
  maxNetworkRetries: 0,
  timeout: 30_000,
  telemetry: false,
});
```

The key string is **never sent**. stripe-node requires a non-empty one when an `httpClient` is given, and the client ignores the `Authorization` header stripe-node builds from it.

`host`, `port` and `protocol` move every request off `api.stripe.com`, and they matter: the client seals only for the origin in `baseUrl` and refuses, signing nothing, a request addressed anywhere else.

The generated resources use absolute paths (`/v1/payment_intents`, `/v1/payment_intents/{id}/confirm`) that are exactly vpay's. A path or verb `/v1` does not serve is refused by the operation table before anything is signed.

Transport is `node:http(s)`, because a sealed `GET` carries a body and `fetch` forbids one. The sealing is the Rust SDK's code compiled to WebAssembly.

`examples/merchant-stripe-node` is a runnable version: create, confirm on the MTN push rail, and poll `paymentIntents.retrieve` until `succeeded`, against a WireMock rail.
