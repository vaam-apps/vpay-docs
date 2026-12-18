---
title: "The Category table: pace, rail and system errors"
description: RateLimited, Rail, Storage, Configuration, NotImplemented and Internal.
status: built
sources:
  - docs/flows/errors.md

skills:
  - vpay-conventions
---

# The Category table: pace, rail and system errors

Part of [The Category table](/payments/errors-category).

- **`RateLimited`**: caller (pace), 429, `rate_limit_error`, `rate_limit`, after backoff, warn, 1.
- **`Rail`**: the rail, 502, `api_error`, `provider_unavailable`, after backoff, warn, 69.
- **`Storage`**: us (Postgres), 503, `api_error`, `service_unavailable`, after backoff, error, 69.
- **`Configuration`**: operator, 500, `api_error`, `misconfigured`, never, error, 78.
- **`NotImplemented`**: us (honest stub), 501, `api_error`, `not_implemented`, never, error, 1.
- **`Internal`**: us (a bug), 500, `api_error`, `internal_error`, never, **page**, 1.
