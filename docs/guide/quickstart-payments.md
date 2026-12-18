---
title: The six demo payments
description: Rail, outcome, error code and event for each payment the walkthrough makes.
status: partial
sources:
  - docs/runbooks/demo/what-it-proves.md
skills:
  - vpay-tooling
---

# The six demo payments

Part of [the walkthrough](/guide/quickstart-walkthrough).

| #   | Rail           | Outcome                                                 | `last_payment_error.code` | Event delivered                 |
| --- | -------------- | ------------------------------------------------------- | ------------------------- | ------------------------------- |
| 1   | `mtn_momo`     | payer approves, `succeeded`                             | none                      | `payment_intent.succeeded`      |
| 2   | `mtn_momo`     | no balance, `requires_payment_method`                   | `insufficient_funds`      | `payment_intent.payment_failed` |
| 3   | `mtn_momo`     | prompt expires, `requires_payment_method`               | `payer_timeout`           | `payment_intent.payment_failed` |
| 4   | `orange_money` | `requires_action` with a redirect URL, then `succeeded` | none                      | `payment_intent.succeeded`      |
| 5   | `orange_money` | hosted page expires, `requires_payment_method`          | `payer_timeout`           | `payment_intent.payment_failed` |
| 6   | `orange_money` | the rail refuses, `requires_payment_method`             | `provider_error`          | `payment_intent.payment_failed` |
