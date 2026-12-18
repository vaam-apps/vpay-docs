---
title: The rule hosted checkout rests on
description: A payer's browser holds credentials for one checkout and nothing else.
status: built
sources:
  - docs/flows/hosted-checkout.md
skills:
  - vpay-checkout
---

# The rule the whole design rests on

Part of [Hosted and embedded checkout](/checkout/hosted). A payer's browser holds credentials for **one checkout and nothing else**, and every one expires. There is no bearer token, no cookie, and no server session beyond the session row. The strongest credential a payer can hold buys one confirm of one payment intent. The weakest buys a read of one session's outcome. Both stop working 24 hours after the session was created.

The page authenticates exactly as a merchant's own page would, through the `/v1/browser` surface described in [Browser checkout](/checkout/browser).
