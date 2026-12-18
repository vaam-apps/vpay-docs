---
title: Errors status in this release
description: What is built, and that rail-produced codes have only met WireMock.
status: built
sources:
  - docs/flows/errors.md
skills:
  - vpay-conventions
---

# Errors status in this release

Part of [Errors](/payments/errors).

- **`Category`, `Classify`, the table.** <Status s="built" /> Invariant tests over every category, and a literal transcription of the table.
- **`ApiError` envelope on `/v1`.** <Status s="built" /> Real request paths answer `400`, `403`, `404`, `409`, `502`, `503` through it, sealed for a signed caller. `401` goes through it only for a bearer-token caller.
- **`JobError::decision`.** <Status s="built" /> Consumed by `vpay_worker::run_loop`.
- **Exit codes.** <Status s="built" /> Every mode of `vpay-server` exits with `Category::exit_code()`.
- **`verify-errors` gate.** <Status s="built" /> In `just verify` and CI.
- **Rail-produced codes against real rails.** <Status s="partial" /> `charge_declined` and `502` have only come from WireMock hosts.
- **`501` for an unbuilt rail operation.** <Status s="built" /> `POST /v1/refunds` against an `orange_money` or a `notchpay` charge, and no other `/v1` call. A `destination` sent to `notchpay` is a `400` before the token is reached.

Record: [the errors flow](vpay:docs/flows/errors.md#status). Also [the merchant API](vpay:docs/api/README.md) and [failure codes](/payments/failures).
