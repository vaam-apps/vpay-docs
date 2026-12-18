---
title: Why Orange is integrable
description: A per-shape precondition, not a universal one.
status: unproven
sources:
  - docs/flows/crash-safety.md

skills:
  - vpay-reconciler
---

# Why Orange is integrable

Part of [Redirect rails (Orange Money): persist the token before redirect](/payments/crash-safety-redirect).

::: tip Why Orange is integrable at all
"Status must be queryable by a reference you generated" would disqualify Orange, whose status call needs a `pay_token` that exists only in the submit response. The asymmetry above is why it does not. vpay states its rail preconditions **per flow shape**.
:::

Emitting `redirect_to_url` before the token is committed would not be safe: a crash would strand a payer on Orange's page against a charge vpay cannot query. A Checkout Session's `return_url` is also written **before** the first commit and read back at submit, so what the rail is told, what `next_action` renders and what a resubmit sends are one column.
