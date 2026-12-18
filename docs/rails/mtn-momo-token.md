---
title: The MTN token grant and cache
description: The grant must be JSON, which one real call proved.
status: partial
sources:
  - docs/status/verification/2026-09-15.md
skills:
  - vpay-mtn-momo
---

# The token grant and cache

Part of [MTN credentials](/rails/mtn-momo-credentials).

```http
POST /collection/token/          (or /disbursement/token/)
Authorization: Basic base64(api_user:api_key)
Ocp-Apim-Subscription-Key: <that product's key>
Content-Type: application/json

{"grant_type":"client_credentials"}
```

The body and its content type are load-bearing. Against MTN's real sandbox a bodyless POST answered `411 Length Required`, and the grant sent form-encoded answered a `200` "Request Rejected" HTML page. Only the JSON spelling returns a token. Orange's adapter posts the form-encoded spelling, so the two are not interchangeable. The WireMock token stub now requires the JSON body, so this regression cannot go green again. **The Disbursements mint is assumed to behave the same; nobody has called it.**

Each adapter caches one bearer per product, expired a minute before MTN's `expires_in`. The key is a length-prefixed SHA-256 fingerprint of the subscription key, API key and API user (plus the product), so rotating only the API key evicts the old bearer at once and a second configuration never reuses the first's token. A `401` re-mints exactly once, then reports `provider_account_blocked`. A `500` is never retried by the adapter. Tokens and credentials are redacted from `Debug`.
