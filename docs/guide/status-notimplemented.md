---
title: The NotImplemented declaration
description: The two unwritten refund paths, and the check that keeps the list honest.
status: partial
sources:
  - docs/status.md
skills:
  - vpay-docs-status
---

# The `NotImplemented` declaration

Part of [What works today](/guide/status).

Code not yet written returns `ProviderError::NotImplemented("<crate>::<fn>")` instead of faking a success. `cargo xtask verify-status` scans shipping code for every such token and **fails in both directions**: a token `docs/status.md` does not declare fails the build, and so does a declared token no shipping code carries.

At <Release /> **two** tokens are declared:

- `orange_money::refund`. An Orange refund is an outbound **transfer** to a payee (RFC-0003 § 5). The repository holds no Orange transfer specification, so writing the call would invent an endpoint in the money path. The rail declares `supports_refunds: true`: the gap is vpay's. `supports_partial_refunds` stays `false`.
- `notchpay::refund`. Notch Pay documents refunds in a guide, but its `POST /refunds` is absent from the specification and nothing makes a replay safe, so a re-sent lost answer would pay twice. It stays a token until Notch Pay confirms a replay-safe refund in writing and its sandbox answers `POST /refunds`.

More: [what a short list means](/guide/status-notimplemented-more).
