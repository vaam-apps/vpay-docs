---
title: Why a redirect rail is still safe
description: Safety conditions are stated per flow shape, and Orange meets the redirect ones.
status: partial
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-orange-money
---

# Why a redirect rail is still safe

Part of [Orange Money](/rails/orange-money). A push rail must let you supply your own reference and query by it. Orange does not: the reference that matters, `pay_token`, is Orange's. It is still safe, because the safety conditions are stated **per flow shape** ([crash safety](/payments/crash-safety)). For a redirect rail:

- **The submit response is persistable before the payer can act.** Yes, by construction: the payer's only way in is the `payment_url` vpay hands out after committing it.
- **Status is queryable by material held after that persist.** Yes: `order_id`, `amount` and `pay_token`.

That is why `submit` returns the redirect URL and the key material **in the same value**, and why vpay commits both to the charge row before it answers the merchant.
