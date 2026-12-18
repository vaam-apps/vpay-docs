---
title: "Stripe compatibility: what each suite file proves"
description: The five compat suite files, and why the suite cannot skip.
status: partial
sources:
  - sdks/stripe-compat
skills:
  - vpay-sdks
---

# What each file proves

Part of [The compat suite](/sdks/stripe-suite).

<!-- prettier-ignore -->
| File | Proves |
| --- | --- |
| `lifecycle.compat.test.ts` | create, retrieve, cursor paging with `autoPagingToArray`, cancel, confirm to `processing`, a bounded poll to `succeeded`; since v0.14.0, `payment_method_details` read through `unknown`, `null` after a cancel and `{ type, rail }` after a confirm |
| `webhooks.compat.test.ts` | a delivery the receiver recorded verifies with `stripe.webhooks.constructEvent`; tampered body and wrong secret are refused |
| `errors.compat.test.ts` | status to Stripe error class, `err.param`, `err.requestId`, the 409 retry advisory, money-moving parameters refused not ignored, a refused signature, an unknown operation and an over-limit body |
| `idempotency.compat.test.ts` | stripe-node's auto-generated key, replay, reused key with a changed body |
| `headers.compat.test.ts` | the `request-id` / `x-request-id` mirror; `Stripe-Version` and `Stripe-Account` accepted and ignored |

## It cannot skip

A `globalSetup` fails the run when no vpay answers `/healthz` or the merchant's first call does not complete. A suite that skipped itself would report green with zero cases.

Its script is `compat`, not `test`, so a job with no stack never picks it up. CI runs it in the `e2e (compose)` job.
