---
title: The error envelope
description: Stripe's shape, sealed for a signed caller, and what never leaks.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# The error envelope

Part of [Errors](/payments/errors). Every `/v1` error a handler raises has Stripe's shape:

```json
{ "error": { "type": "…", "code": "…", "message": "…", "param": "…" } }
```

`param` appears only when the error names a request parameter. The HTTP status, `type` and default `code` come from the error's **category**; `message` is its public message. The full chain goes to the log, only the public message to the merchant. Handlers cannot build an envelope by hand: the renderers are private to `vpay-api`, called from one place.

Since <Release /> the envelope travels sealed: a signed request gets a signed answer, with the same JSON inside. One refusal is **not** the envelope: a request the signed transport refuses (unsigned, unknown or disabled key, bad signature, replay) gets one coarse, unsigned `401`, the same bytes whatever the cause ([Signed requests](/api/signed-requests#what-a-refusal-looks-like)). The `Authentication` category is what a **bearer-token** caller still receives (`missing_bearer_token`, `invalid_token`), where `auth.methods` permits tokens.

Three properties keep it from leaking: another merchant's object and a missing object produce **byte-identical** `404`s (no id oracle); a storage error's text reaches the log, never the body; an idempotency key is never echoed beyond an 8-character hint, in the log only.
