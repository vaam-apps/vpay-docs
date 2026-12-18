---
title: When ledger entries post
description: A capture posts in the settlement transaction, all or nothing.
status: built
sources:
  - docs/flows/ledger.md
skills:
  - vpay-data-layer
---

# When ledger entries post

Part of [Ledger](/payments/ledger). In one Postgres transaction the worker:

![One transaction settles the charge, the intent and the ledger](/images/payments-ledger-posting.svg){.diagram}

1. marks the charge succeeded with its `provider_txn_id`;
2. marks the intent succeeded with `amount_received = amount`;
3. writes the `payment_intent.succeeded` event;
4. posts the capture, two legs, validated first.

It is all or nothing: there is no state where the intent is paid and the ledger is not.
