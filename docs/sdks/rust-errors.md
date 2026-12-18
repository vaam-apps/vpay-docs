---
title: "Rust SDK: errors"
description: ConfigError and the nine Error variants.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# Errors

Part of [Rust SDK](/sdks/rust).

Two types, deliberately. `ConfigError` comes from building a client or reading a key: nothing has reached the wire. `Error` is everything that happens on, or instead of, the wire.

<!-- prettier-ignore -->
| Variant | When |
| --- | --- |
| `Error::Api` | A non-2xx `/v1` envelope: `status`, `kind`, `code`, `message`, `param` |
| `Error::Unsigned` | The answer was not sealed: vpay's coarse `401` (one answer for every cause), a `426`, or a proxy's `502` |
| `Error::Unverified` | A sealed answer that did not verify under the pinned server keys |
| `Error::Seal` | The request could not be sealed (a KMS callback failed); nothing was sent |
| `Error::UnexpectedResponse` | Not the envelope: a proxy's HTML 502, an undecodable success |
| `Error::Transport` | DNS, TLS, timeout, refused connection |
| `Error::InvalidParams` | An amount negative or past 2^53-1, or (since v0.9.1) a path `id` that is empty or only dots; nothing sent |
| `Error::Config` | A `ConfigError` surfaced through a request path |
| `Error::Webhook` | `webhooks::verify` rejected a delivery |

Branch on `code`, not on `kind`: `idempotency_key_in_flight` means wait and resend the same call; `idempotency_key_in_use` means the key was reused with a different body. See [Errors](/payments/errors).

More: [the id refusal](/sdks/rust-errors-id).
