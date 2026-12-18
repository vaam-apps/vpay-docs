---
title: Money status in this release
description: What is built and what has met a real rail.
status: partial
sources:
  - docs/flows/money.md
skills:
  - vpay-payments
---

# Money status in this release

Part of [Money](/payments/money). The full record is [the money flow](vpay:docs/flows/money.md).

- **Integer minor units, float ban.** <Status s="built" /> `float_arithmetic = "deny"` in the workspace lints.
- **`to_provider_string` and `to_provider_minor`.** <Status s="built" /> The two tests above, and Orange's `the_amount_is_a_json_number_in_minor_units`.
- **The three invariants.** <Status s="built" /> Tests in `vpay-core::money`.
- **EUR on a real rail.** <Status s="partial" /> Over seven successful MTN **sandbox** payments in EUR.
- **XAF on a real rail.** <Status s="partial" /> Six Notch Pay **sandbox** payments in XAF (210 to 260 XAF). Two posted a capture, of 210 and 260 XAF. No real money has moved.
