---
title: Ledger guards
description: Over-refund, balance, one capture per charge, and the right merchant.
status: built
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# Ledger guards

Part of [Ledger](/payments/ledger).

- **Over-refund.** `payment_intents` has `CHECK (amount_refunded + amount_refund_pending <= amount)`. Two concurrent refunds serialise on the row lock and the second fails the CHECK. Two 3,000 refunds racing a 5,000 capture prove it: exactly one commits. The refusal is `DbError::OverRefund`, a `409` never retried.
- **Balance, per currency.** `SUM(debit) = SUM(credit)` spans many rows, which no row-level CHECK sees, so `vpay_ledger::Transaction::validate()` enforces it before the first statement. Each currency balances on its own book.
- **One capture per charge.** Upheld by the settlement's compare-and-swap on the charge still being live: two settlements racing one charge post exactly one capture. The ledger's primary key is **not** a second guard, because the transaction id is minted fresh each time.
- **The right merchant.** The payable entry's merchant is taken from the intent row the same transaction wrote, never from a caller argument.
