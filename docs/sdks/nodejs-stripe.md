---
title: "Node.js SDK: using the official Stripe SDK"
description: createStripeHttpClient, a stripe-node httpClient that seals each request.
status: built
sources:
  - sdks/nodejs
  - examples/merchant-stripe-node
skills:
  - vpay-sdks
---

# Using the official Stripe SDK

Part of [Node.js SDK](/sdks/nodejs).

If you already have code written against `stripe`, `@vaam-apps/vpay-sdk/stripe` exports `createStripeHttpClient`, a stripe-node `httpClient` that seals each request and opens each answer.

An `authenticator` can only add a header, and the signature is the body, so the authenticator of earlier releases (`createStripeAuthenticator`) is deleted. `stripe` is an optional peer dependency.

```js
import { readFileSync } from "node:fs";
import Stripe from "stripe";
import { createStripeHttpClient } from "@vaam-apps/vpay-sdk/stripe";

const stripe = new Stripe("unused-placeholder", {
  httpClient: createStripeHttpClient({
    baseUrl: "http://localhost:8080",
    clientId: "acme-cameroon",
    privateKey: readFileSync("./merchant.seed", "utf8"),
    serverKeys: { current: CURRENT_PUB, next: NEXT_PUB },
  }),
  host: "localhost",
  port: "8080",
  protocol: "http",
  maxNetworkRetries: 0,
  timeout: 30_000,
  telemetry: false,
});
```

`host`, `port` and `protocol` are not optional: the client refuses to seal a request addressed anywhere but `baseUrl`, so a message signed for vpay is never sent to `api.stripe.com`.

The placeholder key is never sent. A refusal comes back once, as a Stripe error that stripe-node will not retry.

`examples/merchant-stripe-node` runs this against the compose stack. What does and does not port is on [Stripe compatibility](/sdks/stripe) and [Stripe-shaped API](/api/stripe-compat).
