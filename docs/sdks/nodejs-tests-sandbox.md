---
title: "Node.js SDK: examples and sandbox runs"
description: What the stripe-compat suite and the examples prove, and the two sandbox runs through this SDK.
status: partial
sources:
  - examples/merchant-node
  - examples/merchant-stripe-node
skills:
  - vpay-sdks
---

# Examples and sandbox runs

Part of [What its tests talk to](/sdks/nodejs-tests).

- **`sdks/stripe-compat`** drives the official `stripe` package through this SDK's `httpClient` against a live compose stack, in CI's `e2e` job.
- **`examples/merchant-node`** is written against a hypothetical `api.vpay.example`, and no gate runs it against a stack. Since v0.9.0 its rail, number, amount and order come from environment variables, so vpay's Notch Pay sandbox runbook can use it for test-mode payments through vpay.

## Real sandbox evidence

- Over seven MTN sandbox payments succeeded on 2026-09-15. A documented sandbox run minted a payment with `examples/checkout-browser/mint.mjs` through this SDK ([live sandbox test](/operate/runbooks-live-sandbox#live-sandbox-test)).
- On 2026-10-21 Part B of the Notch Pay runbook ran `examples/merchant-node` three times against a local `vpay-server`, worker and Postgres whose `notchpay` adapter called Notch Pay's real sandbox ([runbook](/operate/runbooks-notchpay-sandbox#test-notch-pay-against-its-sandbox)). One payment succeeded, one failed, and one that Notch Pay read as complete for less than its amount stayed `pending`.

Test keys, no production, no real payer on record, and no webhook from Notch Pay.
