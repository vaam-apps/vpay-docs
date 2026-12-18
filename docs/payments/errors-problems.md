---
title: What can go wrong with error handling
description: Which check catches each way classification could drift.
status: built
sources:
  - docs/flows/errors.md
skills:
  - vpay-conventions
---

# What can go wrong with error handling

Part of [Errors](/payments/errors).

- **A new error type forgets `impl Classify`.** `cargo xtask verify-errors`, part of `just verify`, catches it.
- **A library crate adds `anyhow`.** The same check.
- **A composite's catch-all arm answers for a new leaf.** The same check: every `#[from]` variant must be named explicitly in each discriminating method.
- **A handler hand-builds an envelope.** The renderers are `pub(crate)` with one production caller.
- **Two boundaries disagree on retry.** Impossible by construction: both read `Classify::retry`.
