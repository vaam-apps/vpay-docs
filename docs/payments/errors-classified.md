---
title: How an error is classified, once
description: Leaf errors, composites that delegate, and boundaries that read the result.
status: built
sources:
  - docs/adr/0011-error-modelling.md
skills:
  - vpay-conventions
---

# How an error is classified, once

Part of [Errors](/payments/errors). A source (rail, Postgres, YAML, caller input) raises a leaf error, which `impl Classify` gives a category and any override. Then:

- **Tier 1, leaf errors.** Each library crate has closed enums: `MoneyError`, `LedgerError`, `ConfigError`, `DbError`, `ProviderError`, `AuthRejection`, `UnknownCurrency`. Each implements `Classify`. Foreign errors are a real `#[source]`, never flattened into a string, so the log reaches the cause (for a timeout: _…error sending request for url (…): operation timed out_).
- **Tier 2, composites.** `ApiError` and `JobError` wrap the leaves their layer meets and **delegate**. A `DbError` is `Storage` through the API or the worker.
- **Tier 3, boundaries.** The HTTP envelope, the worker's retry decision, the log level and the exit code are read off the classification. `anyhow` appears only here, in the binaries.

The worker maps `Classify::retry` through `JobError::decision`: `AfterBackoff` is `RetryAfter` (`poll_delay`, alert at severity `Error` or above); `NewAttempt` is `Terminal`, the intent's state machine deciding; `Never` is `DeadLetter`, parked for a human.

More: [startup](/payments/errors-startup).
