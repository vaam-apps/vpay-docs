---
title: "SDKs: evidence against a running vpay"
description: What the live suites and the two sandbox runs prove about the SDKs.
status: partial
sources:
  - docs/runbooks/live-sandbox-test.md
  - examples/checkout-browser
skills:
  - vpay-sdks
---

# Evidence against a running vpay

Part of [SDKs](/sdks/).

"Against a running vpay" means the SDK's live suites, which drive a real `vpay-server` over a socket. Its rails are still WireMock.

The real-rail evidence comes from two sandboxes.

## MTN, 2026-09-15

Over seven payments succeeded. A documented sandbox run minted a payment with `examples/checkout-browser/mint.mjs` through the Node SDK and confirmed it in the browser through `vpay-stripe-js` ([live sandbox test](/operate/runbooks-live-sandbox#live-sandbox-test)).

## Notch Pay, 2026-10-21 and 2026-10-22

`examples/merchant-node` took six test-mode payments through the Node SDK to a local vpay whose `notchpay` adapter called Notch Pay. Two succeeded, three failed with the code vpay maps them to, and one collected less than its amount and was never counted as a success ([Notch Pay sandbox runbook](/operate/runbooks-notchpay-sandbox#test-notch-pay-against-its-sandbox)).

Neither is production, and the Notch Pay runs used no payer-side client.

The matrix also has its own tables for the browser client, the Flutter plugin and the Tauri plugin; see their pages.
