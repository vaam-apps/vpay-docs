---
title: What can go wrong with a rail
description: A rising failure rate, an answer only a person can settle, and over-wide mappings.
status: partial
sources:
  - docs/runbooks/provider-error-rate.md
  - docs/adr/0011-error-modelling.md
skills:
  - vpay-provider-adapters
---

# What can go wrong with a rail

Part of [The provider port](/rails/provider-port).

- **A rising rail-call failure rate.** `vpay_provider_requests_total` is labelled by `error_kind`, and the dominant kind says what is wrong: `provider_unavailable` is transport; `charge_declined` is ordinary rail decisions; `provider_error` is a rail string the mapping does not know (drift) or an answer the adapter refused to act on; `misconfigured` is our YAML or credentials; `charge_needs_reconciliation` (since v0.11.0) is one charge only a person can settle, not an error rate. The alert and threshold are provisional and never evaluated against real series: see the [runbook](vpay:docs/runbooks/provider-error-rate.md) and [Runbooks](/operate/runbooks).
- **How the rows read.** In `provider_requests`, a status read the adapter refused is recorded as answered (`status_code` 0, `error_kind` `provider_error`), because the rail did answer. A refused `submit` is deliberately left unanswered (`status_code` null): the charge's fate is unknown.
- **Widening a mapping to swallow an unknown string** is worse than an honest `provider_error`, because it tells a merchant something false about whether to retry.

More: [an answer only a person can settle](/rails/provider-port-needs-reconciliation).
