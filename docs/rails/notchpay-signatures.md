---
title: Notch Pay webhook signatures
description: x-notch-signature is checked since v0.12.0, over the raw body.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
skills:
  - vpay-notchpay
---

# Webhook signatures {#webhook-signatures}

Part of [Notch Pay](/rails/notchpay). Notch Pay signs each webhook in `x-notch-signature`. Since v0.12.0 ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)) the callback route hands the adapter the headers and the **raw body** (`verify_callback`). The adapter accepts the header when it is the hex HMAC-SHA256 of that body under `credentials.callback_signing_secret` or, in a rotation, `callback_signing_secret_previous`, compared in constant time. The secret is the endpoint's **Hash Key**, copied from Notch Pay's dashboard. Registering an endpoint does not supply it: Notch Pay's create answer returned none.

- Signed under the configured secret: `Verified`. The poll is pulled forward.
- Signed under the previous secret, in a rotation: `VerifiedPrevious`. Pulled forward.
- No header, a non-ASCII one, or one matching no secret: `Invalid`. The poll is **left where it was**, logged at `WARN`.
- Any, with no secret configured: `NoSecret`. Pulled forward.

More: [answers and counters](/rails/notchpay-signatures-counters).
More: [verified offline](/rails/notchpay-signatures-offline), [the `event` key](/rails/notchpay-event-key).
