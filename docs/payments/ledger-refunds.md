---
title: Refunds and the ledger
description: A reservation first, a posting only on success, and no refund has ever reached the ledger.
status: not-built
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# Refunds and the ledger

Part of [Ledger](/payments/ledger). A refund is asynchronous, so it moves through a **reservation** first:

- **Created.** `amount_refund_pending` is incremented in the same transaction as the `refunds` row. Ledger: nothing.
- **Succeeds.** Pending goes down, `amount_refunded` up, the invoice is updated and the refund posted, in one transaction (`apply_refund_succeeded`). Ledger: two legs.
- **Fails.** Pending is released only. Ledger: nothing, so nothing to reverse.
- **Canceled.** Pending is released, only for a refund no rail was given. Ledger: nothing.

Posting nothing on failure, instead of posting optimistically and unwinding, is why the reservation column exists. A pair of legs netting to zero would still claim money moved twice when it never moved.

::: danger No refund has ever reached the ledger
`POST /v1/refunds` creates `pending` refunds and reserves their amount. **Nothing settles a pending refund**: the provider port has no refund status read and there is no refund poll ladder. So `apply_refund_succeeded`'s posting is reached by nothing a merchant can cause, and no rail has ever executed a refund. That settlement also writes no event, so a merchant told `pending` would hear nothing when a refund succeeded.
:::
