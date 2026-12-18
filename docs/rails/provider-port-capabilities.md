---
title: "The provider port: capabilities"
description: Eleven capabilities the core reads instead of a rail's name.
status: built
sources:
  - docs/reference/rails.md
skills:
  - vpay-provider-adapters
---

# Branch on capabilities, never on provider codes

Part of [The provider port](/rails/provider-port). The core asks an adapter what it can do and acts on the answer. [ADR-0002](vpay:docs/adr/0002-provider-port.md) names `flow` and `supports_refunds`; the port now declares eleven. Values are given as `mtn_momo`, `orange_money`, `notchpay`.

- **`flow`**: `Push`, `Redirect`, `Push`. Whether a confirm needs a payer number or a return URL, and whether `submit` may answer a `redirect_url`.
- **`supports_refunds`**: `true`, `true`, `true`. Refuses a refund on a rail with no refund API, with no rail-specific branch.
- **`supports_partial_refunds`**: `true`, `false`, `true`. Refuses a part-refund on a rail declaring `false`.
- **`delivers_callbacks`**: `true`, `true`, `true`. Whether to expect a notification at all, a hint either way.
- **`requires_ip_allowlist`**: `true`, `false`, `false`. An operational fact for a deployment, not a code path.
- **`supports_account_holder_lookup`**: `true`, `false`, `false`. Refuses `GET /v1/account_holders` with a `400` on a rail with no such API.

More: [the other five](/rails/provider-port-capabilities-more), [Origin and Registered rails](/rails/provider-port-capabilities-notchpay), [Unsupported and NotImplemented](/rails/provider-port-unsupported).
