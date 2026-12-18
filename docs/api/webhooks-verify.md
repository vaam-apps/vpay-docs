---
title: "Webhooks: verifying a delivery"
description: The SDK verifiers, and the proof that a delivered header verifies.
status: built
sources:
  - docs/flows/webhooks/outbox-transactions.md
skills:
  - vpay-webhooks
  - vpay-sdks
---

# Verifying a delivery

Part of [Signing](/api/webhooks-signing).

Both vpay SDKs ship the verifier: `verifyWebhook` in `@vaam-apps/vpay-sdk`, and `vpay_sdk::webhooks::verify` in Rust. Both reject a `t` more than 5 minutes from your clock and accept a header if any `v1=` matches.

From the Node SDK's README:

```ts
import { verifyWebhook, WebhookSignatureError } from "@vaam-apps/vpay-sdk";

event = verifyWebhook({
  rawBody: raw,
  signatureHeader: header,
  secret: webhookSecret,
});
```

## What proves it

Signing is proven against the verifiers a merchant installs. A delivered header, read back out of a WireMock receiver's own request journal, verifies with the Rust SDK, the Node SDK (in a subprocess) and the official `stripe` package's `constructEvent`. Each also refuses a flipped byte or a wrong secret.

What a receiver must do: [receiver rules](/api/webhooks-receiver).
