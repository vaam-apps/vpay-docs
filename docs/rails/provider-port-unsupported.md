---
title: Unsupported and NotImplemented
description: One is a claim about the rail, the other an admission about vpay.
status: partial
sources:
  - docs/reference/rails.md
skills:
  - vpay-provider-adapters
---

# Unsupported and NotImplemented

Part of [Capabilities](/rails/provider-port-capabilities). Two errors mean "this will not work", and the difference is the point:

- **`ProviderError::Unsupported`**: the rail has no such API. A permanent capability answer. Orange's account-holder lookup is this: `supports_account_holder_lookup: false` and the port's default.
- **`ProviderError::NotImplemented("…")`**: the rail _does_ have the API and vpay has not written the call. Such a rail declares the capability `true` anyway and overrides the method with a named token, which `cargo xtask verify-status` requires in vpay's status page. `orange_money::refund` and `notchpay::refund` are the two tokens in <Release />.

A rail leaving that list says nothing about whether its written call has been made. `mtn_momo::refund` left it on 2026-09-15 when the Disbursements call was written, and that call has **never been made against MTN** (see [MTN MoMo](/rails/mtn-momo-operations#refunds-via-disbursements)).
