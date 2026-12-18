---
title: "Runbooks: provider error rate"
description: VpayProviderErrorRateHigh, and why step 0 is splitting by error_kind.
status: partial
sources:
  - docs/runbooks/provider-error-rate.md
skills:
  - vpay-ops
---

# Provider error rate {#provider-error-rate}

Part of [Runbooks: incidents](/operate/runbooks-incidents). **When:** `VpayProviderErrorRateHigh`: more than 5% of calls to one rail not succeeding over 15 minutes (both numbers proposed).

- **Step 0 is splitting by `error_kind`**, because the rule counts every non-success, including ordinary declines, which on mobile money are a large normal share. Expect it to fire on a healthy system.
- `provider_unavailable` is the rail being down (see unresolved charges); `misconfigured` is your YAML or credentials; `provider_error` is the adapter seeing a rail error string it does not know.
- For `provider_error`, group by `charges.failure_raw`; a dominant new string is a mapping to add. Never widen an existing mapping to swallow it. A `provider_error` can also be an answer the adapter refused to act on: on a `query_status` row of `provider_requests` that reads `status_code = 0`, meaning the rail answered and vpay could not use it.
- `charge_needs_reconciliation` (since v0.11.0) is not a rate problem: it is one charge that only a person can settle, already escalated. Go to unresolved charges.

[docs/runbooks/provider-error-rate.md](vpay:docs/runbooks/provider-error-rate.md) · background: [Failures](/payments/failures)
