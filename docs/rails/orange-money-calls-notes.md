---
title: Things worth knowing about the Orange calls
description: The path carries the environment, the grant is form-encoded, and a lost pay_token goes to a person.
status: unproven
sources:
  - docs/reference/rails.md
skills:
  - vpay-orange-money
---

# Things worth knowing about the Orange calls

Part of [The three Orange calls](/rails/orange-money-calls).

- **The environment is in the URL path**, not only the host: `{env}` is `dev` in sandbox and country-specific in production. The configured `base_url` must include the prefix.
- **The token grant is form-encoded**, the opposite of MTN, which the real sandbox proved insists on JSON. Neither spelling may be assumed for the other rail.
- `amount` is a JSON **number** here (MTN's is a string).
- `lang` is the one defaulted field in the body: `fr` when a deployment configures none.

More: [a lost pay_token](/rails/orange-money-lost-pay-token).

- The `payment_url` is validated as `http(s)` and at most 2048 characters before it can reach a browser or the database, and a refusal never quotes it.
- The bearer is cached behind a SHA-256 fingerprint of `client_id` and `client_secret`, so rotating only the secret evicts it.
