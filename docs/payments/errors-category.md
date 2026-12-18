---
title: The Category table
description: Twelve categories decide status, type, code, retry, severity and exit code.
status: built
sources:
  - docs/flows/errors.md
skills:
  - vpay-conventions
---

# The Category table

Part of [Errors](/payments/errors). `vpay_core::error::Category` is the whole policy. Each line: whose problem, HTTP status, Stripe `type`, default `code`, retry, severity, exit code.

- **`InvalidRequest`**: caller, 400, `invalid_request_error`, `invalid_request`, never, info, 64.
- **`Authentication`**: caller, 401, `authentication_error`, `invalid_token`, never, info, 77.
- **`Forbidden`**: caller, 403, `invalid_request_error`, `forbidden`, never, info, 77.
- **`NotFound`**: caller, 404, `invalid_request_error`, `resource_missing`, never, info, 1.
- **`Conflict`**: caller (state), 409, `invalid_request_error`, `invalid_state`, never, info, 1.
- **`Idempotency`**: caller, 400, `idempotency_error`, `idempotency_key_in_use`, never, info, 64.

More: [rate, rail and system categories](/payments/errors-category-system).
Exit codes follow `sysexits.h` where one fits (78 config, 69 unavailable, 64 usage, 77 permission). The table is transcribed literally into a `vpay-core` test, so document and code fail together.
