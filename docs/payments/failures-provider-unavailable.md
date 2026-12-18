---
title: When Notch Pay yields provider_unavailable
description: Only a prepare 409 for a reference no submit was made for.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md

skills:
  - vpay-payments
---

# When Notch Pay yields provider_unavailable

Part of [Why Notch Pay can say so little](/payments/failures-notchpay).

- `provider_unavailable` comes from one place, since v0.11.0: [`prepare`](/rails/notchpay-payment#the-push-payment) answered `409` for a reference no submit was made for. That initialize's answer was lost and prompted nobody, so the charge fails and the payer can try again ([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md)).

More: [the wrong-network refusal](/payments/failures-wrong-network).
