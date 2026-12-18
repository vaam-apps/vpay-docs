---
title: Crash safety and one charge per intent
description: Both enforcement points lean on one plain unique index.
status: built
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# Crash safety and one charge per intent

Part of [Crash safety](/payments/crash-safety). Both enforcement points lean on `one_charge_per_intent ON charges (payment_intent_id)`, plain and not partial. A retried confirm cannot produce a second charge (`a_second_confirm_cannot_produce_a_second_charge`). The stuck-charge runbook says so: do not create a replacement charge on the same intent, because the database refuses it, and this scenario is why. See [the payment lifecycle](/payments/lifecycle-one-charge).

Because confirm moves the intent only **after** the rail answers, every kill point leaves a live charge against an intent still reading `requires_payment_method`. The settlement guard accepts that status alongside `processing` and `requires_action`, so a recovered charge settles instead of dead-lettering.
