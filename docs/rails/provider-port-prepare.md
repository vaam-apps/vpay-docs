---
title: prepare, the first of two calls
description: prepare creates the payment without prompting and returns the rail's reference.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md

skills:
  - vpay-provider-adapters
---

# prepare, the first of two calls

Part of [The port's operations, charge calls](/rails/provider-port-operations).

- **`prepare`.** Optional, since v0.11.0. Called only on a rail declaring `submit_steps: PrepareThenSubmit`, before `submit`, and told whether any `submit` was ever made for the charge. It creates the payment on the rail **without prompting anyone** and returns the reference the rail is addressed by, which the core commits on the charge before it writes the `submit` row ([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md), accepted). Defaults to `ProviderError::Unsupported`. Only `notchpay` overrides it.
