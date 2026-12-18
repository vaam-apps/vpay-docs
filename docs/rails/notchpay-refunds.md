---
title: Notch Pay refunds are NotImplemented
description: The refund call is absent from the spec, and the sandbox answered 403.
status: not-built
sources:
  - docs/status/verification/2026-10-22-notchpay-refunds.md
skills:
  - vpay-notchpay
---

# Refunds: `NotImplemented`

Part of [Notch Pay](/rails/notchpay). Notch Pay's refunds guide documents full and partial refunds back to the origin, so the adapter declares `supports_refunds: true`, `supports_partial_refunds: true` and `refund_destination: Origin`. But the guide's `POST /refunds` is absent from the specification and nothing makes a replay safe, so a lost answer re-sent would pay twice. `refund` returns the declared token `NotImplemented("notchpay::refund")` until Notch Pay confirms a replay-safe refund in writing. Account-holder lookup is `Unsupported`.

On 2026-10-22 the probe asked the sandbox. `POST /refunds` answered `403` "Forbidden", with no message, to all four requests against a `complete` payment, and refunded nothing ([verification](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)). Whether that is an IP allowlist or refunds not enabled for the account is unknown, and replay safety is still unmeasured. The probe did not ask again on 2026-10-23: the payment it meant to refund stayed `processing`.
