---
title: "Idempotency: a confirm that timed out"
description: Why a retry after a 502 is safe, and why you must not open a second intent.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# A confirm that timed out at the rail

Part of [Idempotency-Key](/api/idempotency).

The `502` releases the key, and the retry re-executes. That is safe, because it is not the key that prevents a second charge but the database rule "one charge per intent, forever".

![A confirm that timed out: the 502 releases the key, the retry gets a 409, and a GET shows the resolved intent](/images/api-idempotent-retry.svg){.diagram}

::: warning Do not open a second intent after a 502
On a push rail a second PaymentIntent prompts the payer's handset a second time for the same money. Retry under the same key, and if the answer is the `409` saying the charge is being resolved, poll the `GET`. Only a `409` saying the charge is terminal means "create a new intent".
:::
