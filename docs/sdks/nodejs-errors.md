---
title: "Node.js SDK: errors"
description: The error classes of the Node.js SDK and the two idempotency errors.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# Errors

Part of [Node.js SDK](/sdks/nodejs).

Every error extends `VpayError`. Branch on the subclass, then on `code`:

<!-- prettier-ignore -->
| Class | When |
| --- | --- |
| `VpayApiError` | A non-2xx from a `/v1` route: `status`, `type`, `code`, `message`, `param` |
| `VpayUnsignedResponseError` | vpay refused the call before handling it: the answer is not sealed. Never retried |
| `VpayUnverifiedResponseError` | The answer claims to be sealed and does not verify under `serverKeys` |
| `VpayUnexpectedResponseError` | A verified answer that is not the shape the SDK expects |
| `VpayTransportError` | DNS, TLS, refused connection, timeout |
| `VpayConfigError` | Misconfiguration, caught at construction where possible |
| `VpayInvalidParamsError` | A parameter the SDK refuses to send, caught before anything is sent |
| `WebhookSignatureError` | `verifyWebhook` rejected a delivery |

Two idempotency errors share status `400` and type `idempotency_error` and mean opposite things:

- `idempotency_key_in_flight`: wait and resend the same call.
- `idempotency_key_in_use`: the key was used with a different body, which is a bug.

Local refusals: [invalid parameters](/sdks/nodejs-invalid-params). See also [Errors](/payments/errors).
