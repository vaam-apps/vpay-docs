---
title: MTN MoMo
description: "vpay's push rail: the payer approves on their handset and vpay asks MTN for the outcome."
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-mtn-momo
  - vpay-provider-adapters
---

# MTN MoMo

MTN Mobile Money Cameroon is vpay's **push** rail: vpay asks MTN to prompt the payer's handset, the payer approves with their PIN, and vpay learns the outcome by asking MTN, never by trusting a notification. It was the first rail vpay called for real: over seven payments succeeded against MTN's **sandbox** on 2026-09-15. (Notch Pay's sandbox has since taken six payments through vpay's adapter: [Notch Pay](/rails/notchpay). Orange has never been called.) Everything else (refunds, declines, production, the callback) is proven against WireMock or not at all. Agents load [vpay-mtn-momo](skill:vpay-mtn-momo).

Since v0.12.0 `mtn_momo` serves the payment-method type `mtn_wallet`, as does `notchpay`. A confirm by type is routed to one of the two ([merchant API](/api/payment-method-types)). With default equal weights the tie-break sends `mtn_wallet` here. A merchant naming the rail code `mtn_momo` gets this rail.

Next: [why MTN is a safe push rail](/rails/mtn-momo-safe).
Pages: [the push charge](/rails/mtn-momo-charge), [the callback](/rails/mtn-momo-callback), [failure mapping](/rails/mtn-momo-failures), [credentials](/rails/mtn-momo-credentials), [refunds](/rails/mtn-momo-operations), [the sandbox](/rails/mtn-momo-sandbox), [status](/rails/mtn-momo-status).
