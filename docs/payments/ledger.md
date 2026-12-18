---
title: Ledger
description: Double-entry records of where money is owed, separate from operational tables.
status: partial
sources:
  - docs/flows/ledger.md
skills:
  - vpay-payments
  - vpay-data-layer
---

# Ledger

The ledger records where money is owed, as double entry: every movement is a **transaction** of **entries** whose debits and credits balance. It is separate from the operational tables (`payment_intents`, `charges`, `refunds`) on purpose, because a ledger must not change when an operational row does.

At <Release /> the writer exists and is wired into settlement. Outside the tests, the one posting on record is a 210 XAF capture for a test-mode payment in Notch Pay's sandbox, on a maintainer's machine. **No deployment is on record as having produced a ledger row**, because none has taken a payment. Agents load [vpay-payments](skill:vpay-payments).

- [Accounts and signs](/payments/ledger-accounts)
- [What a settled charge posts](/payments/ledger-posting)
- [When things post](/payments/ledger-timing), [refunds](/payments/ledger-refunds)
- [The guards](/payments/ledger-guards), [invariants](/payments/ledger-invariants)
- [Status](/payments/ledger-status)
