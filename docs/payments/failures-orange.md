---
title: Why Orange can say so little
description: Five statuses and no sub-reason for FAILED.
status: partial
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-payments
---

# Why Orange can say so little

Part of [Which rail can produce which code](/payments/failures-by-rail). Orange documents five statuses, `INITIATED`, `PENDING`, `SUCCESS`, `EXPIRED` and `FAILED`, and no sub-reason for `FAILED`. Its protocol cannot say "not enough funds" or "no such payer". A payer who clicks _Cancel_ on Orange's page arrives as `EXPIRED`, indistinguishable from one who walked away, so `payer_declined` is unreachable on Orange. vpay refuses to invent a `CANCELLED` to make the rails look alike.

::: tip For merchants
Write one branch per code, but do **not** assume every branch is reachable on the rail in front of you. On Orange only `payer_timeout`, `provider_account_blocked` and `provider_error` can occur. Notch Pay adds `payer_declined`, `invalid_payer` and `provider_unavailable`.
:::

No code is deleted. A code nothing produces is a documented reservation: the vocabulary is a wire contract, and removing a variant breaks a merchant deserialising it. The test `the_declines_prove_every_code_each_rail_can_produce` holds conformance cases against each adapter's `PRODUCED_FAILURE_CODES`, so a code that gains a producer without a case, or a case for an undeclared code, fails.
