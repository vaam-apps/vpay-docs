---
title: The wrong-network refusal
description: A number from the other network becomes invalid_payer since v0.12.0.
status: partial
sources:
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-payments
---

# The wrong-network refusal

Part of [Why Notch Pay can say so little](/payments/failures-notchpay). `invalid_payer` comes from one place, since v0.12.0: a number from the other network. When the payer chose a network, vpay sends Notch Pay `cm.mtn` or `cm.orange`, and Notch Pay refuses a number that network does not take, at the second call, with a `422` whose `errors` name `phone`. Fixing it is the payer's job, so it is `invalid_payer` (the maintainer's choice, 2026-10-23).

Only a process `422` naming `phone` and nothing else counts. A `422` naming another field, or `phone` beside another, and the same refusal on the first call (never measured) stay `provider_error`, because they may be vpay's own request at fault. The message is vpay's own, so Notch Pay's, which may quote the number back, never reaches the merchant ([verification](vpay:docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md)).
