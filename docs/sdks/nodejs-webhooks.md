---
title: "Node.js SDK: webhook verification"
description: Verifying a delivery with verifyWebhook.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# Webhook verification

Part of [Node.js SDK](/sdks/nodejs).

Verify the **raw** request body: a parsed and re-serialised body breaks the HMAC. Delivery is at-least-once and unordered, so dedupe on `event.id`. Trimmed from the README's example:

```ts
import { verifyWebhook, WebhookSignatureError } from "@vaam-apps/vpay-sdk";

let event;
try {
  // The RAW request body must be used — parsing and re-stringifying it
  // breaks the HMAC. Do not run a body-parsing middleware before this.
  event = verifyWebhook({
    rawBody: raw,
    signatureHeader: header,
    secret: webhookSecret,
  });
} catch (err) {
  if (err instanceof WebhookSignatureError) {
    res.writeHead(400).end("bad signature");
    return;
  }
  throw err;
}
```

It accepts any matching `v1=` during a secret rotation and rejects a timestamp more than five minutes from your clock. See [Webhooks](/api/webhooks).
