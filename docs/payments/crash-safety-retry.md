---
title: The retry rule
description: A retry reuses the reference, so a duplicate is never a second charge.
status: built
sources:
  - docs/flows/crash-safety.md

skills:
  - vpay-reconciler
---

# The retry rule

Part of [The job, the clock and the retry rule](/payments/crash-safety-job).

## The retry rule

If submit times out or errors, **do not generate a new reference**. Retry with the same one. The adapter contract requires a duplicate submission to be reported as `Submitted`, not an error, which makes a resubmit safe. A fresh reference on retry double-charges a customer.
