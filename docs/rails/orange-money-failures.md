---
title: What the Orange rail cannot say
description: Three of eleven failure codes are reachable; payer_declined is not.
status: partial
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# What the Orange rail cannot say

Part of [Orange Money](/rails/orange-money). Orange's vocabulary lets the adapter produce only three of vpay's eleven failure codes: `payer_timeout`, `provider_error`, and `provider_account_blocked` (from an HTTP 401 or 403). The other eight are **unreachable, not merely unmapped**: Orange's protocol has no word for "not enough funds" or "no such payer". A payer who presses Cancel and one who walks away are the same outcome, `EXPIRED` and so `payer_timeout`; there is no `payer_declined` here. If Orange documents sub-reasons for `FAILED`, they become table rows. See [failures](/payments/failures).
