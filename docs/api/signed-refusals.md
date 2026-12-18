---
title: "Signed requests: what a refusal looks like"
description: The coarse unsigned 401, its causes, and how the SDKs report it.
status: built
sources:
  - docs/flows/signed-transport.md
skills:
  - vpay-merchant-api
---

# What a refusal looks like

Part of [Signed requests](/api/signed-requests).

Every refusal before the handler is the layer's one coarse `401`: **unsigned, identical bytes, nothing about why**. A refusal that varied with its cause would be an oracle for the cause, so diagnosis is harder by design.

<!-- prettier-ignore -->
| Cause | What to check |
| --- | --- |
| The key is not registered | `cose_keys` holds the public half of the seed the merchant signs with |
| The client is disabled | a row in `disabled_clients` |
| The audience differs | the client's audience (the SDK default is its base URL) equals `deployment.public_base_url` exactly |
| The message was replayed | a retrying proxy re-sending the same bytes; the SDKs seal a fresh message per attempt |
| The clock is more than 300 s off | the merchant host's clock against vpay's |
| The path or method is not an operation | `vpay-wire`'s table; an unknown `/v1` path is a `404`, not a `401` |

**This `401` is not the Stripe error envelope.** It is `{"code": "UNAUTHORIZED", …}` as JSON, or the same document in CBOR when the caller asked for a sealed answer.

Errors raised **after** the layer (validation, `404`, `409`, a `403` for a missing scope) are still the Stripe-shaped envelope, sealed. A foreign tenant's id is the same sealed `404` as one that never existed.
