---
title: Ledger status in this release
description: What is built, and what is written but unreachable.
status: partial
sources:
  - docs/status/verification/2026-10-21-notchpay-step5.md
skills:
  - vpay-payments
---

# Ledger status in this release

Part of [Ledger](/payments/ledger). Record: [the ledger flow](vpay:docs/flows/ledger.md#status). See also [Money](/payments/money) and [Payment lifecycle](/payments/lifecycle).

- **Double-entry validation (invariant 1).** <Status s="built" /> `a_capture_with_a_fee_balances`, `an_unbalanced_transaction_is_rejected`, per-currency cases.
- **Capture posting in settlement.** <Status s="partial" /> `a_settled_charge_posts_its_capture_in_the_same_transaction`. The one posting outside the tests is a 210 XAF sandbox capture on a maintainer's machine. No deployment has a ledger row on record.
- **Per-merchant payable balance (invariant 2).** <Status s="partial" /> Computable in Rust and SQL; `two_merchants_payable_balances_do_not_mix`. Nothing schedules it.
- **Over-refund CHECK.** <Status s="built" /> Reached by `POST /v1/refunds`; `two_concurrent_refunds_race_and_the_database_refuses_the_second`.
- **Refund posting.** <Status s="not-built" /> Written, but nothing settles a `pending` refund.
- **Platform fee at capture.** <Status s="not-built" /> No column, no configuration.
- **Nightly invariant checks.** <Status s="not-built" /> No scheduled job exists.
