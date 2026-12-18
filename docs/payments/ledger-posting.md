---
title: What a settled charge posts
description: A two-leg capture, and the unbuilt three-leg fee shape.
status: partial
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# What a settled charge posts

Part of [Ledger](/payments/ledger). `Settlement::apply_succeeded` posts one `ledger_transactions` row (`lt_…`) against the charge, in the same database transaction as the charge and intent flip. A capture of 5,000 XAF:

- `payer_clearing`: debit 5000.
- `merchant_payable`: credit 5000.

That is the **only** capture shape vpay posts today. The design also has a three-leg capture with a platform fee (5000 debit; 4900 to `merchant_payable`, 100 to `platform_fee_revenue`), but no column holds a capture-time fee and no configuration computes one. The call site passes none, so `platform_fee_revenue` is never credited. A test asserts the two-leg shape so a fee model cannot land silently.

A refund of 2,000 XAF, when one settles, reverses part of it. The fee, if there were one, is not refunded (Stripe's default):

- `merchant_payable`: debit 2000.
- `payer_clearing`: credit 2000.

The refund `fee` is **reported to the merchant and posted nowhere**, by decision: who bears it is a marketplace judgement a rail's response does not contain. No rail reports a refund fee to vpay today, so the column is never written.
