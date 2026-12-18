---
title: Orange refunds are NotImplemented
description: vpay has no Orange transfer specification, so refund is a declared token and merchants get a 501.
status: not-built
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# Refunds: `NotImplemented`

Part of [Orange Money](/rails/orange-money). On a redirect rail vpay never learns who paid, so a refund cannot go back the way it came: it is an **outbound transfer to a named payee**, which is why the adapter declares `refund_destination: Required`. Orange makes transfers, so `supports_refunds` is `true`: answering `Unsupported` would be a false claim about Orange.

But vpay has **no Orange transfer specification**, not even a reconstructed one, and writing one would invent an endpoint and body in the money path on a rail nobody has called. So `refund` returns the declared token `ProviderError::NotImplemented("orange_money::refund")`, tracked by `verify-status`.

A merchant calling `POST /v1/refunds` on an Orange charge gets a **`501`**: the refund row is written `pending`, moved to `failed`, and its reservation on the intent released. `supports_partial_refunds` stays `false` **by decision**: turning it on later is additive, while turning a wrong `true` off would break merchants who integrated against it.

Orange also declares `supports_account_holder_lookup: false`, because no Orange name-lookup route is confirmed. That is `Unsupported`, not a token: see [account-holder lookup](/rails/account-holder-lookup).
