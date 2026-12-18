---
title: A wrong-network number is invalid_payer
description: A number the chosen network does not take is refused with a 422 on phone.
status: unproven
sources:
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md

skills:
  - vpay-notchpay
---

# A wrong-network number is invalid_payer

Part of [The channel follows the payer's network](/rails/notchpay-channel).

**A number the chosen network does not take is `invalid_payer`.** Sent on the other network's channel, it is refused at process with a `422` whose `errors` name only `phone` ("Invalid CM Mobile Money", "Invalid CM Orange Money", as the probe measured). The adapter maps exactly that to `Rejected { invalid_payer }`, with a message of vpay's own so the number is never quoted back. A `422` naming any other field stays `provider_error`, as does the same refusal on initialize, which was not measured. Proven against a WireMock Notch Pay answering what the sandbox answered ([verification](vpay:docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md)). vpay has not sent such a number to Notch Pay.
