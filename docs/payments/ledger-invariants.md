---
title: Ledger invariants
description: Four invariants, asserted by CI tests and not by any nightly job.
status: partial
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# Ledger invariants

Part of [Ledger](/payments/ledger). The design says the invariants are "asserted nightly". **Nothing schedules any of them**: there is no nightly job. CI tests assert each instead.

1. Per transaction, `SUM(debit) = SUM(credit)`, per currency.
2. Per merchant, `balance(merchant_payable) = Σ captures − Σ fees − Σ refunds`.
3. `amount_refunded` equals the sum of succeeded refunds for that intent.
4. Every succeeded charge has exactly one capture transaction.
