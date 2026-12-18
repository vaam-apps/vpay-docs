---
title: MTN logical errors and what can go wrong
description: MTN returns some logical errors as HTTP 500.
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-mtn-momo
---

# MTN logical errors and what can go wrong

Part of [MTN failure mapping](/rails/mtn-momo-failures).

::: warning MTN returns some logical errors as HTTP 500
`INVALID_CURRENCY`, `NOT_ALLOWED_TARGET_ENVIRONMENT`, `INVALID_CALLBACK_URL_HOST`, and an `INTERNAL_PROCESSING_ERROR` that can mean insufficient funds _or_ a platform outage, all arrive as `500`. The adapter parses the body's `code` before deciding and never blind-retries a 500.
:::

- **`411` or an HTML "Request Rejected" from the token endpoint.** The grant was not sent as JSON. Do not "simplify" it to Orange's form spelling.
- **`INVALID_CALLBACK_URL_HOST`.** The callback host is not the one registered for the API user. Payments still settle by polling, but the submit fails.
- **A sudden `provider_account_blocked`.** MTN refused our credentials. It pages, and is not a payer decline.
- **A rising `provider_error` share.** MTN sent a reason the table does not know; see [Runbooks](/operate/runbooks).
