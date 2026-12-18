---
title: Declined resubmits and status reads
description: Why a declined resubmit ends the table, and how a refused read is recorded.
status: partial
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# Declined resubmits and status reads

Part of [How recovery reads the rows](/payments/crash-safety-rows).

- **A resubmit the rail declines ends the table for that charge.** The worker fails it (charge `failed`, intent back to the payer with the reason, one `payment_intent.payment_failed`), then marks the attempt row answered. No path leaves an answered row beside a `submitting` charge, and a failed charge is not polled, so nothing resubmits it again.
- **The decline is trusted** because a resubmit happens only when the rail has no record of the reference, and the port's contract is that a duplicate is reported as `Submitted`, never an error. A rail declining a duplicate would break that, and vpay would miss a payment the rail then took. No resubmit has met a real rail.
- **A status read is a different operation, and no row of the table reads it.** A read the rail answered and the adapter refused is written with the `0` sentinel and an `error_kind`, because `NULL` would claim "no answer" for an answer that came. A read that never reached the rail, or got a `5xx`, stays `NULL`: the port cannot tell those apart.
