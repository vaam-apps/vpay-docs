---
title: The Money invariants
description: A negative amount cannot be built, and currencies never mix.
status: built
sources:
  - backends/crates/vpay-core/src/money.rs
skills:
  - vpay-payments
---

# The Money invariants

Part of [Money](/payments/money). The `Money` type enforces three things, each tested in `vpay-core::money`:

1. **A negative amount cannot be constructed.** `Money::new` rejects it.
2. **Arithmetic across currencies is an error**, `MoneyError::CurrencyMismatch`.
3. **Subtraction below zero fails.** A refund can never exceed what was captured: at the type level here, and in the database by the `no_over_refund` CHECK in [the ledger](/payments/ledger).

How these reach a merchant is in [errors](/payments/errors). `Negative` and `CurrencyMismatch` are the caller's problem (`400`). An `i64` `Overflow` is classified as vpay's own bug.
