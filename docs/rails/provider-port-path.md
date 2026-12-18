---
title: The path_segment helper
description: Values vpay did not write are percent-encoded, and empty or all-dots values are refused.
status: built
sources:
  - docs/reference/rails.md
skills:
  - vpay-provider-adapters
---

# The path_segment helper

Part of [The shape of the port](/rails/provider-port-shape). `http::path_segment` is the one helper an adapter calls before putting a value it did not write, such as a payer's number or a reference, into a rail's URL path. It percent-encodes the value, and since v0.9.0 it also **refuses an empty or all-dots value** before anything is sent. Escaping alone could not stop `.` and `..`, which would move a request to another endpoint under vpay's own credentials.

No `/v1` route reaches the refusal with a caller's value. `/v1` admits only digits for MTN's number, and since v0.9.1 `notchpay` addresses a payment by the `trx.…` reference Notch Pay's own initialize answer returned, which the `vpay-notchpay` client puts in the path through the same helper. The merchant SDKs refuse the same values for the ids they put in `/v1` paths, since v0.9.1 (see [Node.js](/sdks/nodejs-errors#errors) and [Rust](/sdks/rust#errors)).
