---
title: How a rail's answer becomes a code
description: Transport errors are retried, 401 and 403 page you, documented reasons map, the rest is provider_error.
status: built
sources:
  - docs/flows/failures.md
skills:
  - vpay-payments
---

# How a rail's answer becomes a code

Part of [Failure codes](/payments/failures).

![From a rail answer to a failure code](/images/payments-failure-mapping.svg){.diagram}

- A **transport error or unreadable body** is `ProviderError::Transport` or `Malformed`: not a decline, and retried.
- A **401 or 403 on our credentials** is `provider_account_blocked`, and pages.
- A **documented decline reason** in the adapter's mapping table becomes its `FailureCode`.
- One **not in the table** becomes `provider_error`, raw reason kept.

The code lands in `charges.failure_code` and `failure_raw`, then on the intent as `last_payment_error` with `payment_intent.payment_failed`.

The rail's own word survives in `failure_raw`, stored and logged. Only the taxonomy code and a generic message are public. A decline at submit answers the confirm with `409 charge_declined`. A decline found later arrives as the same `payment_intent.payment_failed` event, whether the poll ladder found it or the worker met it resubmitting a charge the confirm left unresolved.

A rising `provider_error` rate means an adapter's mapping has drifted behind the rail's real strings. Alert on it. Runbook: [provider-error-rate](vpay:docs/runbooks/provider-error-rate.md).
