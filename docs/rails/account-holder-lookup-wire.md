---
title: The account-holder wire
description: The request, the four-key answer and the accepted number formats.
status: unproven
sources:
  - docs/flows/account-holder-lookup.md
skills:
  - vpay-customers
---

# The account-holder wire

Part of [Account-holder lookup](/rails/account-holder-lookup).

```http
GET /v1/account_holders?msisdn=237600000200&payment_method_type=mtn_momo
Content-Type: application/cose

<a COSE_Sign1 message: the SDK seals the method, route and canonical query>
```

Since <Release /> the call is a [signed request](/api/signed-requests), so the SDKs make it for you, and the query is part of what the signature binds. Where `auth.methods` permits it, an `Authorization: Bearer` token is accepted instead ([Authentication](/api/authentication)).

```json
{
  "object": "account_holder",
  "payment_method_type": "mtn_momo",
  "name": "David Mbarga",
  "verified": true
}
```

Four keys, always all four. When the rail has no record, `name` is present and `null` (both SDKs model it as a required nullable field) and `verified` is `false`. `verified` is `true` exactly when `name` is present. It is for SDKs to branch on and is **not** a claim that anything was cryptographically verified. There is no `livemode` field, deliberately: there is no stored row to read it from.

`msisdn` accepts the three ways a Cameroon number is written, `+2376XXXXXXXX`, `2376XXXXXXXX` or the national `6XXXXXXXX`, with the same separators the checkout's number field accepts. Anything else is a `400` naming `msisdn`. Both SDKs expose it: `account_holders.retrieve` in Rust and `accountHolders.retrieve` in Node.js.
