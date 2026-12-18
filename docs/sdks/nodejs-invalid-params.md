---
title: "Node.js SDK: VpayInvalidParamsError"
description: What the SDK refuses before sending, and why it is not a TypeError.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# `VpayInvalidParamsError`

Part of [Errors](/sdks/nodejs-errors).

It is the SDK saying no before anything leaves your process: nothing is signed and no request is built. `sdks/rust`'s `Error::InvalidParams` is its twin.

It carries `param`, the parameter's wire name (`amount`, `unit_amount`, `id`, `success_url`, or a nested form path such as `metadata[order_id]`). Its message reads `invalid request parameter {param}: {detail}`.

## It is thrown for

- an amount outside `0..=2^53-1`;
- a value the form encoder cannot put on the wire exactly: a number that is not a safe integer, a `Date`, a `Map` or a class instance;
- a `success_url` or `cancel_url` beside `outOfBand` on `invoices.pay`;
- an empty or all-dots `id` on any of the twenty-one methods that put one in the path.

`""`, `.`, `..` or a longer run of dots is refused before any request, with one fixed message that never quotes the id. Those ids would otherwise be sent, and `fetch`'s URL parser resolves them before the request leaves, so `customers.del("..")` would be a `DELETE /v1/`.

More: [not a TypeError](/sdks/nodejs-not-typeerror).
