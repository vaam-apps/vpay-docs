---
title: "Node.js SDK: not a TypeError"
description: Why VpayInvalidParamsError is not a TypeError, since v0.10.0.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# It is not a `TypeError`

Part of [VpayInvalidParamsError](/sdks/nodejs-invalid-params).

`VpayInvalidParamsError` extends `VpayError`, so the one catch-all, `instanceof VpayError`, catches it with the rest.

Through v0.9.1 these refusals were bare `TypeError`s. Since v0.10.0, code that tests `instanceof TypeError` for them no longer matches, and cannot be made to: a class has one superclass, and making `VpayError` a `TypeError` would make a network failure one too.

Test `instanceof VpayInvalidParamsError` instead.

No signature changed, and nothing that was sent before is refused now. See [Errors](/payments/errors).
