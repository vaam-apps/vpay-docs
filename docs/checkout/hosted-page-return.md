---
title: The return page is not the outcome
description: Only the signed webhook tells the merchant a payment succeeded.
status: built
sources:
  - docs/runbooks/checkout.md

skills:
  - vpay-checkout
---

# The return page is not the outcome

Part of [The payer's journey](/checkout/hosted-page-journey).

::: warning The return page is not the outcome
The payer arriving at `success_url` means only that their browser was pointed there. The merchant learns the outcome from the **signed webhook**. vpay's page learns it from an authenticated status query. The runbook's example marks an order paid from the webhook alone: see [Webhooks](/api/webhooks).
:::
