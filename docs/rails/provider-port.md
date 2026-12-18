---
title: The provider port
description: One trait keeps every rail behind it, and the core branches on capabilities, never a rail's name.
status: partial
sources:
  - docs/flows/provider-port.md
  - docs/adr/0002-provider-port.md
skills:
  - vpay-provider-adapters
  - vpay-conventions
---

# The provider port

The core decides what a payment _means_: lifecycle, ledger, reconciliation, failure vocabulary. An **adapter** says that on one rail's wire. Between them sits one Rust trait, `ProviderAdapter`, in `backends/crates/vpay-provider`. <Release /> ships three: `mtn_momo`, `orange_money` and, new in v0.9.0, `notchpay`.

The rule is mechanical and greppable: `if provider == "mtn_momo"` anywhere outside an adapter crate means the port is wrong. Fix the port, not the caller ([ADR-0002](vpay:docs/adr/0002-provider-port.md)). Agents load [vpay-provider-adapters](skill:vpay-provider-adapters).

![Push rail versus redirect rail: on MTN the payer enters a PIN on their handset and the intent goes processing; on Orange the payer is redirected to Orange's page and the intent goes requires_action](/images/rails.svg){.diagram}

- [The shape of the port](/rails/provider-port-shape) and [its operations](/rails/provider-port-operations)
- [Capabilities](/rails/provider-port-capabilities)
- [Callbacks are hints](/rails/provider-port-callbacks)
- [Stub rails](/rails/provider-port-rails), [the conformance suite](/rails/provider-port-conformance), [adding a rail](/rails/provider-port-adding)
- [What can go wrong](/rails/provider-port-problems), [status](/rails/provider-port-status)
