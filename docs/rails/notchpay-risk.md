---
title: The Notch Pay production risk
description: Whoever holds the public key can act on the merchant's account.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-notchpay
---

# The production risk {#the-production-risk}

Part of [Notch Pay](/rails/notchpay). Whoever holds a merchant's Notch Pay **public key** can, on that merchant's account and without vpay learning of it, read any payment, initialize a payment, send a USSD prompt in the merchant's name to **any** phone number, and cancel any pending payment, including vpay's. Since v0.9.1 a `canceled` read is `payer_declined` ([status mapping](/rails/notchpay-status-mapping#status-mapping)), so such a cancel arrives as a payer's decline: evidence of a decline, not proof of whose.

vpay keeps the key server-side and never hands it to a browser or app. That is all it can do. Notch Pay's own documentation calls public keys safe in front-end code. **A merchant who does so has given every operation above to anyone who loads that page.**

Every boot of a deployment configuring `notchpay` logs this risk at `WARN`. In livemode the line opens with `LIVEMODE, REAL MONEY`, and it never prints a key. **In livemode, boot refuses the rail until its block says `settings.accept_public_key_exposure: true`.** That is the operator's written acceptance. It does not silence the warning.

More: [what else is taken on](/rails/notchpay-risk-more).
