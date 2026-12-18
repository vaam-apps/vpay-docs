---
title: Recovering a submitting charge
description: What the worker does with each piece of evidence in provider_requests.
status: built
sources:
  - docs/reference/vpay-worker.md
skills:
  - vpay-reconciler
---

# Recovering a `submitting` charge

Part of [Crash safety](/payments/crash-safety). `submitting` covers two physical situations. The worker reads the latest **`submit`** row, and nothing else:

![Recovering a submitting charge](/images/payments-crash-recovery-submitting.svg){.diagram}

- **Charge younger than 60 s.** A confirm may still be running. **Wait**: reschedule once for the rest of the window and touch nothing.
- **No `provider_requests` row.** Crashed before the POST. **Resubmit**, same reference.
- **Row exists, `status_code IS NULL`.** POST issued, outcome unknown. **Poll.** Only after 3 consecutive `NotFound` **and** at least 60 s, treat it as never received and resubmit with the same reference.
- **Row has a status code.** The rail answered. Advance the bookkeeping from the code, with no rail call.

On a redirect rail, an old `submitting` charge is failed with `provider_unavailable` and the intent goes back to `requires_payment_method`. A resubmit the rail declines fails the charge. A resubmit the adapter refuses, or a failed call, goes on to poll.

The table is a pure function, `vpay_worker::recovery::recovery_step`, over the flow shape, the latest submit attempt, the `NotFound` streak, the charge's age and the window.

Details: [why the age guard comes first](/payments/crash-safety-rows).
