---
title: "SDKs: which one do I need"
description: Pick an SDK by where your code runs, and the flow every SDK shares.
status: partial
sources:
  - docs/sdks/README.md
skills:
  - vpay-sdks
---

# Which one do I need?

Part of [SDKs](/sdks/).

![Which SDK: four merchant-server choices, three payer-side choices](/images/sdks-which.svg){.diagram}

Whichever you pick, the flow has the same shape.

![The shared flow: create signed, hand over the client_secret, confirm and poll, signed webhook](/images/sdks-flow.svg){.diagram}

Your server signs each call with its registered Ed25519 key and pins vpay's response keys ([Signed requests](/api/signed-requests)). It creates a PaymentIntent or Checkout Session and hands its `client_secret` to the payer-side client.

The payer side confirms and polls. **Your server learns the outcome from a signed webhook** and fulfils from that, never from what a payer's device reports.
