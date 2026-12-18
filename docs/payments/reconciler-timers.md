---
title: Timers assert nothing
description: At 24 hours a pending charge is escalated, never dead-lettered, and a late success is normal.
status: partial
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-reconciler
---

# Timers assert nothing

Part of [Reconciler](/payments/reconciler). The worker polls the ladder for up to 24 hours from `charges.created_at`, then:

![Escalated at 24 hours, settled at hour 30](/images/payments-reconciler-escalation.svg){.diagram}

- **At 24 hours still pending**, the charge moves to `unresolved`. It is still polled, once an hour, and raises an alert for a human to reconcile against the rail's settlement statement. The intent stays where it was. **The payment is not lost; it is escalated.** It is never dead-lettered.
- **The escalation does not depend on the rail answering.** A rail whose endpoint is down still has its charges escalated at the horizon.
- **It does not always wait for the horizon.** A `NeedsReconciliation` answer takes the same escalation on the first read that gets it. A resubmit that gets one escalates from `submitting` once. When its job runs again an hour later it finds the charge outside `submitting` and finishes, so the rail is never sent the charge again. Four cases in `worker_recovery.rs` prove it against WireMock's Notch Pay and a real Postgres at the production 24-hour horizon. No real Notch Pay charge has reached `unresolved` this way.
- **A late success is a normal transition**, at minute 40 or hour 30 from `unresolved`. It emits a plain `payment_intent.succeeded`. A late decline settles the same way.
