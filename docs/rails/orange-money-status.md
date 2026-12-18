---
title: Orange Money status in this release
description: Everything is unproven; refunds and lookup are not built.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# Orange Money status in this release

Part of [Orange Money](/rails/orange-money). Record: [Orange adapter flow § Status](vpay:docs/flows/adapter-orange-money.md#status), with the calls, the eleven "to confirm" items and the proof inventory. See also [Payment lifecycle](/payments/lifecycle) and [the provider port](/rails/provider-port).

- **Token, `webpayment`, `transactionstatus`.** <Status s="unproven" /> Implemented; all conformance cases pass against WireMock; never called against Orange.
- **`parse_callback`.** <Status s="unproven" /> Fails closed without `notif_token` and without `order_id`. Only vpay's own tests have posted to it.
- **`notif_token` comparison.** <Status s="not-built" /> The port can carry it since v0.12.0; the adapter checks nothing until a real notification shows the token matches.
- **`refund`.** <Status s="not-built" /> `NotImplemented("orange_money::refund")`; merchants get a `501`.
- **Partial refunds.** <Status s="not-built" /> `supports_partial_refunds: false` by decision.
- **Account-holder lookup.** <Status s="not-built" /> `supports_account_holder_lookup: false`; Orange's route unconfirmed.
- **Hosted page timing and cancel.** <Status s="unproven" /> The stub's own invention.
