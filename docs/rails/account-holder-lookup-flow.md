---
title: What an account-holder lookup does
description: Tenant, rail, capability and number checks, then one MTN call.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-customers
---

# What an account-holder lookup does

Part of [Account-holder lookup](/rails/account-holder-lookup).

![An account-holder lookup, with its three outcomes](/images/rails-account-holder-lookup.svg){.diagram}

1. The merchant sends `GET /v1/account_holders?msisdn=...&payment_method_type=mtn_momo`, a signed request (or a bearer token, where permitted), with `payments:read` or `payments:write`.
2. The route resolves the tenant and checks the rail is offered and enabled.
3. It checks `supports_account_holder_lookup`, else `400`.
4. It checks the `msisdn` is Cameroon E.164, else `400`.
5. The `mtn_momo` adapter calls `GET /collection/v1_0/accountholder/msisdn/{msisdn}/basicuserinfo`. **WireMock only: never called against MTN's real sandbox.**
6. `200` with a name returns the name only. `404` returns no record. Anything else is an error.
7. The route counts one outcome, logs one masked line, and answers a four-key object or an error.

The MTN call uses the **same Collections subscription key and token** as a charge, so a deployment that can take MTN payments needs no new credential. The number is percent-encoded into its path segment, and since v0.9.0 an empty or all-dots number is refused as `ProviderError::Malformed` before any request, the token fetch included. `/v1` admits only digits, so no route reaches that refusal; it guards the port.
