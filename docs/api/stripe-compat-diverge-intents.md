---
title: "Stripe compatibility: creating and confirming"
description: Divergences in payment_method_types, confirm, capture_method and ignored parameters.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Creating and confirming an intent

Part of [Every divergence](/api/stripe-compat-diverge).

<!-- prettier-ignore -->
| Area | vpay's behaviour |
| --- | --- |
| `payment_method_types` | required, non-empty, each a rail this deployment enabled; `automatic_payment_methods` is dropped and the create is refused for the missing field |
| `confirm: true` on create | refused with `param: "confirm"`; `confirm=false` is accepted |
| `payment_method_data.type` | a rail code such as `mtn_momo`, with the instrument under the same key (`payment_method_data[mtn_momo][msisdn]`); TypeScript needs a cast |
| `capture_method` (not `automatic`), `application_fee_amount`, `transfer_data`, `on_behalf_of` | **refused** with a `400` naming the field, on create and confirm: ignoring them would move money at a time or to an account nobody asked for |
| `setup_future_usage`, `confirmation_method`, `receipt_email`, `statement_descriptor`, `expand` | accepted and ignored; nothing is expandable |
